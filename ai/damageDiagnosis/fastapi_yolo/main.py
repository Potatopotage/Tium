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
            "detections": detections
        }

    except Exception as e:
        logger.error(f"An error occurred during detection for file: {file.filename}", exc_info=True)
        return JSONResponse(
            status_code=500,
            content={"message": f"An error occurred during detection: {str(e)}"}
        )

