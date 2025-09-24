import { useState } from 'react';
import { fetchWeatherForecast } from '../../api/farmService';
import type { WeatherData } from '../../types/farm';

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
      const data = await fetchWeatherForecast(latitude, longitude);
      if (!data.success)
        throw new Error(
          data.message || '날씨 정보를 가져오는 데 실패했습니다.'
        );
      const content = data.content;
      const weatherInfo: WeatherData = {
        temperature: content.temperature,
        precipitation: content.precipitation,
        humidity: content.humidity,
        windSpeed: content.windSpeed,
        windDirection: content.windDirection,
        precipitationProbability: content.precipitationProbability,
        skyCondition: content.skyCondition,
        precipitationType: content.precipitationType,
        baseDate: content.baseDate,
        baseTime: content.baseTime,
        forecastDate: content.forecastDate,
        forecastTime: content.forecastTime,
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
