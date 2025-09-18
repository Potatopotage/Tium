import { useEffect, useState } from 'react';
import { useFarm } from '../../hooks/farm/useFarm';
import type { GetFarmItem } from '../../types/farm';
import FarmSelector from './FarmSelector';
import FarmWeather from './FarmWeather';

interface FarmHomeProps {
  readonly farmId?: number | null;
}

const FarmHome = ({ farmId }: FarmHomeProps) => {
  const { getFarm } = useFarm();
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

  return (
    <div className='flex flex-col'>
      <div className='mb-6'>
        <FarmSelector farmNickname={farmDetail?.nickname} />
      </div>

      {/* 날씨 정보 컴포넌트 */}
      {farmDetail && (
        <div className='mb-6'>
          <FarmWeather
            latitude={farmDetail.latitude}
            longitude={farmDetail.longitude}
          />
        </div>
      )}
    </div>
  );
};

export default FarmHome;
