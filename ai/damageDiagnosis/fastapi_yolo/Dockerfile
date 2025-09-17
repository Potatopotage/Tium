# 베이스 이미지로 Python 3.9 사용
FROM python:3.9-slim

# STEP 1: 필요한 시스템 라이브러리 설치
RUN apt-get update && apt-get install -y \
    libgl1 \
    libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

# STEP 2: 작업 디렉토리 설정
WORKDIR /app

# STEP 3: 의존성 설치를 위해 requirements.txt 파일을 먼저 복사
COPY ./requirements.txt /app/requirements.txt

# STEP 4: 의존성 설치
RUN pip install --no-cache-dir --upgrade -r /app/requirements.txt

# STEP 5: 나머지 소스 코드를 작업 디렉토리로 복사
COPY . /app

# uvicorn 서버 실행
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "20000"]
