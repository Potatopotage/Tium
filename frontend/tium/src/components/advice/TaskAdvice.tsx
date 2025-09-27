import TaskCard from './TaskCard';
import { useTaskAdvice } from '../../hooks/advice/useTaskAdvice';
import type { AITask } from '../../types/task';
import type { CropDetailData } from '../../types/crops';
import SelectableCropCard from './SelectableCropCard';

interface TaskAdviceProps {
  onAddClick: (taskId: AITask, crop: CropDetailData) => void;
}

/**
 * AI 추천 할 일 목록을 담는 카드 컴포넌트.
 * 제목과 함께 여러 개의 TaskCard를 렌더링합니다.
 */
const TaskAdvice = ({ onAddClick }: TaskAdviceProps) => {
  const {
    myCrops,
    selectedCrop,
    recommendedTasks,
    isLoading,
    error,
    handleSelectCrop,
    handleBackToSelection,
    markRecommendedAsAdded,
  } = useTaskAdvice();

  return (
    <div className='mx-auto w-full max-w-lg items-center space-y-3 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 px-4 py-6 shadow-sm'>
      {/* --- 제목 --- */}
      <div className='flex w-full flex-col items-center space-y-2'>
        <div className='text-center'>
          <h2 className='text-xl font-bold text-gray-900'>
            이번 주 AI 추천 할 일
          </h2>
          <p className='text-sm text-gray-600'>
            할 일을 추천 받으려면 작물을 선택하세요.
          </p>
        </div>
      </div>

      {/* --- 내용 --- */}
      {selectedCrop ? (
        // 작물 선택 후: 추천 결과 화면
        <div className='space-y-3'>
          <div className='flex items-center justify-between border-b pb-2'>
            <button
              onClick={handleBackToSelection}
              className='flex h-8 w-8 items-center justify-center rounded-full bg-white text-blue-500 shadow'
            >
              <svg
                className='shrink-0'
                xmlns='http://www.w3.org/2000/svg'
                width='20'
                height='20'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2.5'
                strokeLinecap='round'
                strokeLinejoin='round'
              >
                <path d='m15 18-6-6 6-6' />
              </svg>
            </button>
            <h2 className='text-xl font-bold text-gray-900'>
              {selectedCrop.cropAlias}
            </h2>
            <div className='w-8'></div>
          </div>
          {isLoading ? (
            <div className='flex w-full items-center justify-center py-8 min-h-40'>
              <div className='flex flex-col items-center justify-center gap-3'>
                <div className='h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-500' aria-label='로딩 중' />
                <p className='text-gray-700'>추천 할 일을 불러오는 중...</p>
              </div>
            </div>
          ) : error ? (
            <p className='text-center text-red-500'>{error}</p>
          ) : recommendedTasks.length > 0 ? (
            recommendedTasks.map((task) => (
              <TaskCard
                key={task.id}
                title={task.title}
                description={task.description}
                added={task.added}
                onAddClick={() => {
                  onAddClick(task, selectedCrop);
                  // 낙관적 업데이트: 즉시 버튼 숨김
                  markRecommendedAsAdded(task.title);
                }}
              />
            ))
          ) : (
            <p className='py-4 text-center text-gray-500'>
              추천 할 일이 없습니다.
            </p>
          )}
        </div>
      ) : (
        // 작물 선택 전: 작물 선택 화면
        <div className='space-y-3 text-center'>
          <div className='flex flex-col space-y-4 pt-2'>
            {isLoading ? (
              <div className='col-span-3 flex w-full items-center justify-center py-8 min-h-40'>
                <div className='flex flex-col items-center justify-center gap-3'>
                  <div className='h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-500' aria-label='로딩 중' />
                  <p className='text-gray-700'>내 작물 목록을 불러오는 중...</p>
                </div>
              </div>
            ) : myCrops.length > 0 ? (
              myCrops.map((crop) => (
                <SelectableCropCard
                  key={crop.id}
                  crop={crop}
                  onClick={handleSelectCrop}
                />
              ))
            ) : (
              <p className='col-span-3 py-4 text-gray-500'>
                추천을 받을 작물이 없습니다.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskAdvice;
