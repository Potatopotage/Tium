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
  } = useTaskAdvice();

  return (
    <div className='mx-auto w-full max-w-lg space-y-3 rounded-2xl bg-blue-50 p-6 shadow-xl'>
      {/* --- 헤더: 전구 아이콘과 제목 --- */}
      <div className='flex items-center space-x-3'>
        <div className='flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white'>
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
          >
            <path d='M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5' />
            <path d='M9 18h6' />
            <path d='M10 22h4' />
          </svg>
        </div>
        <div>
          <h2 className='text-xl font-bold text-gray-900'>
            이번 주 AI 추천 할 일
          </h2>
          <p className='text-sm text-gray-600'>
            할 일을 추천 받으려면 작물을 선택하세요.
          </p>
        </div>
      </div>

      {/* --- 내용: 작물 선택 전/후에 따라 다른 UI를 보여줌 --- */}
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
            <p className='text-center'>추천 할 일을 불러오는 중...</p>
          ) : error ? (
            <p className='text-center text-red-500'>{error}</p>
          ) : recommendedTasks.length > 0 ? (
            recommendedTasks.map((task) => (
              <TaskCard
                key={task.id}
                title={task.title}
                description={task.description}
                onAddClick={() => onAddClick(task, selectedCrop)}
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
        <div className='space-y-3 pt-2 text-center'>
          <div className='grid grid-cols-3 justify-items-center gap-y-4 pt-4'>
            {isLoading ? (
              <p className='col-span-3'>내 작물 목록을 불러오는 중...</p>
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
