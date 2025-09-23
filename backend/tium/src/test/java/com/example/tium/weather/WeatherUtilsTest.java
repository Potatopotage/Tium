package com.example.tium.weather;

import static org.assertj.core.api.Assertions.*;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import com.example.tium.weather.dto.ForecastTime;
import com.example.tium.weather.dto.GridCoordinate;
import com.example.tium.weather.utils.WeatherUtils;

class WeatherUtilsTest {

	private final WeatherUtils weatherUtils = new WeatherUtils();

	@Test
	@DisplayName("위도/경도를 기상청 격자 좌표로 변환 - 서울시청")
	void testLatLonToGrid_Seoul() {
		double lat = 37.5665; // 서울시청 위도
		double lon = 126.978; // 서울시청 경도

		GridCoordinate result = weatherUtils.latLonToGrid(lat, lon);

		assertThat(result.nx()).isEqualTo(60);
		assertThat(result.ny()).isEqualTo(127);
	}

	@Test
	@DisplayName("예보 시간 계산 테스트")
	void testCalculateForecastTime() {
		ForecastTime result = weatherUtils.calculateForecastTime();

		assertThat(result.baseDate()).isNotNull();
		assertThat(result.baseTime()).isNotNull();
		assertThat(result.baseDate()).hasSize(8); // YYYYMMDD 형식
		assertThat(result.baseTime()).hasSize(4); // HHMM 형식
		assertThat(result.baseTime()).endsWith("00"); // 정시 시간
	}
}
