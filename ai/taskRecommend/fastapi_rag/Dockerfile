# 1. Python 공식 이미지를 기반으로 시작
FROM python:3.11-slim

# 2. 작업 디렉토리 설정
WORKDIR /app

# 3. 의존성 설치를 위해 requirements.txt 파일을 먼저 복사
COPY ./requirements.txt /app/requirements.txt

# 4. 의존성 설치 (pip 캐시를 활용하여 빌드 속도 향상)
RUN pip install --no-cache-dir --upgrade -r /app/requirements.txt

# 5. 나머지 소스 코드를 작업 디렉토리로 복사
COPY . /app

# 6. FastAPI 애플리케이션 실행
# 0.0.0.0으로 호스트를 지정해야 Docker 외부에서 접근 가능
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "11000"]