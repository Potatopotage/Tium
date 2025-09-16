import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import CenterLayout from '../../layout/CenterLayout';
import TaskList from '../../components/task/TaskList';
import DiaryCalendar from '../../components/diary/DiaryCalendar';
import { useCropDetail } from '../../hooks/crops/useCropDetail';
import { getParticleIga } from '../../utils/koreanUtils';

const CropDetail = () => {
  const { farmId, cropId } = useParams();
  const [activeTab, setActiveTab] = useState<'tasks' | 'diary'>('tasks');

  // 작물 상세 정보 상태
  const { cropData, isLoading, error } = useCropDetail(farmId, cropId);

  // 로딩 및 에러 상태에 따른 UI 처리
  if (isLoading)
    return <div className='text-center'>작물 정보를 불러오는 중...</div>;
  if (error || !cropData)
    return (
      <div className='text-center text-red-500'>
        {error || '데이터가 없습니다.'}
      </div>
    );

  return (
    <CenterLayout>
      <div className='w-full p-4'>
        {/* 상단 정보 카드 */}
        <div className='mb-4 rounded-xl bg-white p-6 text-center shadow-md'>
          <img
            src={cropData.imageUrl}
            alt={cropData.name}
            className='mx-auto h-24 w-24 rounded-full border-4 border-gray-100 object-cover'
          />
          <h2 className='mt-4 text-xl font-bold text-gray-800'>
            {cropData.name}
            {getParticleIga(cropData.name)} {cropData.growthDays}일 째 자라는
            중!
          </h2>
          {/* 진행률 바 */}
          <div className='mt-3'>
            <div className='h-2.5 w-full rounded-full bg-gray-200'>
              <div
                className='h-2.5 rounded-full bg-[#8ECC2C]'
                style={{ width: `${cropData.progress}%` }}
              ></div>
            </div>
          </div>
          <div className='mt-5 flex justify-center space-x-3'>
            {/* 수확 버튼 */}
            <button className='flex w-1/2 items-center justify-center rounded-lg bg-gray-200 py-3 font-bold text-gray-700 transition hover:bg-gray-300'>
              수확
            </button>
            {/* 작물 상태 보기 버튼 */}
            <button className='w-1/2 rounded-lg bg-[#8ECC2C] py-3 font-bold text-white transition hover:bg-[#7CBF2A]'>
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
      {activeTab === 'tasks' && cropId && <TaskList cropId={Number(cropId)} />}

      {/* 일지 목록 */}
      {activeTab === 'diary' && <DiaryCalendar />}

      {/* 할 일 추가 버튼 (Floating) */}
      {activeTab === 'tasks' && (
        <button className='fixed bottom-24 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#8ECC2C] text-4xl text-white shadow-lg'>
          +
        </button>
      )}
    </CenterLayout>
  );
};

export default CropDetail;
