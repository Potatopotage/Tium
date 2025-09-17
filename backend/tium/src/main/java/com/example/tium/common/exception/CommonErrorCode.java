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
	INVALID_JSON_FORMAT("C103", "JSON 형식이 올바르지 않습니다.", 400);

	private final String code;
	private final String message;
	private final int httpStatus;
}
