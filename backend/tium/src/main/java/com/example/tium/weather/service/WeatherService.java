package com.example.tium.weather.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.weather.dto.ForecastTime;
import com.example.tium.weather.dto.GridCoordinate;
import com.example.tium.weather.dto.KmaApiResponse;
import com.example.tium.weather.dto.WeatherItem;
import com.example.tium.weather.dto.response.WeatherResponse;
import com.example.tium.weather.exception.WeatherErrorCode;
import com.example.tium.weather.utils.WeatherUtils;

import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
public class WeatherService {

	private final RestClient restClient;
	private final WeatherUtils weatherUtils;
	@Value("${weather.api.key}")
	private String apiKey;

	@Autowired
	WeatherService(@Qualifier("restClientWeather") RestClient restClient, WeatherUtils weatherUtils) {
		this.restClient = restClient;
		this.weatherUtils = weatherUtils;
	}

	public WeatherResponse getWeatherForecast(Double latitude, Double longitude) {
		GridCoordinate grid = weatherUtils.latLonToGrid(latitude, longitude);

		ForecastTime forecastTime = weatherUtils.calculateForecastTime();

		try {
			String apiUrl = String.format(
				"http://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getVilageFcst?serviceKey=%s&numOfRows=1000&pageNo=1&dataType=XML&base_date=%s&base_time=%s&nx=%d&ny=%d",
				apiKey, forecastTime.baseDate(), forecastTime.baseTime(), grid.nx(), grid.ny()
			);
			log.debug("기상청 API 호출 URL: {}", apiUrl);

			String xmlResponse = restClient.get()
				.uri(uriBuilder -> uriBuilder
					.scheme("http")
					.host("apis.data.go.kr")
					.path("/1360000/VilageFcstInfoService_2.0/getVilageFcst")
					.queryParam("serviceKey", apiKey)
					.queryParam("numOfRows", "1000")
					.queryParam("pageNo", "1")
					.queryParam("dataType", "XML")
					.queryParam("base_date", forecastTime.baseDate())
					.queryParam("base_time", forecastTime.baseTime())
					.queryParam("nx", grid.nx())
					.queryParam("ny", grid.ny())
					.build())
				.retrieve()
				.body(String.class);

			log.debug("XML 응답: {}", xmlResponse);

			KmaApiResponse response = restClient.get()
				.uri(uriBuilder -> uriBuilder
					.scheme("http")
					.host("apis.data.go.kr")
					.path("/1360000/VilageFcstInfoService_2.0/getVilageFcst")
					.queryParam("serviceKey", apiKey)
					.queryParam("numOfRows", "1000")
					.queryParam("pageNo", "1")
					.queryParam("dataType", "XML")
					.queryParam("base_date", forecastTime.baseDate())
					.queryParam("base_time", forecastTime.baseTime())
					.queryParam("nx", grid.nx())
					.queryParam("ny", grid.ny())
					.build())
				.retrieve()
				.body(KmaApiResponse.class);

			// 디버깅을 위한 로깅
			log.debug("파싱된 API 응답: response={}, header={}, body={}",
				response, response != null ? response.header() : null,
				response != null ? response.body() : null);

			// 응답 검증
			validateApiResponse(response);

			// 날씨 데이터 파싱
			return parseWeatherData(response, forecastTime);

		} catch (BusinessException e) {
			throw e;
		} catch (Exception e) {
			log.error("기상청 API 호출 실패: {}", e.getMessage());
			throw new BusinessException(WeatherErrorCode.WEATHER_API_CALL_FAILED, e.getMessage(), e);
		}
	}

	private void validateApiResponse(KmaApiResponse response) {
		if (response == null) {
			throw new BusinessException(WeatherErrorCode.WEATHER_API_RESPONSE_NULL, "API 응답이 null입니다");
		}

		if (response.header() == null) {
			throw new BusinessException(WeatherErrorCode.WEATHER_API_RESPONSE_NULL, "API 응답 헤더가 null입니다");
		}

		if (!"00".equals(response.header().resultCode())) {
			String errorMsg = response.header().resultMsg();
			throw new BusinessException(WeatherErrorCode.WEATHER_API_ERROR_RESPONSE, "API 오류: " + errorMsg);
		}

		if (response.body() == null) {
			throw new BusinessException(WeatherErrorCode.WEATHER_API_RESPONSE_NULL, "API 응답 바디가 null입니다");
		}
	}

	private WeatherResponse parseWeatherData(KmaApiResponse response, ForecastTime forecastTime) {
		List<WeatherItem> items = response.body().items().item();

		if (items == null || items.isEmpty()) {
			throw new BusinessException(WeatherErrorCode.WEATHER_DATA_NOT_FOUND);
		}

		WeatherItem firstItem = items.get(0);
		String fcstDate = firstItem.fcstDate();
		String fcstTime = firstItem.fcstTime();

		return new WeatherResponse(
			getDoubleValue(items, "TMP", fcstDate, fcstTime),
			getDoubleValue(items, "PCP", fcstDate, fcstTime),
			getDoubleValue(items, "REH", fcstDate, fcstTime),
			getDoubleValue(items, "WSD", fcstDate, fcstTime),
			getDoubleValue(items, "VEC", fcstDate, fcstTime),
			getDoubleValue(items, "POP", fcstDate, fcstTime),
			getStringValue(items, "SKY", fcstDate, fcstTime),
			getStringValue(items, "PTY", fcstDate, fcstTime),
			forecastTime.baseDate(),
			forecastTime.baseTime(),
			fcstDate,
			fcstTime
		);
	}

	private Double getDoubleValue(List<WeatherItem> items, String category, String fcstDate, String fcstTime) {
		String value = getStringValue(items, category, fcstDate, fcstTime);
		if (value == null) {
			return null;
		}

		try {
			return Double.parseDouble(value);
		} catch (NumberFormatException e) {
			return null;
		}
	}

	private String getStringValue(List<WeatherItem> items, String category, String fcstDate, String fcstTime) {
		return items.stream()
			.filter(item -> category.equals(item.category()))
			.filter(item -> fcstDate.equals(item.fcstDate()))
			.filter(item -> fcstTime.equals(item.fcstTime()))
			.map(WeatherItem::fcstValue)
			.findFirst()
			.orElse(null);
	}
}
