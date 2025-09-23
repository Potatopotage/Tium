package com.example.tium.weather.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestParam;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.weather.dto.response.WeatherResponse;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

@Tag(name = "날씨", description = "날씨 정보 조회 API")
public interface WeatherApi {

	@Operation(summary = "날씨 예보 조회", description = "위도와 경도를 기반으로 날씨 예보를 조회합니다.")
	ResponseEntity<ApiResponse<WeatherResponse>> getWeatherForecast(
		@Parameter(description = "위도", example = "37.5665", required = true)
		@RequestParam @NotNull @DecimalMin(value = "33.0") @DecimalMax(value = "43.0") Double latitude,

		@Parameter(description = "경도", example = "126.9780", required = true)
		@RequestParam @NotNull @DecimalMin(value = "124.0") @DecimalMax(value = "132.0") Double longitude
	);
}
