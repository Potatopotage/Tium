package com.example.tium.weather.exception;

import com.example.tium.common.exception.ErrorCode;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum WeatherErrorCode implements ErrorCode {

	WEATHER_API_CALL_FAILED("W001", "기상청 API 호출에 실패했습니다.", 500),
	WEATHER_API_RESPONSE_NULL("W002", "기상청 API 응답이 null입니다.", 500),
	WEATHER_API_ERROR_RESPONSE("W003", "기상청 API에서 오류 응답을 반환했습니다.", 500),
	WEATHER_DATA_NOT_FOUND("W004", "날씨 데이터를 찾을 수 없습니다.", 404),
	INVALID_COORDINATES("W005", "유효하지 않은 좌표입니다.", 400);

	private final String code;
	private final String message;
	private final int httpStatus;
}
