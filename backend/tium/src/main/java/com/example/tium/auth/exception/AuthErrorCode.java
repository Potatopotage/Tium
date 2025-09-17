package com.example.tium.auth.exception;

import com.example.tium.common.exception.ErrorCode;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum AuthErrorCode implements ErrorCode {

	INVALID_PASSWORD("A001", "이메일 또는 비밀번호가 올바르지 않습니다.", 401),
	INVALID_REFRESH_TOKEN("A002", "유효하지 않은 리프레시 토큰입니다.", 401),
	USER_NOT_FOUND_FOR_AUTH("A003", "인증할 사용자를 찾을 수 없습니다.", 401),
	LOGIN_FAILED("A004", "로그인에 실패했습니다.", 401),
	TOKEN_EXPIRED("A005", "토큰이 만료되었습니다.", 401);

	private final String code;
	private final String message;
	private final int httpStatus;
}
