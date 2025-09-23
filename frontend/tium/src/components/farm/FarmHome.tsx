import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFarmStore } from '../../store/useFarmStore';
import { useCropList } from '../../hooks/crops/useCropList';
import { useToast } from '../../hooks/common/useToast';
import { useFarmDetail } from '../../hooks/farm/useFarmDetail';
import FarmSelector from './FarmSelector';
import FarmWeather from './FarmWeather';
import CropCard from '../crop/CropCard';

interface FarmHomeProps {
  farmId: number | null;
}

const FarmHome = ({ farmId }: FarmHomeProps) => {
  const { showWarning } = useToast();
  const { setSelectedFarmId } = useFarmStore();
  const { farmDetail, isLoading: _isFarmDetailLoading } = useFarmDetail(farmId);
  const navigate = useNavigate();

  const {
    crops,
    isLoading: isCropsLoading,
    error: cropsError,
  } = useCropList(farmId);

  useEffect(() => {
    setSelectedFarmId(farmId);
  }, [farmId, setSelectedFarmId]);

  // 작물 카드 클릭 시 이동 함수
  const handleCropClick = (cropId: number) => {
    if (farmId != null) {
      navigate(`/farms/${farmId}/crops/${cropId}`);
    }
  };

  // 작물 추가 버튼 핸들러
  const handleAddCropClick = () => {
    if (farmId != null) {
      navigate(`/farms/${farmId}/select-crops`);
    } else {
      showWarning('먼저 농장을 선택해주세요.');
    }
  };

  return (
    <div className='flex flex-col'>
      {/* 농장 정보 */}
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

      {/* 작물 목록 */}
      <div>
        <div className='mb-4 flex items-center justify-between'>
          <p className='flex-1 pl-2 text-xl font-bold text-gray-800'>
            심은 작물
          </p>
          <button
            onClick={handleAddCropClick}
            className='flex h-10 w-10 items-center justify-center rounded-xl bg-white text-green-500 transition-colors duration-200 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              className='h-8 w-8 shrink-0'
            >
              <path d='M12 5v14' />
              <path d='M5 12h14' />
            </svg>
          </button>
        </div>

        {/* 심은 작물 제목 아래에 구분선 추가 */}
        {/* <div className='-mt-2 mb-4 h-0.5 bg-gray-200'></div> */}

        {isCropsLoading && <p>작물을 불러오는 중...</p>}
        {cropsError && <p className='text-red-500'>{cropsError}</p>}
        {crops.length === 0 && <p>심은 작물이 없습니다. 추가해보세요!</p>}

        <div className='w-full space-y-4'>
          {crops.map((crop) => (
            <CropCard
              key={crop.id}
              name={crop.name}
              imageSrc={crop.imageSrc}
              plantedDate={crop.plantedDate}
              progress={crop.progress}
              onClick={() => handleCropClick(crop.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FarmHome;
