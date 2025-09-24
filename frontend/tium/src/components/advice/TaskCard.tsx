interface TaskCardProps {
  title: string;
  description: string;
  added?: boolean;
  onAddClick: () => void;
}

/**
 * AI 추천 할 일 목록의 개별 카드 컴포넌트.
 * 중요도 태그, 제목, 설명, 그리고 추가 버튼을 포함합니다.
 */
const TaskCard = ({ title, description, added, onAddClick }: TaskCardProps) => {
  return (
    <div className='flex w-full items-start rounded-xl border border-gray-100 bg-white p-5 shadow-sm'>
      <div className='flex-grow'>
        <div className='flex items-center space-x-2'>
          <h3 className='text-lg font-bold text-gray-900'>{title}</h3>
        </div>
        <div>
          <p className='mt-1 text-sm text-gray-500'>{description}</p>
        </div>
      </div>
      {!added && (
        <button
          onClick={onAddClick}
          className='ml-4 flex h-10 w-10 transform items-center justify-center self-center rounded-full bg-blue-500 text-white shadow-lg transition-all duration-200 ease-in-out hover:scale-110 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:scale-105 active:bg-blue-700 active:shadow-inner'
          aria-label='할 일 추가'
        >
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
            className='h-5 w-5 shrink-0 text-gray-100'
          >
            <path d='M12 5v14' />
            <path d='M5 12h14' />
          </svg>
        </button>
      )}
    </div>
  );
};

export default TaskCard;
