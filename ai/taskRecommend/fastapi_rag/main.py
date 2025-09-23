import os
import logging
import json
from contextlib import asynccontextmanager
from typing import List, Dict, Any

import chromadb
from fastapi import FastAPI, HTTPException, BackgroundTasks, Header, Depends
from pydantic import BaseModel
from pypdf import PdfReader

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

# --- 문서 처리 및 임베딩 함수 ---
def process_and_embed_documents():
    global collection, embed_func
    if not os.path.exists(DATA_DIR):
        logger.warning(f"문서 디렉토리 '{DATA_DIR}'를 찾을 수 없습니다.")
        return

    logger.info(f"'{DATA_DIR}' 디렉토리에서 문서 스캔을 시작합니다...")
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)

    for idx, filename in enumerate(os.listdir(DATA_DIR)):
        file_path = os.path.join(DATA_DIR, filename)
        try:
            if filename.lower().endswith('.pdf'):
                reader = PdfReader(file_path)
                content = "\n".join(page.extract_text() for page in reader.pages if page.extract_text())
                if content:
                    chunks = text_splitter.split_text(content)
                    chunk_ids = [f"{os.path.splitext(filename)[0]}-{i}" for i, _ in enumerate(chunks)]
                    if chunks:
                        logger.info(f"'{idx+1}. {filename}'에서 {len(chunks)}개의 청크를 생성하여 임베딩합니다...")
                        embeddings = embed_func.embed_documents(chunks)
                        collection.add(ids=chunk_ids, documents=chunks, embeddings=embeddings)
                        logger.info(f"'{filename}' 처리 및 임베딩 완료.")
        except Exception as e:
            logger.error(f"파일 '{filename}' 처리 중 오류 발생: {e}", exc_info=True)
    logger.info("모든 문서의 임베딩 작업이 완료되었습니다.")

# --- API 엔드포인트 ---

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
        documents = results.get('documents', [[]])[0]
        context = "\n---\n".join(documents) if documents else "관련 농작업 정보를 찾지 못했습니다."

        prompt = f"""### 페르소나 (Persona)
당신은 사용자의 상황 데이터를 분석하고, 방대한 농업 지식 데이터베이스를 참조하여, 실행 가능한 일일 작업 목록을 제안하는 **고도로 숙련된 디지털 농업 컨설턴트**입니다. 당신의 목표는 사용자가 놓치는 것 없이 농작물을 최상으로 관리하도록 돕는 것입니다.

### 작업 절차 (Task Steps)
1. 주어진 [상황 정보]와 [참고 자료]를 면밀히 분석하여 상호 연관성을 파악합니다.
2. 분석 내용을 바탕으로 오늘 수행해야 할 구체적인 농작업 목록을 **3개이상"으로 요약합니다.
3. 각 작업 항목을 "오늘의 날씨와 재배 기간을 고려할 때, [작업 내용]" 형식의 명확한 문장으로 작성합니다.
4. 생성된 모든 작업 목록을 최종적으로 **순수한 JSON 배열 형식**으로만 구성합니다.

### 입력 데이터
* **[상황 정보]**: {str(request.user_data)}
* **[참고 자료]**: {context}

### 출력 형식 및 규칙 (Strict Output Format)
* 응답은 오직 JSON 배열(Array) 형식이어야 합니다.
* 배열의 각 요소는 오직 `text` (string) 키 하나만 가진 JSON 객체여야 합니다.
* 다른 어떤 설명, 주석, Markdown 코드 블록(```

### 출력 예시 (Few-Shot Example)
```json
[
  {{ "text": "오늘 날씨가 맑고 건조하므로, 고구마 밭에 충분히 물을 줍니다." }},
  {{ "text": "고구마 덩굴쪼김병 초기 증상이 없는지 잎과 줄기를 면밀히 관찰합니다." }},
  {{ "text": "밭고랑 주변의 잡초를 제거하여 양분 경쟁을 막습니다." }}
]
```
이 형식을 **절대로** 지켜야 해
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