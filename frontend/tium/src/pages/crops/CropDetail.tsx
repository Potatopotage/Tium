import { useEffect, useMemo, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import CenterLayout from '../../layout/CenterLayout';
import TaskList from '../../components/task/TaskList';
import DiaryCalendar from '../../components/diary/DiaryCalendar';
import CropHarvestModal from '../../components/crop/CropHarvestModal';
import { useCropDetail } from '../../hooks/crops/useCropDetail';
import { useCropHarvest } from '../../hooks/crops/useCropHarvest';
import { getParticleIga } from '../../utils/koreanUtils';
import { calculateCropMetrics } from '../../utils/dateUtils';
import { formatCropName } from '../../utils/cropUtils';
import garlicImage from '../../assets/crops/garlic.jpg';
import { useCropRefStore } from '../../store/useCropRefStore';

// 진단 가능한 작물 목록
const DIAGNOSIS_SUPPORTED_CROPS = [
  '고추',
  '오이',
  '토마토',
  '파프리카',
  '딸기',
  '포도',
];

const CropDetail = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'tasks' | 'diary'>(
    location.state?.targetTab || 'tasks'
  );
  const [isHarvestModalOpen, setIsHarvestModalOpen] = useState(false);
  const { farmId, cropId } = useParams();
  const { cropData, isLoading, error } = useCropDetail(farmId, cropId);
  const { harvestCrop } = useCropHarvest();
  const {
    cropRefs,
    isLoaded: isRefLoaded,
    isLoading: isRefLoading,
    loadCropRefs,
  } = useCropRefStore();

  useEffect(() => {
    if (!isRefLoaded && !isRefLoading) {
      void loadCropRefs();
    }
  }, [isRefLoaded, isRefLoading, loadCropRefs]);

  const refIdToImageUrl = useMemo(() => {
    const map = new Map<number, string>();
    for (const ref of cropRefs) {
      if (
        ref &&
        typeof ref.id === 'number' &&
        typeof (ref as any).imageUrl === 'string'
      ) {
        map.set(ref.id, (ref as any).imageUrl as string);
      }
    }
    return map;
  }, [cropRefs]);

  const imageUrl = cropData
    ? refIdToImageUrl.get(cropData.cropRefId) || garlicImage
    : garlicImage;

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

  const isDiagnosisSupported = DIAGNOSIS_SUPPORTED_CROPS.includes(
    cropData.cropName
  );

  // 훅에서 가져온 데이터를 바탕으로 UI에 필요한 값 계산
  const { growthDays, progress } = calculateCropMetrics(
    cropData.plantingDate,
    cropData.harvestDate
  );

  const isHarvested = cropData.cropStatus === 'HARVESTED';

  return (
    <CenterLayout>
      <div className='w-full p-4'>
        {/* 상단 정보 카드 */}
        <div className='relative p-4 text-center'>
          {/* 상단 우측 수확 텍스트 */}
          {!isHarvested && (
            <button
              type='button'
              onClick={handleHarvestClick}
              className='absolute right-4 top-4 bg-transparent p-0 text-base font-bold text-gray-300 underline underline-offset-4 focus:outline-none'
            >
              수확
            </button>
          )}
          <img
            src={imageUrl}
            alt={formatCropName(cropData.cropName)}
            className='mx-auto h-24 w-24 rounded-full object-cover'
          />
          <h2 className='mt-4 text-xl font-bold text-gray-800'>
            {cropData.cropAlias}
            {getParticleIga(formatCropName(cropData.cropAlias))} {growthDays}일
            째 자라는 중!
          </h2>
          <p className='mt-1 text-sm text-gray-500'>
            {formatCropName(cropData.cropName)}
          </p>
          {/* 진행률 바 (수확된 경우 숨김) */}
          {!isHarvested && (
            <div className='mt-3'>
              <div className='h-2.5 w-full rounded-full bg-gray-200'>
                <div
                  className='h-2.5 rounded-full bg-gradient-to-r from-[#9FE64A] via-[#8ECC2C] to-[#64CF3A]'
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}
          <div className='mt-5 flex justify-center'>
            {/* 작물 상태 보기 버튼 */}
            {isDiagnosisSupported && !isHarvested && (
              <button
                onClick={handleDiagnosisClick}
                className='inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#8ECC2C] py-3 font-bold text-white transition hover:bg-[#7CBF2A]'
              >
                {/* Camera icon */}
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='24'
                  height='24'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className='h-5 w-5 shrink-0'
                  aria-hidden='true'
                  focusable='false'
                >
                  <path d='M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z' />
                  <circle cx='12' cy='13' r='3' />
                </svg>
                <span className='pt-1.5'>작물 상태 보기</span>
              </button>
            )}
          </div>
        </div>
      </div>
      {/* 탭 네비게이션 */}
      <div className='sticky top-0 z-10 mb-4 bg-white'>
        <div className='relative flex border-b border-gray-200 bg-white'>
          <button
            role='tab'
            aria-selected={activeTab === 'tasks'}
            onClick={() => setActiveTab('tasks')}
            className={`text-md w-1/2 bg-white py-3 text-center font-semibold transition-colors ${
              activeTab === 'tasks'
                ? 'text-gray-900'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            My 할 일
          </button>
          <button
            role='tab'
            aria-selected={activeTab === 'diary'}
            onClick={() => setActiveTab('diary')}
            className={`text-md w-1/2 bg-white py-3 text-center font-semibold transition-colors ${
              activeTab === 'diary'
                ? 'text-gray-900'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            일지
          </button>
          <span
            className='absolute bottom-0 left-0 h-0.5 w-1/2 bg-[#8ECC2C] transition-transform duration-300'
            style={{
              transform:
                activeTab === 'tasks' ? 'translateX(0%)' : 'translateX(100%)',
            }}
          />
        </div>
      </div>
      {/* 할 일 목록 */}
      {activeTab === 'tasks' && cropId && (
        <TaskList
          cropId={Number(cropId)}
          plantingDate={cropData.plantingDate}
          readOnly={isHarvested}
        />
      )}
      {/* 일지 목록 */}
      {activeTab === 'diary' && cropId && (
        <div className='mb-4'>
          <DiaryCalendar cropId={Number(cropId)} readOnly={isHarvested} />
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
