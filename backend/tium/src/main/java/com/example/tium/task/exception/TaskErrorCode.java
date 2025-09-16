package com.example.tium.task.exception;

import com.example.tium.common.exception.ErrorCode;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum TaskErrorCode implements ErrorCode {

	TASK_NOT_FOUND("T001", "할 일을 찾을 수 없습니다.", 404),
	TASK_ACCESS_DENIED("T100", "해당 작물의 할일이 아닙니다.", 403),
	TASK_CONTENT_SERIALIZE_FAILED("T400", "할일 내용 저장 중 오류가 발생했습니다.", 500),
	TASK_CONTENT_DESERIALIZE_FAILED("T401", "할일 내용 불러오기 중 오류가 발생했습니다.", 500);

	private final String code;
	private final String message;
	private final int httpStatus;
}
