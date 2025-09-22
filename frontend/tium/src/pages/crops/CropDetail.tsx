import { useState } from 'react';
import { useParams } from 'react-router-dom';
import CenterLayout from '../../layout/CenterLayout';
import TaskList from '../../components/task/TaskList';
import DiaryCalendar from '../../components/diary/DiaryCalendar';
import CropHarvestModal from '../../components/crop/CropHarvestModal';
import { useCropDetail } from '../../hooks/crops/useCropDetail';
import { useCropHarvest } from '../../hooks/crops/useCropHarvest';
import { getParticleIga } from '../../utils/koreanUtils';
import { calculateCropMetrics } from '../../utils/dateUtils';
import { formatCropName } from '../../utils/cropUtils';

const CropDetail = () => {
  const [activeTab, setActiveTab] = useState<'tasks' | 'diary'>('tasks');
  const [isHarvestModalOpen, setIsHarvestModalOpen] = useState(false);
  const { farmId, cropId } = useParams();
  const { cropData, isLoading, error } = useCropDetail(farmId, cropId);
  const { harvestCrop } = useCropHarvest();

  const imageUrl = `https://i.ibb.co/L5g11Sg/potato-icon.png`;

  // 작물 상태 진단 버튼 클릭 핸들러
  const handleDiagnosisClick = () => {
    if (farmId && cropId) {
      window.location.href = `/farms/${farmId}/crops/${cropId}/diagnosis`;
    }
  };

  // 수확 버튼 클릭 핸들러
  const handleHarvestClick = () => {
    setIsHarvestModalOpen(true);
  };

  // 수확 모달 닫기 핸들러
  const handleCloseHarvestModal = () => {
    setIsHarvestModalOpen(false);
  };

  // 수확 확인 핸들러
  const handleConfirmHarvest = async () => {
    if (!farmId || !cropId) return;
    
    await harvestCrop(Number(farmId), Number(cropId));
  };

  // 로딩 및 에러 상태에 따른 UI 처리
  if (isLoading)
    return <div className='text-center'>작물 정보를 불러오는 중...</div>;
  if (error || !cropData)
    return (
      <div className='text-center text-red-500'>
        {error || '데이터가 없습니다.'}
      </div>
    );

  // 훅에서 가져온 데이터를 바탕으로 UI에 필요한 값 계산
  const { growthDays, progress } = calculateCropMetrics(
    cropData.plantingDate,
    cropData.harvestDate
  );

  return (
    <CenterLayout>
      <div className='w-full p-4'>
        {/* 상단 정보 카드 */}
        <div className='mb-4 rounded-xl bg-white p-6 text-center shadow-md'>
          <img
            src={imageUrl}
            alt={formatCropName(cropData.cropName)}
            className='mx-auto h-24 w-24 rounded-full border-4 border-gray-100 object-cover'
          />
          <h2 className='mt-4 text-xl font-bold text-gray-800'>
            {cropData.cropAlias}
            {getParticleIga(formatCropName(cropData.cropAlias))} {growthDays}일
            째 자라는 중!
          </h2>
          <p className='mt-1 text-sm text-gray-500'>
            {formatCropName(cropData.cropName)}
          </p>
          {/* 진행률 바 */}
          <div className='mt-3'>
            <div className='h-2.5 w-full rounded-full bg-gray-200'>
              <div
                className='h-2.5 rounded-full bg-gradient-to-r from-[#9FE64A] via-[#8ECC2C] to-[#64CF3A]'
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
          <div className='mt-5 flex justify-center space-x-3'>
            {/* 수확 버튼 */}
            <button 
              onClick={handleHarvestClick}
              className='flex w-1/2 items-center justify-center rounded-lg bg-gray-200 py-3 font-bold text-gray-700 transition hover:bg-gray-300'
            >
              수확
            </button>
            {/* 작물 상태 보기 버튼 */}
            <button
              onClick={handleDiagnosisClick}
              className='w-1/2 rounded-lg bg-[#8ECC2C] py-3 font-bold text-white transition hover:bg-[#7CBF2A]'
            >
              작물 상태 보기
            </button>
          </div>
        </div>
      </div>
      {/* 탭 네비게이션 */}
      <div className='mb-4 flex rounded-lg bg-gray-200 p-1'>
        <button
          onClick={() => setActiveTab('tasks')}
          className={`w-1/2 rounded-md py-2 font-semibold transition ${
            activeTab === 'tasks'
              ? 'bg-white text-gray-800 shadow'
              : 'bg-transparent text-gray-500'
          }`}
        >
          My 할 일
        </button>
        <button
          onClick={() => setActiveTab('diary')}
          className={`w-1/2 rounded-md py-2 font-semibold transition ${
            activeTab === 'diary'
              ? 'bg-white text-gray-800 shadow'
              : 'bg-transparent text-gray-500'
          }`}
        >
          일지
        </button>
      </div>
      {/* 할 일 목록 */}
      {activeTab === 'tasks' && cropId && (
        <TaskList
          cropId={Number(cropId)}
          plantingDate={cropData.plantingDate}
        />
      )}
      {/* 일지 목록 */}
      {activeTab === 'diary' && cropId && (
        <div className='mb-4'>
          <DiaryCalendar cropId={Number(cropId)} />
        </div>
      )}

      {/* 수확 모달 */}
      <CropHarvestModal
        isOpen={isHarvestModalOpen}
        onClose={handleCloseHarvestModal}
        onConfirm={handleConfirmHarvest}
      />
    </CenterLayout>
  );
};

export default CropDetail;
