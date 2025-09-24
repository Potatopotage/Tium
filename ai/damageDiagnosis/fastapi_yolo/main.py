import io
from fastapi import FastAPI,HTTPException, File, UploadFile, Header, Depends
from fastapi.responses import JSONResponse
from PIL import Image
from ultralytics import YOLO
import os
import logging

# FastAPI 앱 인스턴스 생성
app = FastAPI(title="YOLOv11 Object Detection API")

# --- 모델 로드 ---
# Docker 컨테이너 내의 모델 경로를 지정합니다.
# Dockerfile에서 소스 코드를 /app으로 복사했으므로, 그 기준에 맞춥니다.
MODEL_PATH = os.path.join(os.path.dirname(__file__), "best.pt")

SECRET_API_KEY = "your-secret-api-key-12345"

async def verify_api_key(x_api_key: str = Header(...)):
    if x_api_key != SECRET_API_KEY:
        raise HTTPException(status_code=403, detail="Invalid API Key")
    


# INFO 레벨 이상의 로그만 출력하도록 기본 설정
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger("yolo_api")

# 결과 별 해결 방안
solutions = {
    "다량원소결핍P": "뿌리 생장 개선을 위해 적절한 인 비료를 공급해야 해요",
    "다량원소결핍K": "소형 칼리비료를 활용하거나 바나나 껍질을 묻어주면 좋아요",
    "다량원소결핍N": "질소 비료를 공급해야 해요",
    "정상": "쑥쑥 잘 자라고 있어요",
    "칼슘결핍": "깨진 달걀껍질을 흙에 첨가해 칼슘을 보충해야 해요",
    "탄저병": "밀식을 피하고 통풍을 좋게 해주고, 수확 후 병든 식물체는 소각하거나 깊이갈이를 하여 전염원을 제거해요",
    "탄저병반응": "밀식을 피하고 통풍을 좋게 해주고, 수확 후 병든 식물체는 소각하거나 깊이갈이를 하여 전염원을 제거해요",
    "흰가루병": "물과 베이킹소다를 섞은 혼합물을 감염된 식물에 뿌려주세요",
    "냉해피해": "상한 잎은 자연스레 떨어지도록 기다리고, 영양제를 살포하면 회복에 도움이 돼요",
    "잿빛곰팡이병": "병든 부위를 제거하고 포장을 청결하게 관리해 주세요",
    "잿빛곰팡이병반응": "병든 부위를 제거하고 포장을 청결하게 관리해 주세요",
    "흰가루병반응": "물과 베이킹소다를 섞은 혼합물을 감염된 식물에 뿌려주세요",
    "노균병": "병든 잎을 제거하고, 잎에 물방울이 맺히지 않도록 관리해 주세요",
    "노균병반응": "병든 잎을 제거하고, 잎에 물방울이 맺히지 않도록 관리해 주세요",
    "일소피해": "충분한 수분을 공급해 주세요",
    "축과병": "붕소 비료를 엽먼시비 혹은 토양에 시비해 주세요",
    "열과": "비닐 멀칭, 배수로 정비를 통해 토양의 수분 변화를 낮춰 주세요",
    "파프리카잘록병": "온실 공간과 양액 공급 라인, 밸브 등을 소독해 주세요"
}

try:
    # 애플리케이션 시작 시 YOLOv11 모델 로드
    model = YOLO(MODEL_PATH)
    model_loaded = True
except Exception as e:
    model = None
    model_loaded = False
    model_load_error = str(e)
    logger.error(f"Failed to load model from {MODEL_PATH}", exc_info=True) 


# --- API 엔드포인트 ---

@app.on_event("startup")
async def startup_event():
    """애플리케이션 시작 시 모델 로드 상태를 확인합니다."""
    if not model_loaded:
        logger.error(f"Model loading failed. API will run without a model. Error: {model_load_error}")
    else:
        logger.info("Model loaded successfully. Ready to accept requests.")

@app.get("/detect", summary="Health Check", dependencies=[Depends(verify_api_key)])
async def root():
    """서버 상태를 확인하는 기본 엔드포인트입니다."""
    if not model_loaded:
        return JSONResponse(
            status_code=500,
            content={"message": f"Server is up, but model failed to load. Error: {model_load_error}"}
        )
    return {"message": "YOLOv11 FastAPI server is running and model is loaded."}


@app.post("/detect", summary="Perform Object Detection", dependencies=[Depends(verify_api_key)])
async def detect_objects(file: UploadFile = File(..., description="Image file for object detection")):
    """
    업로드된 이미지 파일에서 객체를 탐지하고 결과를 반환합니다.
    """
    if not model_loaded:
        return JSONResponse(
            status_code=503,
            content={"message": "Model is not available. Please check server logs."}
        )

    # 파일 유효성 검사
    if not file.content_type.startswith("image/"):
        logger.warning(f"Invalid file type uploaded: {file.content_type}") # 추가된 부분: 잘못된 파일 타입 로그
        return JSONResponse(status_code=400, content={"message": "File provided is not an image."})

    logger.info(f"Received detection request for file: {file.filename} (content-type: {file.content_type})")

    try:
        # 이미지 데이터를 읽고 PIL 이미지 객체로 변환
        image_bytes = await file.read()
        image = Image.open(io.BytesIO(image_bytes))

        # YOLO 모델로 추론 실행
        results = model(image)
        logger.info(results[0])
        logger.info(results[0].probs)

        # Ultralytics results 객체는 리스트 형태이므로, 첫 번째 결과를 사용합니다.
        # 객체가 탐지되지 않은 경우를 대비하여 안전하게 접근합니다.
        detections = ""
        if results and results[0] is not None:
            detections = results[0].names[results[0].probs.top1]

        logger.info(f"Successfully detected")
        logger.info(detections)
      
        return {
            "detections": detections,
            "solutions": solutions[detections]
        }

    except Exception as e:
        logger.error(f"An error occurred during detection for file: {file.filename}", exc_info=True)
        return JSONResponse(
            status_code=500,
            content={"message": f"An error occurred during detection: {str(e)}"}
        )

