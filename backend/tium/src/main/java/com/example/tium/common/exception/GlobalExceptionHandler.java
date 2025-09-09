package com.example.tium.common.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindException;
import org.springframework.validation.FieldError;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

import com.example.tium.common.response.ApiResponse;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

	// BusinessException 처리
	@ExceptionHandler(BusinessException.class)
	public ResponseEntity<ApiResponse<Void>> handleBusinessException(BusinessException exception) {

		log.warn("Business Exception: {} - {}", exception.getErrorCode().getCode(), exception.getMessage());

		ApiResponse<Void> response = ApiResponse.failure(exception.getMessage(), exception.getErrorCode().getCode());
		return ResponseEntity
			.status(exception.getErrorCode().getHttpStatus())
			.body(response);
	}

	// Validation 예외 처리 (@Valid)
	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<ApiResponse<Void>> handleValidationException(MethodArgumentNotValidException exception) {

		FieldError fieldError = exception.getBindingResult().getFieldError();
		String message = fieldError != null ? fieldError.getDefaultMessage() : "입력값이 올바르지 않습니다.";

		log.warn("Validation Exception: {}", message);

		ApiResponse<Void> response = ApiResponse.failure(message, CommonErrorCode.VALIDATION_FAILED.getCode());
		return ResponseEntity
			.status(HttpStatus.BAD_REQUEST)
			.body(response);
	}

	// Bind 예외 처리
	@ExceptionHandler(BindException.class)
	public ResponseEntity<ApiResponse<Void>> handleBindException(BindException exception) {

		FieldError fieldError = exception.getBindingResult().getFieldError();
		String message = fieldError != null ? fieldError.getDefaultMessage() : "입력값이 올바르지 않습니다.";

		log.warn("Bind Exception: {}", message);

		ApiResponse<Void> response = ApiResponse.failure(message, CommonErrorCode.VALIDATION_FAILED.getCode());
		return ResponseEntity
			.status(HttpStatus.BAD_REQUEST)
			.body(response);
	}

	// 필수 파라미터 누락 예외 처리
	@ExceptionHandler(MissingServletRequestParameterException.class)
	public ResponseEntity<ApiResponse<Void>> handleMissingParameterException(
		MissingServletRequestParameterException exception) {

		String message = String.format("필수 파라미터가 누락되었습니다: %s", exception.getParameterName());
		log.warn("Missing Parameter Exception: {}", message);

		ApiResponse<Void> response = ApiResponse.failure(message, CommonErrorCode.MISSING_REQUIRED_FIELD.getCode());
		return ResponseEntity
			.status(HttpStatus.BAD_REQUEST)
			.body(response);
	}

	// 타입 변환 예외 처리
	@ExceptionHandler(MethodArgumentTypeMismatchException.class)
	public ResponseEntity<ApiResponse<Void>> handleTypeMismatchException(
		MethodArgumentTypeMismatchException exception) {

		String message = String.format("잘못된 파라미터 타입입니다: %s", exception.getName());
		log.warn("Type Mismatch Exception: {}", message);

		ApiResponse<Void> response = ApiResponse.failure(message, CommonErrorCode.INVALID_FORMAT.getCode());
		return ResponseEntity
			.status(HttpStatus.BAD_REQUEST)
			.body(response);
	}

	// HTTP 메소드 지원하지 않음 예외 처리
	@ExceptionHandler(HttpRequestMethodNotSupportedException.class)
	public ResponseEntity<ApiResponse<Void>> handleMethodNotSupportedException(
		HttpRequestMethodNotSupportedException exception) {

		log.warn("Method Not Supported Exception: {}", exception.getMessage());

		ApiResponse<Void> response = ApiResponse.failure(CommonErrorCode.METHOD_NOT_ALLOWED);
		return ResponseEntity
			.status(HttpStatus.METHOD_NOT_ALLOWED)
			.body(response);
	}

	// 모든 예외의 최종 처리
	@ExceptionHandler(Exception.class)
	public ResponseEntity<ApiResponse<Void>> handleGeneralException(Exception exception) {

		log.error("Unexpected Exception: {} - {}", exception.getClass().getSimpleName(), exception.getMessage(),
			exception);

		ApiResponse<Void> response = ApiResponse.failure(CommonErrorCode.INTERNAL_SERVER_ERROR);
		return ResponseEntity
			.status(HttpStatus.INTERNAL_SERVER_ERROR)
			.body(response);
	}
}
