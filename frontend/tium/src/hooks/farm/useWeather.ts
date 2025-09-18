import { useState, useEffect } from 'react';
import { latLonToGrid, getCurrentWeatherTime, getWeatherValue } from '../../utils/weatherUtils';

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
      // 서울 좌표로 하드코딩 테스트
      const grid = { nx: 60, ny: 127 }; // 서울시청 좌표
      
      // 하드코딩으로 테스트 (현재 날짜)
      const baseDate = '20250918'; // 오늘 날짜 (2025년 9월 18일)
      const baseTime = '1100'; // 11시 발표 (현재 시간에 맞춤)
      
      // API 키 가져오기
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      if (!apiKey) {
        throw new Error('기상청 API 키가 설정되지 않았습니다.');
      }

      console.log('🔑 API 키 확인:', apiKey);
      console.log('📍 격자 좌표:', grid);
      console.log('⏰ 요청 시간:', { baseDate, baseTime });
      console.log('📋 파라미터 상세:', {
        serviceKey: apiKey,
        numOfRows: '1000',
        pageNo: '1',
        dataType: 'JSON',
        base_date: baseDate,
        base_time: baseTime,
        nx: grid.nx.toString(),
        ny: grid.ny.toString()
      });

      // API URL 구성 (직접 기상청 API 호출)
      const apiUrl = new URL('http://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getVilageFcst');
      apiUrl.searchParams.set('serviceKey', apiKey); // encodeURIComponent 제거
      apiUrl.searchParams.set('numOfRows', '1000'); // 단기예보는 더 많은 데이터
      apiUrl.searchParams.set('pageNo', '1');
      apiUrl.searchParams.set('dataType', 'JSON');
      apiUrl.searchParams.set('base_date', baseDate);
      apiUrl.searchParams.set('base_time', baseTime);
      apiUrl.searchParams.set('nx', grid.nx.toString());
      apiUrl.searchParams.set('ny', grid.ny.toString());

      console.log('🌐 최종 API URL:', apiUrl.toString());
      console.log('🔍 현재 Origin:', window.location.origin);

      // API 호출
      const response = await fetch(apiUrl.toString());
      
      if (!response.ok) {
        throw new Error(`API 호출 실패: ${response.status}`);
      }

      const data: WeatherResponse = await response.json();

      // 응답 검증
      if (data.response.header.resultCode !== '00') {
        throw new Error(`API 오류: ${data.response.header.resultMsg}`);
      }

      const items = data.response.body.items.item;
      
      console.log('🔍 API 응답 데이터:', data);
      console.log('📋 items 배열:', items);
      console.log('📊 items 개수:', items.length);
      
      // 첫 번째 아이템 확인
      if (items && items.length > 0) {
        console.log('📝 첫 번째 아이템:', items[0]);
        console.log('🏷️ 카테고리들:', items.map(item => item.category));
        console.log('⏰ 예보 시간들:', items.map(item => `${item.fcstDate} ${item.fcstTime}`));
      }
      
      // 현재 시간 기준으로 가장 가까운 예보 시간 찾기
      const now = new Date();
      const currentDate = now.toISOString().slice(0, 10).replace(/-/g, '');
      const currentHour = now.getHours();
      
      // 단기예보는 3시간 간격 (12, 15, 18, 21, 00, 03, 06, 09시)
      const forecastTimes = ['12', '15', '18', '21', '00', '03', '06', '09'];
      let targetForecastTime = '12'; // 기본값
      
      // 현재 시간보다 큰 가장 가까운 예보 시간 찾기
      for (let i = 0; i < forecastTimes.length; i++) {
        const forecastHour = parseInt(forecastTimes[i]);
        if (currentHour < forecastHour) {
          targetForecastTime = forecastTimes[i];
          break;
        }
      }
      
      console.log('🎯 선택된 예보 시간:', { currentDate, targetForecastTime, currentHour });
      
      // 실제 사용 가능한 예보 시간 찾기
      const availableTimes = [...new Set(items.map(item => item.fcstTime))].sort();
      console.log('📅 사용 가능한 예보 시간들:', availableTimes);
      
      // 12시 데이터가 있으면 12시, 없으면 첫 번째 시간 사용
      const actualForecastTime = availableTimes.includes('1200') ? '1200' : availableTimes[0];
      console.log('✅ 실제 사용할 예보 시간:', actualForecastTime);
      
      // 날씨 데이터 파싱 (단기예보)
      const weatherInfo: WeatherData = {
        temperature: getWeatherValue(items, 'TMP', currentDate, actualForecastTime) ? 
          parseFloat(getWeatherValue(items, 'TMP', currentDate, actualForecastTime)!) : null,
        precipitation: getWeatherValue(items, 'PCP', currentDate, actualForecastTime) ? 
          parseFloat(getWeatherValue(items, 'PCP', currentDate, actualForecastTime)!) : null,
        humidity: getWeatherValue(items, 'REH', currentDate, actualForecastTime) ? 
          parseFloat(getWeatherValue(items, 'REH', currentDate, actualForecastTime)!) : null,
        windSpeed: getWeatherValue(items, 'WSD', currentDate, actualForecastTime) ? 
          parseFloat(getWeatherValue(items, 'WSD', currentDate, actualForecastTime)!) : null,
        windDirection: getWeatherValue(items, 'VEC', currentDate, actualForecastTime) ? 
          parseFloat(getWeatherValue(items, 'VEC', currentDate, actualForecastTime)!) : null,
        precipitationProbability: getWeatherValue(items, 'POP', currentDate, actualForecastTime) ? 
          parseFloat(getWeatherValue(items, 'POP', currentDate, actualForecastTime)!) : null,
        skyCondition: getWeatherValue(items, 'SKY', currentDate, actualForecastTime),
        baseDate,
        baseTime,
        forecastDate: currentDate,
        forecastTime: actualForecastTime,
      };

      setWeatherData(weatherInfo);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '날씨 정보를 가져오는 중 오류가 발생했습니다.';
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
