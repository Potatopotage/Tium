package com.example.tium.diary.exception;

import com.example.tium.common.exception.ErrorCode;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum DiaryErrorCode implements ErrorCode {

	DIARY_NOT_FOUND("D001", "일기를 찾을 수 없습니다.", 404),
	UNAUTHORIZED_ACCESS("D002", "해당 리소스에 대한 권한이 없습니다.", 403),
	TOO_MANY_IMAGES("D003", "이미지는 최대 10장까지 업로드할 수 있습니다.", 400),
	IMAGE_UPLOAD_FAILED("D004", "이미지 업로드에 실패했습니다.", 500),
	INVALID_IMAGE_FILE("D005", "유효하지 않은 이미지 파일입니다.", 400),
	IMAGE_SIZE_TOO_LARGE("D006", "이미지 파일 크기가 너무 큽니다.", 400);

	private final String code;
	private final String message;
	private final int httpStatus;
}
