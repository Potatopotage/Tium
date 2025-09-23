package com.example.tium.common.exception;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum CommonErrorCode implements ErrorCode {

	INTERNAL_SERVER_ERROR("C001", "서버 내부 오류가 발생했습니다.", 500),
	INVALID_INPUT("C002", "잘못된 입력값입니다.", 400),
	UNAUTHORIZED("C003", "인증이 필요합니다.", 401),
	FORBIDDEN("C004", "접근 권한이 없습니다.", 403),
	NOT_FOUND("C005", "요청한 리소스를 찾을 수 없습니다.", 404),
	METHOD_NOT_ALLOWED("C006", "허용되지 않은 HTTP 메소드입니다.", 405),
	VALIDATION_FAILED("C100", "데이터 검증에 실패했습니다.", 400),
	MISSING_REQUIRED_FIELD("C101", "필수 입력값이 누락되었습니다.", 400),
	INVALID_FORMAT("C102", "잘못된 형식입니다.", 400),
	INVALID_JSON_FORMAT("C103", "JSON 형식이 올바르지 않습니다.", 400),
	CONTENT_SERIALIZE_FAILED("C104", "JSON 직렬화에 실패했습니다.", 500),
	CONTENT_DESERIALIZE_FAILED("C105", "JSON 역직렬화에 실패했습니다.", 500),
	IMAGE_UPLOAD_FAILED("I100", "이미지 업로드에 실패했습니다.", 500),
	IMAGE_DELETE_FAILED("I101", "이미지 삭제에 실패했습니다.", 500),
	FILE_EMPTY_OR_NULL("I102", "파일이 비어있거나 유효하지 않습니다.", 400),
	FILE_SIZE_EXCEEDED("I103", "파일 크기가 제한을 초과했습니다.", 400),
	INVALID_FILE_NAME("I104", "파일명이 유효하지 않습니다.", 400),
	UNSUPPORTED_IMAGE_TYPE("I105", "지원하지 않는 파일 형식입니다.", 400),
	INVALID_MINIO_URL("I106", "유효하지 않은 MinIO URL입니다.", 400);

	private final String code;
	private final String message;
	private final int httpStatus;
}
