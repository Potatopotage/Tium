import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CenterLayout from '../layout/CenterLayout';
import FarmSelector from '../components/common/FarmSelector';
import CropCard from '../components/crop/CropCard';
import { useToast } from '../hooks/common/useToast';
import { useCropList } from '../hooks/crops/useCropList';

const Home = () => {
  const navigate = useNavigate();
  const { showWarning } = useToast();

  const [selectedFarmId, _setSelectedFarmId] = useState<number | null>(1);
  const { crops, isLoading, error } = useCropList(selectedFarmId);

  // handleCropClick: '작물 상세' 버튼 클릭 핸들러
  const handleCropClick = (cropId: number) => {
    navigate(`/farms/${selectedFarmId}/crops/${cropId}`);
  };

  // handleAddCropClick: '작물 추가' 버튼 클릭 핸들러
  const handleAddCropClick = () => {
    if (selectedFarmId) {
      navigate(`/farms/${selectedFarmId}/select-crops`);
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

  return (
    <CenterLayout>
      <div className='flex flex-col'>
        <div className='mb-6'>
          <FarmSelector />
        </div>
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
