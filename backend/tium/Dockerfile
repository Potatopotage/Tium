FROM gradle:8.5-jdk17-alpine AS builder

WORKDIR /build
COPY build.gradle settings.gradle gradle.properties ./

RUN gradle dependencies

COPY src ./src

RUN gradle bootJar --no-daemon


FROM openjdk:17-jdk-slim

WORKDIR /app

COPY --from=builder /build/build/libs/*.jar app.jar
COPY .env ./

# 애플리케이션 포트 노출
EXPOSE 8088

ENTRYPOINT ["java", "-jar", "app.jar"]