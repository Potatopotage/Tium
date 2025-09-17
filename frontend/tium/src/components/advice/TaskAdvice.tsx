import TaskCard from './TaskCard';
import type { Task } from '../../types/task';

interface TaskAdviceProps {
  tasks: Task[];
  onAddClick: (taskId: number) => void;
  currentCrop: string;
  onPreviousCrop: () => void;
  onNextCrop: () => void;
}

/**
 * AI 추천 할 일 목록을 담는 카드 컴포넌트.
 * 제목과 함께 여러 개의 TaskCard를 렌더링합니다.
 */
const TaskAdvice = ({
  tasks,
  onAddClick,
  currentCrop,
  onPreviousCrop,
  onNextCrop,
}: TaskAdviceProps) => {
  return (
    <div className='mx-auto w-full max-w-lg space-y-4 rounded-2xl bg-blue-50 p-5 shadow-xl'>
      {/* 전구 아이콘과 제목 */}
      <div className='flex items-center justify-center space-x-2'>
        <div className='flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-white'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='lucide lucide-lightbulb'
          >
            <path d='M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5' />
            <path d='M9 18h6' />
            <path d='M10 22h4' />
            <path d='M14 22a2 2 0 0 1-2 2v-2a2 2 0 0 1-2-2' />
          </svg>
        </div>
        <h2 className='text-xl font-bold text-gray-900'>
          이번 주 AI 추천 할 일
        </h2>
      </div>

      {/* 날짜와 화살표 */}
      <div className='flex items-center justify-between text-base font-semibold text-gray-700'>
        <button
          onClick={onPreviousCrop}
          className='flex h-8 w-8 items-center justify-center rounded-full bg-white text-blue-500 shadow'
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='lucide lucide-chevron-left h-5 w-5 shrink-0 text-gray-800'
          >
            <path d='m15 18-6-6 6-6' />
          </svg>
        </button>
        <span className='text-gray-800'>{currentCrop}</span>{' '}
        <button
          onClick={onNextCrop}
          className='flex h-8 w-8 items-center justify-center rounded-full bg-white text-blue-500 shadow'
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='lucide lucide-chevron-right h-5 w-5 shrink-0 text-gray-800'
          >
            <path d='m9 18 6-6-6-6' />
          </svg>
        </button>
      </div>

      <div className='space-y-3'>
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            title={task.title}
            description={task.description}
            onAddClick={() => onAddClick(task.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskAdvice;
