package com.example.tium.task.exception;

import com.example.tium.common.exception.ErrorCode;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum TaskErrorCode implements ErrorCode {

	TASK_NOT_FOUND("T001", "할 일을 찾을 수 없습니다.", 404),
	TASK_ACCESS_DENIED("T100", "해당 작물의 할일이 아닙니다.", 403);

	private final String code;
	private final String message;
	private final int httpStatus;
}
