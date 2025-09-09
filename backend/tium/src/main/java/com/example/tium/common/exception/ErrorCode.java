package com.example.tium.common.exception;

public interface ErrorCode {
	String getCode();

	String getMessage();

	int getHttpStatus();
}
