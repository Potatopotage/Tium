import React from 'react';
import { useWeather } from '../../hooks/farm/useWeather';

// 날씨 이미지 import
import sunny from '../../assets/weather/맑음.png';
import cloudy from '../../assets/weather/구름많음.png';
import overcast from '../../assets/weather/흐림.png';
import rain from '../../assets/weather/비.png';

interface FarmWeatherProps {
  latitude: number;
  longitude: number;
}

const FarmWeather = ({ latitude, longitude }: FarmWeatherProps) => {
  const { weatherData, isLoading, error, fetchWeather } = useWeather();

  // 컴포넌트 마운트 시 날씨 정보 조회
  React.useEffect(() => {
    fetchWeather(latitude, longitude);
  }, [latitude, longitude]);

  // 날씨 이미지 가져오기
  const getWeatherImage = (sky: string | null, pty: string | null) => {
    // 강수형태가 있으면 비 이미지 사용
    if (pty && pty !== '0') {
      return rain;
    }

    // 강수형태가 없으면 하늘상태에 따라 이미지 선택
    switch (sky) {
      case '1':
        return sunny;
      case '3':
        return cloudy;
      case '4':
        return overcast;
      default:
        return sunny; // 기본값
    }
  };

  return (
    <div className='min-h-60 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 p-4 shadow-sm'>
      {isLoading && (
        <div className='flex h-full min-h-52 items-center justify-center text-center'>
          <div className='flex items-center justify-center space-x-2'>
            <div className='h-4 w-4 animate-spin rounded-full border-2 border-blue-500 border-t-transparent'></div>
            <span className='text-blue-600'>날씨 정보를 불러오는 중...</span>
          </div>
        </div>
      )}

      {!isLoading && error && (
        <div className='flex h-full min-h-52 items-center justify-center text-center'>
          <div className='flex items-center justify-center space-x-2'>
            <span className='text-red-600'>❌</span>
            <span className='text-red-600'>날씨 정보를 불러올 수 없습니다</span>
          </div>
        </div>
      )}

      {!isLoading && !error && !weatherData && (
        <div className='flex h-full min-h-52 items-center justify-center text-center'>
          <span className='text-gray-600'>날씨 정보가 없습니다</span>
        </div>
      )}

      {!isLoading && !error && weatherData && (
        <>
          <div className='mb-3 flex items-center justify-between'>
            <h3 className='text-lg font-semibold text-gray-800'>현재 날씨</h3>
            <div className='text-sm text-gray-600'>
              {weatherData.forecastDate.slice(0, 4)}.
              {weatherData.forecastDate.slice(4, 6)}.
              {weatherData.forecastDate.slice(6, 8)}
            </div>
          </div>

          <div className='mb-4 flex items-center justify-center space-x-4'>
            <div className='flex flex-col items-center'>
              <img
                src={getWeatherImage(
                  weatherData.skyCondition,
                  weatherData.precipitationType
                )}
                alt='날씨'
                className='h-16 w-16 object-contain'
              />
            </div>
            <div className='flex items-baseline text-blue-600'>
              <span className='text-4xl font-bold'>
                {weatherData.temperature ?? '-'}
              </span>
              <span className='ml-1 text-2xl font-semibold'>°C</span>
            </div>
          </div>

          <div className='grid grid-cols-3 gap-3'>
            <div className='rounded-md bg-white p-3 text-center'>
              <div className='flex items-baseline justify-center text-green-600'>
                <span className='text-2xl font-bold'>
                  {weatherData.precipitationProbability ?? '0'}
                </span>
                <span className='ml-0.5 text-lg font-semibold'>%</span>
              </div>
              <div className='mt-0.5 text-xs text-gray-500'>강수확률</div>
            </div>

            <div className='rounded-md bg-white p-3 text-center'>
              <div className='flex items-baseline justify-center text-purple-600'>
                <span className='text-2xl font-bold'>
                  {weatherData.humidity ?? '-'}
                </span>
                {weatherData.humidity && (
                  <span className='ml-0.5 text-lg font-semibold'>%</span>
                )}
              </div>
              <div className='mt-0.5 text-xs text-gray-500'>습도</div>
            </div>

            <div className='rounded-md bg-white p-3 text-center'>
              <div className='flex items-baseline justify-center text-orange-600'>
                <span className='text-2xl font-bold'>
                  {weatherData.windSpeed ?? '-'}
                </span>
                {weatherData.windSpeed && (
                  <span className='ml-1 text-lg font-semibold'>m/s</span>
                )}
              </div>
              <div className='mt-0.5 text-xs text-gray-500'>풍속</div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default FarmWeather;
