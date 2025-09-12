interface SurveyOptionButtonProps {
  text: string;
  onClick: () => void;
  isSelected?: boolean;
}

const SurveyOptionButton = ({
  text,
  onClick,
  isSelected,
}: SurveyOptionButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-xl border border-gray-200 px-5 py-4 transition-all duration-200 ${isSelected ? 'bg-gray-100' : 'bg-white hover:bg-gray-50'}`}
    >
      {/* 체크 아이콘 */}
      <div
        className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 ${isSelected ? 'border-[#8ECC2C] bg-[#8ECC2C]' : 'border-gray-400'}`}
      >
        {isSelected && (
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='16'
            height='16'
            viewBox='0 0 24 24'
            fill='none'
            stroke='#fff'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <path d='M20 6 9 17l-5-5' />
          </svg>
        )}
      </div>

      {/* 옵션 텍스트 */}
      <span className='flex-grow text-center text-lg font-medium text-gray-800'>
        {text}
      </span>

      {/* 오른쪽 화살표 아이콘 */}
      <div className='flex-shrink-0 text-gray-400'>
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
        >
          <path d='m9 18 6-6-6-6' />
        </svg>
      </div>
    </button>
  );
};

export default SurveyOptionButton;
