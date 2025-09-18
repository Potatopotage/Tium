import { useEffect, useState } from 'react';
import { useFarm } from '../../hooks/farm/useFarm';
import { useWeather } from '../../hooks/farm/useWeather';
import type { GetFarmItem } from '../../types/farm';
import FarmSelector from './FarmSelector';

interface FarmHomeProps {
  readonly farmId?: number | null;
}

const FarmHome = ({ farmId }: FarmHomeProps) => {
  const { getFarm } = useFarm();
  const { weatherData, isLoading, error, fetchWeather } = useWeather();
  const [farmDetail, setFarmDetail] = useState<GetFarmItem | null>(null);

  // 농장 상세 조회 API 호출
  useEffect(() => {
    const fetchFarmDetail = async () => {
      if (farmId != null) {
        const farm = await getFarm(farmId);
        setFarmDetail(farm);
      }
    };

    fetchFarmDetail();
  }, []);

  // 날씨 정보 조회 (마운트 시 한 번만)
  useEffect(() => {
    if (farmDetail) {
      console.log('🌾 농장 좌표:', { lat: farmDetail.latitude, lon: farmDetail.longitude });
      fetchWeather(farmDetail.latitude, farmDetail.longitude);
    }
  }, [farmDetail]); // fetchWeather 의존성 제거

  // 날씨 데이터 콘솔 출력
  useEffect(() => {
    if (weatherData) {
      console.log('🌤️ 날씨 데이터:', weatherData);
      console.log('📊 상세 정보:', {
        기온: weatherData.temperature + '°C',
        강수확률: weatherData.precipitationProbability + '%',
        습도: weatherData.humidity + '%',
        풍속: weatherData.windSpeed + 'm/s',
        하늘상태: weatherData.skyCondition
      });
    }
    if (error) {
      console.error('❌ 날씨 API 오류:', error);
    }
    if (isLoading) {
      console.log('⏳ 날씨 데이터 로딩 중...');
    }
  }, [weatherData, error, isLoading]);

  return (
    <div className='flex flex-col'>
      <div className='mb-6'>
        <FarmSelector farmNickname={farmDetail?.nickname} />
      </div>
      {farmId != null && (
        <div className='mb-4 rounded-md bg-green-50 p-3 text-center text-sm text-green-700'>
          선택된 농장 ID: {String(farmId)}
        </div>
      )}
    </div>
  );
};

export default FarmHome;
