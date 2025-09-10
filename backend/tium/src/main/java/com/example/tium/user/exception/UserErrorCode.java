package com.example.tium.user.exception;

import com.example.tium.common.exception.ErrorCode;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum UserErrorCode implements ErrorCode {

	USER_NOT_FOUND("U001", "사용자를 찾을 수 없습니다.", 404),
	USER_ALREADY_EXISTS("U002", "이미 존재하는 사용자입니다.", 409),
	PROFILE_UPDATE_FAILED("U003", "프로필 수정에 실패했습니다.", 500),
	SAME_PASSWORD("U004", "동일한 비밀번호로는 변경할 수 없습니다.", 400);

	private final String code;
	private final String message;
	private final int httpStatus;
}
