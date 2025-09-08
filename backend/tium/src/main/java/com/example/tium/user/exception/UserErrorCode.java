package com.example.tium.user.exception;

import com.example.tium.common.exception.ErrorCode;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum UserErrorCode implements ErrorCode {

	// 사용자 관련 에러 (U001~U099)
	USER_NOT_FOUND("U001", "사용자를 찾을 수 없습니다.", 404),
	EMAIL_ALREADY_EXISTS("U003", "이미 존재하는 이메일입니다.", 409),
	INVALID_PASSWORD("U004", "비밀번호가 올바르지 않습니다.", 400),

	// 사용자 인증/권한 에러 (U100~U199)
	USER_UNAUTHORIZED("U100", "인증되지 않은 사용자입니다.", 401),
	USER_ACCESS_DENIED("U101", "접근 권한이 없습니다.", 403),
	USER_ACCOUNT_LOCKED("U102", "계정이 잠겨있습니다.", 423);

	private final String code;
	private final String message;
	private final int httpStatus;
}
