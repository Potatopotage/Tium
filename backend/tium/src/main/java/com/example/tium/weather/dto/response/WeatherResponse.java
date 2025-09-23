package com.example.tium.weather.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "날씨 정보 응답")
public record WeatherResponse(
	@Schema(description = "기온 (°C)", example = "25.3")
	Double temperature,

	@Schema(description = "강수량 (mm)", example = "0.0")
	Double precipitation,

	@Schema(description = "습도 (%)", example = "65.0")
	Double humidity,

	@Schema(description = "풍속 (m/s)", example = "2.1")
	Double windSpeed,

	@Schema(description = "풍향 (도)", example = "270.0")
	Double windDirection,

	@Schema(description = "강수확률 (%)", example = "30.0")
	Double precipitationProbability,

	@Schema(description = "하늘상태 (1:맑음, 3:구름많음, 4:흐림)", example = "1")
	String skyCondition,

	@Schema(description = "강수형태 (0:없음, 1:비, 2:비/눈, 3:눈, 5:빗방울, 6:빗방울눈날림, 7:눈날림)", example = "0")
	String precipitationType,

	@Schema(description = "발표일자", example = "20240922")
	String baseDate,

	@Schema(description = "발표시각", example = "1100")
	String baseTime,

	@Schema(description = "예보일자", example = "20240922")
	String forecastDate,

	@Schema(description = "예보시각", example = "1200")
	String forecastTime
) {

}
