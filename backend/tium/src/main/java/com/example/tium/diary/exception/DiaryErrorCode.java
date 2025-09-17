package com.example.tium.diary.exception;

import com.example.tium.common.exception.ErrorCode;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum DiaryErrorCode implements ErrorCode {

	DIARY_NOT_FOUND("D001", "일기를 찾을 수 없습니다.", 404),
	UNAUTHORIZED_ACCESS("D002", "해당 리소스에 대한 권한이 없습니다.", 403);

	private final String code;
	private final String message;
	private final int httpStatus;
}
