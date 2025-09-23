package com.example.tium.weather.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.weather.dto.response.WeatherResponse;
import com.example.tium.weather.service.WeatherService;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/weather")
@RequiredArgsConstructor
public class WeatherController implements WeatherApi {

	private final WeatherService weatherService;

	@GetMapping("/forecast")
	public ResponseEntity<ApiResponse<WeatherResponse>> getWeatherForecast(
		@RequestParam @NotNull @DecimalMin(value = "33.0") @DecimalMax(value = "43.0") Double latitude,
		@RequestParam @NotNull @DecimalMin(value = "124.0") @DecimalMax(value = "132.0") Double longitude) {

		WeatherResponse weatherData = weatherService.getWeatherForecast(latitude, longitude);
		return ResponseEntity.ok(ApiResponse.success("날씨 정보를 성공적으로 조회했습니다.", weatherData));
	}
}
