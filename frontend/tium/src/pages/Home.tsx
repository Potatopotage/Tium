import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import CenterLayout from '../layout/CenterLayout';
import CropCard from '../components/crop/CropCard';
import InitialFarm from '../components/farm/InitialFarm';
import FarmHome from '../components/farm/FarmHome';
import { useFarm } from '../hooks/farm/useFarm';
import { useToast } from '../hooks/common/useToast';
import { useCropList } from '../hooks/crops/useCropList';

const Home = () => {
  const { showWarning } = useToast();

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isFarm, isLoading, effectiveFarmId, getFarmStatus } = useFarm();
  // 추후에 농장 셀렉트바에서 선택한 farmId로 set 해야됨 (미사용 상태 제거)

  const selectedFarmIdParam = searchParams.get('farmId');
  const selectedFarmId = selectedFarmIdParam
    ? Number(selectedFarmIdParam)
    : null;
  // 컴포넌트 마운트 및 쿼리 변경 시 농장 상태 확정
  const { crops, error } = useCropList(selectedFarmId);
  useEffect(() => {
    void getFarmStatus({ urlFarmId: selectedFarmId });
  }, [selectedFarmId]);

  // handleCropClick: '작물 상세' 버튼 클릭 핸들러
  const handleCropClick = (cropId: number) => {
    navigate(`/farms/${effectiveFarmId}/crops/${cropId}`);
  };

  // handleAddCropClick: '작물 추가' 버튼 클릭 핸들러
  const handleAddCropClick = () => {
    if (effectiveFarmId != null) {
      navigate(`/farms/${effectiveFarmId}/select-crops`);
    } else {
      showWarning('먼저 농장을 선택해주세요.');
    }
  };

  const renderCropList = () => {
    if (isLoading) return <div>작물 목록을 불러오는 중...</div>;
    if (error) return <div className='text-red-500'>{error}</div>;
    if (crops.length === 0)
      return <div>심은 작물이 없습니다. 작물을 추가해보세요!</div>;

    return (
      <div className='space-y-4'>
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
    );
  };

  // 로딩 중일 때
  if (isLoading) {
    return (
      <CenterLayout>
        <div className='flex items-center justify-center'>
          <div className='text-lg text-gray-600'>로딩 중...</div>
        </div>
      </CenterLayout>
    );
  }

  // 농장이 없을 때 InitialFarm 컴포넌트 렌더링
  if (!isFarm && !effectiveFarmId) {
    return (
      <CenterLayout>
        <InitialFarm />
      </CenterLayout>
    );
  }

  // 농장이 있을 때 기존 Home 화면 렌더링
  return (
    <CenterLayout>
      <div className='flex flex-col'>
        <FarmHome farmId={effectiveFarmId} />
        {/* 심은 작물 헤더 */}
        <div className='mb-4 flex items-center justify-between'>
          <p className='text-xl font-bold text-gray-800'>심은 작물</p>
          <button onClick={handleAddCropClick} className='...'>
            +
          </button>
        </div>

        {/* 작물 목록 컨테이너 */}
        {renderCropList()}
      </div>
    </CenterLayout>
  );
};

export default Home;
