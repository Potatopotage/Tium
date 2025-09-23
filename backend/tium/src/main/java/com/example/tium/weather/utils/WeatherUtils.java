package com.example.tium.weather.utils;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

import org.springframework.stereotype.Component;

import com.example.tium.weather.dto.ForecastTime;
import com.example.tium.weather.dto.GridCoordinate;

import lombok.extern.slf4j.Slf4j;

@Component
@Slf4j
public class WeatherUtils {

	// 기상청 공식 파라미터
	private static final double RE = 6371.00877; // 지구 반경(km)
	private static final double GRID = 5.0; // 격자 간격(km)
	private static final double SLAT1 = 30.0; // 투영 위도1(degree)
	private static final double SLAT2 = 60.0; // 투영 위도2(degree)
	private static final double OLON = 126.0; // 기준점 경도(degree)
	private static final double OLAT = 38.0; // 기준점 위도(degree)
	private static final int XO = 43; // 기준점 X좌표(GRID)
	private static final int YO = 136; // 기준점 Y좌표(GRID)

	// 단기예보 발표시간
	private static final int[] FORECAST_TIMES = {2, 5, 8, 11, 14, 17, 20, 23};

	public GridCoordinate latLonToGrid(double lat, double lon) {
		double degrad = Math.PI / 180.0;

		double re = RE / GRID;
		double slat1 = SLAT1 * degrad;
		double slat2 = SLAT2 * degrad;
		double olon = OLON * degrad;
		double olat = OLAT * degrad;

		double sn = Math.tan(Math.PI * 0.25 + slat2 * 0.5) / Math.tan(Math.PI * 0.25 + slat1 * 0.5);
		double logSn = Math.log(Math.cos(slat1) / Math.cos(slat2)) / Math.log(sn);
		double sf = Math.tan(Math.PI * 0.25 + slat1 * 0.5);
		double sfPow = (Math.pow(sf, logSn) * Math.cos(slat1)) / logSn;
		double ro = Math.tan(Math.PI * 0.25 + olat * 0.5);
		double roCalc = (re * sfPow) / Math.pow(ro, logSn);

		double ra = Math.tan(Math.PI * 0.25 + lat * degrad * 0.5);
		double raCalc = (re * sfPow) / Math.pow(ra, logSn);
		double theta = lon * degrad - olon;

		if (theta > Math.PI) {
			theta -= 2.0 * Math.PI;
		}
		if (theta < -Math.PI) {
			theta += 2.0 * Math.PI;
		}
		theta *= logSn;

		int coordinateX = (int)Math.floor(raCalc * Math.sin(theta) + XO + 0.5);
		int coordinateY = (int)Math.floor(roCalc - raCalc * Math.cos(theta) + YO + 0.5);

		log.debug("좌표 변환: lat={}, lon={} -> nx={}, ny={}", lat, lon, coordinateX, coordinateY);

		return new GridCoordinate(coordinateX, coordinateY);
	}

	public ForecastTime calculateForecastTime() {
		LocalDateTime now = LocalDateTime.now();
		LocalDateTime availableTime = now.minusMinutes(10); // API 제공 시간 고려

		int availableHour = availableTime.getHour();
		LocalDate targetDate = availableTime.toLocalDate();
		int targetHour = 23; // 기본값

		for (int i = FORECAST_TIMES.length - 1; i >= 0; i--) {
			if (availableHour >= FORECAST_TIMES[i]) {
				targetHour = FORECAST_TIMES[i];
				break;
			}
		}

		if (availableHour < 2) {
			targetDate = targetDate.minusDays(1);
		}

		String baseDate = targetDate.format(DateTimeFormatter.ofPattern("yyyyMMdd"));
		String baseTime = String.format("%02d00", targetHour);

		log.debug("발표시간 계산: baseDate={}, baseTime={}", baseDate, baseTime);

		return new ForecastTime(baseDate, baseTime);
	}
}
