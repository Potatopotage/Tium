import os
import logging
import json
from contextlib import asynccontextmanager
from typing import List, Dict, Any

import chromadb
from fastapi import FastAPI, HTTPException, BackgroundTasks, Header, Depends
from pydantic import BaseModel
from pypdf import PdfReader
import markdown  # 추가된 import
from bs4 import BeautifulSoup  # HTML을 텍스트로 변환하기 위해 추가

# LangChain 및 OpenAI 관련 임포트
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_core.messages import HumanMessage
from langchain_core.output_parsers.json import JsonOutputParser

# --- 로깅 설정 ---
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# --- 상수 정의 (OpenAI 모델) ---
DATA_DIR = "/app/data"
EMBED_MODEL_NAME = "text-embedding-3-small"
CHAT_MODEL_NAME = "gpt-4o"
COLLECTION_NAME = "my-openai-rag-collection"

# --- FastAPI Lifespan 관리 ---
@asynccontextmanager
async def lifespan(app: FastAPI):
    global chroma_client, chat_model, collection, embed_func
    logger.info("애플리케이션 시작: OpenAI 클라이언트를 초기화하고 기존 컬렉션에 연결합니다.")

    if not os.getenv("OPENAI_API_KEY"):
        logger.error("OPENAI_API_KEY 환경 변수가 설정되지 않았습니다.")

    chroma_client = chromadb.HttpClient(host="chroma-db", port=8000)
    embed_func = OpenAIEmbeddings(model=EMBED_MODEL_NAME)
    chat_model = ChatOpenAI(model=CHAT_MODEL_NAME)
    collection = chroma_client.get_or_create_collection(name=COLLECTION_NAME)

    logger.info(f"'{COLLECTION_NAME}' 컬렉션에 성공적으로 연결했습니다.")
    yield
    logger.info("애플리케이션 종료.")

app = FastAPI(lifespan=lifespan)

SECRET_API_KEY = "your-secret-api-key-12345"

async def verify_api_key(x_api_key: str = Header(...)):
    if x_api_key != SECRET_API_KEY:
        raise HTTPException(status_code=403, detail="Invalid API Key")

# --- Pydantic 모델 정의 ---
class RagRequest(BaseModel):
    user_data: Dict[str, Any]

class ChecklistResponse(BaseModel):
    checklist: List[Dict[str, Any]]

# --- 전역 변수 ---
chroma_client = None
chat_model = None
collection = None
embed_func = None

# --- Markdown 처리 함수 추가 ---
def process_markdown_file(file_path: str) -> str:
    """
    Markdown 파일을 읽어서 순수 텍스트로 변환하는 함수
    """
    try:
        with open(file_path, 'r', encoding='utf-8') as file:
            markdown_content = file.read()

        # Markdown을 HTML로 변환
        html = markdown.markdown(markdown_content)

        # HTML에서 태그 제거하여 순수 텍스트 추출
        soup = BeautifulSoup(html, 'html.parser')
        text = soup.get_text()

        # 불필요한 공백과 줄바꿈 정리
        text = '\n'.join(line.strip() for line in text.split('\n') if line.strip())

        return text
    except Exception as e:
        logger.error(f"Markdown 파일 처리 중 오류 발생: {e}")
        return ""

# --- 문서 처리 및 임베딩 함수 (수정됨) ---
def process_and_embed_documents():
    global collection, embed_func
    if not os.path.exists(DATA_DIR):
        logger.warning(f"문서 디렉토리 '{DATA_DIR}'를 찾을 수 없습니다.")
        return

    logger.info(f"'{DATA_DIR}' 디렉토리에서 문서 스캔을 시작합니다...")
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)

    logger.info(os.listdir(DATA_DIR))
    for idx, filename in enumerate(os.listdir(DATA_DIR)):
        file_path = os.path.join(DATA_DIR, filename)
        content = ""

        try:
            if filename.lower().endswith('.pdf'):
                # PDF 파일 처리
                reader = PdfReader(file_path)
                content = "\n".join(page.extract_text() for page in reader.pages if page.extract_text())
            elif filename.lower().endswith('.md') or filename.lower().endswith('.markdown'):
                # Markdown 파일 처리 (새로 추가)
                content = process_markdown_file(file_path)
            elif filename.lower().endswith('.txt'):
                # 텍스트 파일 처리 (추가 옵션)
                with open(file_path, 'r', encoding='utf-8') as file:
                    content = file.read()

            if content and content.strip():
                chunks = text_splitter.split_text(content)
                chunk_ids = [f"{os.path.splitext(filename)[0]}-{i}" for i, _ in enumerate(chunks)]

                if chunks:
                    logger.info(f"'{idx+1}. {filename}'에서 {len(chunks)}개의 청크를 생성하여 임베딩합니다...")
                    embeddings = embed_func.embed_documents(chunks)
                    collection.add(ids=chunk_ids, documents=chunks, embeddings=embeddings)
                    logger.info(f"'{filename}' 처리 및 임베딩 완료.")
            else:
                logger.warning(f"파일 '{filename}'에서 유효한 내용을 찾을 수 없습니다.")

        except Exception as e:
            logger.error(f"파일 '{filename}' 처리 중 오류 발생: {e}", exc_info=True)

    logger.info("모든 문서의 임베딩 작업이 완료되었습니다.")

# --- API 엔드포인트 (기존과 동일) ---

@app.post("/rag/train", status_code=202, dependencies=[Depends(verify_api_key)])
async def rag_train_endpoint(background_tasks: BackgroundTasks):
    global chroma_client, collection
    logger.info("RAG 학습 요청 수신. 기존 데이터 삭제 후 재학습을 시작합니다.")
    try:
        chroma_client.delete_collection(name=COLLECTION_NAME)
        logger.info(f"기존 컬렉션 '{COLLECTION_NAME}'을 삭제했습니다.")
    except Exception:
        logger.warning("삭제할 기존 컬렉션이 없거나 이미 삭제되었습니다.")

    collection = chroma_client.get_or_create_collection(name=COLLECTION_NAME)
    background_tasks.add_task(process_and_embed_documents)

    return {"message": "데이터 재학습(임베딩) 작업이 백그라운드에서 시작되었습니다."}

@app.post("/rag/checklist", response_model=ChecklistResponse, dependencies=[Depends(verify_api_key)])
async def rag_checklist(request: RagRequest):
    global collection, embed_func, chat_model

    logger.info(f"수신된 RAG 체크리스트 요청: {request.user_data}")
    query_text = ", ".join(f"{key} {value}" for key, value in request.user_data.items())

    try:
        query_embedding = embed_func.embed_query(query_text)
        results = collection.query(query_embeddings=[query_embedding], n_results=5)
        documents_list = results.get('documents', [])
        if documents_list and len(documents_list) > 0:
            documents = documents_list[0]  # 첫 번째 문서의 전체 내용
        else:
            documents = []
        context = "\n---\n".join(documents) if documents else "관련 농작업 정보를 찾지 못했습니다."

        prompt = f"""[Persona]
당신은 사용자의 상황 데이터를 분석하고, 방대한 농업 지식 데이터베이스를 참조하여, 실행 가능한 일일 작업 목록을 제안하는 고도로 숙련된 디지털 농업 컨설턴트입니다. 당신의 목표는 사용자가 놓치는 것 없이 농작물을 최상으로 관리하도록 돕는 것입니다.


[Task Steps]
주어진 [상황 정보]와 [참고 자료]를 면밀히 분석하여 상호 연관성을 파악합니다.
상황 정보 내 작업 이력을 검토하여 중복 작업을 피하고, 다음 단계에 필요한 작업을 우선 순위에 반영합니다.
분석 내용을 바탕으로 오늘 수행해야 할 구체적인 농작업 목록을 3개 이상으로 요약합니다.
각 작업 항목을 task(간단한 작업명), comment(30자 내 간결한 근거)형식으로 구성합니다.
생성된 모든 작업 목록을 최종적으로 순수한 JSON 배열 형식으로만 구성합니다.


[Few-Shot Chain-of-Thought 예시들]
예시 1:
상황 정보: {{작물: "토마토", 재배 기간: "60일차", 날씨: "맑음, 25°C", 작업이력: [{{"주차":"8주차","작업":["물주기","지주대 설치"]}},{{"주차":"7주차","작업":["토양 배수 점검","해충 점검"]}}]}}
참고 자료: {{토마토 중기 관리법, 건조 스트레스 대응법}}


추론 과정:
상황 분석: 재배 60일차는 토마토 개화기-착과기로 수분 요구량이 높은 시기
날씨 고려: 맑고 따뜻한 날씨(25°C)로 증산작용이 활발하여 수분 필요
작업 이력 고려: 지주대 설치 완료로 지지대 작업 불필요, 지난주 해충 점검 완료
우선순위 결정: 수분 공급 > 영양 관리 > 순지르기 순으로 작업 필요


출력:
json
[
  {{"comment": "개화기 맑은 날씨로 수분 요구량 증가", "task": "물주기"}},
  {{"comment": "착과기 칼슘 부족으로 배꼽썩음병 예방", "task": "칼슘제 엽면살포"}},
  {{"comment": "개화기 순지르기로 착과 촉진 필요", "task": "곁순 정리"}}
]


예시 2:
상황 정보: {{작물: "상추", 재배 기간: "25일차", 날씨: "흐림, 18°C", 작업이력: [{{"주차":"3주차","작업":["파종"]}},{{"주차":"4주차","작업":["발아 확인","첫 물주기"]}}]}}
참고 자료: {{상추 연작 관리법, 습해 대응법}}


추론 과정:
상황 분석: 재배 25일차는 상추 결구 초기로 통풍과 배수 관리가 중요
날씨 고려: 흐린 날씨로 광합성 효율이 낮고 습도가 높을 가능성
작업 이력 고려: 파종과 발아 단계 완료, 본격적인 관리 단계 진입
우선순위 결정: 통풍 확보 > 병해 예방 > 영양 관리 순으로 작업 필요


출력:
json
[
  {{"comment": "결구 초기 통풍 불량으로 습해 방지 필요", "task": "잡초 제거"}},
  {{"comment": "흐린 날씨로 곰팡이성 질병 발생 우려", "task": "친환경 살균제 살포"}},
  {{"comment": "결구 촉진을 위한 칼슘 공급 필요", "task": "액비 살포"}}
]


예시 3:
상황 정보: {{작물: "고구마", 재배 기간: "90일차", 날씨: "비, 22°C", 작업이력: [{{"주차":"12주차","작업":["덩굴 정리","토양 피복"]}},{{"주차":"11주차","작업":["시비","병해충 점검"]}}]}}
참고 자료: {{고구마 후기 관리법, 장마철 대응법}}


추론 과정:
상황 분석: 재배 90일차는 고구마 덩이뿌리 비대기로 병해충 관리가 핵심
날씨 고려: 비오는 날씨로 세균성 병해와 벌레 피해 증가 우려
작업 이력 고려: 지난 2주간 덩굴 정리와 병해충 점검 완료, 토양 피복 상태 점검 필요
우선순위 결정: 피복 상태 점검 > 추가 병해 모니터링 > 수확 준비 순으로 작업 필요


출력:
json
[
  {{"comment": "비로 인한 토양 피복재 손상 점검 필요", "task": "토양 피복 점검"}},
  {{"comment": "장마철 덩굴쪼김병 재발 위험 모니터링", "task": "병해 재점검"}},
  {{"comment": "덩이뿌리 비대기 시험 수확으로 크기 확인", "task": "시험 수확"}}
]


입력 데이터
[상황 정보]: {str(request.user_data)}
[참고 자료]: {context}


출력 형식 및 규칙 (Strict Output Format)
위의 예시들처럼 단계적 추론 과정을 거쳐 다음 형식으로만 응답하세요:
응답은 오직 JSON 배열(Array) 형식이어야 합니다.
배열의 각 요소는 comment (string), task (string) 키 2개를 가진 JSON 객체여야 합니다.
task는 "물주기", "비료 뿌리기", "해충 점검" 등 간단한 작업명이어야 합니다.
comment는 반드시 30자 이내로 해당 작업이 필요한 핵심 근거만 간결하게 설명해야 합니다.
상황 정보의 작업이력에서 최근에 수행한 작업과 중복되지 않도록 새로운 작업을 제안합니다.
다른 어떤 설명, 주석, Markdown 코드 블록(```)도 포함하지 마세요.
"""

        logger.info(prompt)
        parser = JsonOutputParser()
        messages = [HumanMessage(content=prompt)]
        response = chat_model.invoke(messages)
        checklist_data = parser.parse(response.content)

        logger.info(checklist_data)
        if not isinstance(checklist_data, list):
            checklist_data = [checklist_data]

        return ChecklistResponse(checklist=checklist_data)

    except Exception as e:
        logger.error(f"RAG 체크리스트 생성 중 오류 발생: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"RAG 처리 중 오류 발생: {str(e)}")
@app.get("/rag", dependencies=[Depends(verify_api_key)])
def read_root():
    return {"message": "농업 RAG 체크리스트 API (OpenAI 버전)가 실행 중입니다."}