import { useState } from 'react';
import axios from 'axios';
import { latLonToGrid, getWeatherValue } from '../../utils/weatherUtils';

// 기상청 단기예보 API 응답 타입
interface WeatherItem {
  baseDate: string;
  baseTime: string;
  category: string;
  fcstDate: string;
  fcstTime: string;
  fcstValue: string;
  nx: number;
  ny: number;
}

interface WeatherResponse {
  response: {
    header: {
      resultCode: string;
      resultMsg: string;
    };
    body: {
      dataType: string;
      items: {
        item: WeatherItem[];
      };
      numOfRows: number;
      pageNo: number;
      totalCount: number;
    };
  };
}

// 단기예보 데이터 타입
export interface WeatherData {
  temperature: number | null; // 기온 (TMP)
  precipitation: number | null; // 강수량 (PCP)
  humidity: number | null; // 습도 (REH)
  windSpeed: number | null; // 풍속 (WSD)
  windDirection: number | null; // 풍향 (VEC)
  precipitationProbability: number | null; // 강수확률 (POP)
  skyCondition: string | null; // 하늘상태 (SKY)
  precipitationType: string | null; // 강수형태 (PTY)
  baseDate: string;
  baseTime: string;
  forecastDate: string; // 예보일자
  forecastTime: string; // 예보시각
}

// 훅 반환 타입
interface UseWeatherReturn {
  weatherData: WeatherData | null;
  isLoading: boolean;
  error: string | null;
  fetchWeather: (latitude: number, longitude: number) => Promise<void>;
}

export const useWeather = (): UseWeatherReturn => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async (latitude: number, longitude: number) => {
    setIsLoading(true);
    setError(null);

    try {
      // 위도와 경도를 격자 좌표로 변환
      const grid = latLonToGrid(latitude, longitude);

      // API 키 가져오기
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      if (!apiKey) {
        throw new Error('기상청 API 키가 설정되지 않았습니다.');
      }

      // 현재 시간 기준으로 조회 가능한 가장 가까운 발표시간 찾기
      const now = new Date();
      const currentDate = now.toISOString().slice(0, 10).replace(/-/g, '');

      // 단기예보 발표시간
      const forecastTimes = [2, 5, 8, 11, 14, 17, 20, 23];

      // 현재 시간에서 10분을 뺀 시간 계산 (API 제공 시간 고려)
      const availableTime = new Date(now.getTime() - 10 * 60 * 1000); // 10분 전
      const availableHour = availableTime.getHours();

      // 현재 시간 이전에서 조회 가능한 가장 가까운 발표시간 찾기
      let targetHour = 23; // 기본값 (전날 23시)
      let targetDate = new Date(now);

      // 현재 시간 이전의 발표시간 중 가장 최근 것 찾기
      for (let i = forecastTimes.length - 1; i >= 0; i--) {
        if (availableHour >= forecastTimes[i]) {
          targetHour = forecastTimes[i];
          targetDate = now;
          break;
        }
      }

      // 현재 시간이 02:10 이전이면 전날 23:00 발표 사용
      if (availableHour < 2) {
        targetHour = 23;
        targetDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      }

      // 최종 요청 형태
      const baseDate = targetDate.toISOString().slice(0, 10).replace(/-/g, '');
      const baseTime = targetHour.toString().padStart(2, '0') + '00';

      const apiUrl = new URL(
        'http://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getVilageFcst'
      );
      apiUrl.searchParams.set('serviceKey', apiKey);
      apiUrl.searchParams.set('numOfRows', '1000');
      apiUrl.searchParams.set('pageNo', '1');
      apiUrl.searchParams.set('dataType', 'JSON');
      apiUrl.searchParams.set('base_date', baseDate);
      apiUrl.searchParams.set('base_time', baseTime);
      apiUrl.searchParams.set('nx', grid.nx.toString());
      apiUrl.searchParams.set('ny', grid.ny.toString());

      // API 호출
      const response = await axios.get<WeatherResponse>(apiUrl.toString());
      const data = response.data;

      // 응답이 문자열인지 확인 (XML 에러 응답)
      if (typeof data === 'string') {
        // XML에서 에러 메시지 추출
        const xmlString = data as string;
        const errMsgMatch = xmlString.match(/<errMsg>(.*?)<\/errMsg>/);
        const returnAuthMsgMatch = xmlString.match(/<returnAuthMsg>(.*?)<\/returnAuthMsg>/);
        const returnReasonCodeMatch = xmlString.match(/<returnReasonCode>(.*?)<\/returnReasonCode>/);
        
        const errMsg = errMsgMatch ? errMsgMatch[1] : 'UNKNOWN ERROR';
        const returnAuthMsg = returnAuthMsgMatch ? returnAuthMsgMatch[1] : '';
        const returnReasonCode = returnReasonCodeMatch ? returnReasonCodeMatch[1] : '';
        
        console.error('❌ 기상청 API 에러:', {
          에러메시지: errMsg,
          상세메시지: returnAuthMsg,
          에러코드: returnReasonCode
        });
        
        throw new Error(`기상청 API 에러: ${returnAuthMsg || errMsg}`);
      }

      // 응답 검증
      if (!data.response || data.response.header.resultCode !== '00') {
        throw new Error(`API 오류: ${data.response?.header?.resultMsg || '알 수 없는 오류'}`);
      }

      const items = data.response.body.items.item;

      // 발표된 예보 중 가장 가까운 예보를 사용
      const firstItem = items[0];
      const actualForecastDate = firstItem.fcstDate;
      const actualForecastTime = firstItem.fcstTime;

      // 날씨 데이터 파싱
      const weatherInfo: WeatherData = {
        temperature: getWeatherValue(
          items,
          'TMP',
          actualForecastDate,
          actualForecastTime
        )
          ? parseFloat(
              getWeatherValue(items, 'TMP', currentDate, actualForecastTime)!
            )
          : null,
        precipitation: getWeatherValue(
          items,
          'PCP',
          currentDate,
          actualForecastTime
        )
          ? parseFloat(
              getWeatherValue(items, 'PCP', currentDate, actualForecastTime)!
            )
          : null,
        humidity: getWeatherValue(items, 'REH', currentDate, actualForecastTime)
          ? parseFloat(
              getWeatherValue(items, 'REH', currentDate, actualForecastTime)!
            )
          : null,
        windSpeed: getWeatherValue(
          items,
          'WSD',
          currentDate,
          actualForecastTime
        )
          ? parseFloat(
              getWeatherValue(items, 'WSD', currentDate, actualForecastTime)!
            )
          : null,
        windDirection: getWeatherValue(
          items,
          'VEC',
          currentDate,
          actualForecastTime
        )
          ? parseFloat(
              getWeatherValue(items, 'VEC', currentDate, actualForecastTime)!
            )
          : null,
        precipitationProbability: getWeatherValue(
          items,
          'POP',
          currentDate,
          actualForecastTime
        )
          ? parseFloat(
              getWeatherValue(items, 'POP', currentDate, actualForecastTime)!
            )
          : null,
        skyCondition: getWeatherValue(
          items,
          'SKY',
          currentDate,
          actualForecastTime
        ),
        precipitationType: getWeatherValue(
          items,
          'PTY',
          currentDate,
          actualForecastTime
        ),
        baseDate,
        baseTime,
        forecastDate: currentDate,
        forecastTime: actualForecastTime,
      };

      setWeatherData(weatherInfo);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : '날씨 정보를 가져오는 중 오류가 발생했습니다.';
      setError(errorMessage);
      console.error('날씨 API 호출 오류:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    weatherData,
    isLoading,
    error,
    fetchWeather,
  };
};
