import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CenterLayout from '../layout/CenterLayout';
import FarmSelector from '../components/common/FarmSelector';
import CropCard from '../components/crop/CropCard';

// 임시 작물 데이터 (나중에 API로 대체될 부분)
const dummyPlantedCrops = [
  {
    id: 1,
    name: '감자',
    imageSrc: 'https://i.ibb.co/L5g11Sg/potato-icon.png',
    plantedDate: '2024-03-15',
    progress: 65, // 재배 진행률
  },
  {
    id: 2,
    name: '토마토',
    imageSrc: 'https://i.ibb.co/MfZxYxY/tomato-icon.png',
    plantedDate: '2024-04-01',
    progress: 40,
  },
];

const Home = () => {
  const navigate = useNavigate();
  // 추후에 농장 셀렉트바에서 선택한 farmId로 set 해야됨
  const [selectedFarmId, setSelectedFarmId] = useState<number | null>(1);

  // handleCropClick: '작물 상세' 버튼 클릭 핸들러
  const handleCropClick = (cropId: number) => {
    navigate(`/farms/${selectedFarmId}/crops/${cropId}`);
  };

  // handleAddCropClick: '작물 추가' 버튼 클릭 핸들러
  const handleAddCropClick = () => {
    if (selectedFarmId) {
      navigate(`/farms/${selectedFarmId}/select-crops`);
    } else {
      alert('먼저 농장을 선택해주세요.');
    }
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
          <button
            onClick={handleAddCropClick}
            className='flex h-8 w-8 items-center justify-center rounded-full bg-[#8ECC2C] text-2xl font-bold text-white shadow-md transition-colors hover:bg-[#7CBF2A]'
          >
            +
          </button>
        </div>

        {/* 작물 목록 컨테이너 */}
        <div className='space-y-4'>
          {dummyPlantedCrops.map((crop) => (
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
    </CenterLayout>
  );
};

export default Home;
