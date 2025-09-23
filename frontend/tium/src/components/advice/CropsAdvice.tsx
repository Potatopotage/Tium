interface CropAdviceCardProps {
  onRecommendClick: () => void;
}

const CropAdviceCard = ({ onRecommendClick }: CropAdviceCardProps) => {
  return (
    <div className='flex w-full max-w-lg flex-col items-center space-y-6 rounded-2xl bg-gradient-to-br from-green-50 to-green-100 p-6 shadow-sm'>
      {/* 제목 부분 */}
      <div className='flex w-full flex-col items-center space-y-2'>
        <div className='text-center'>
          <h2 className='text-xl font-bold text-gray-900'>
            나에게 맞는 작물은?
          </h2>
          <p className='text-sm text-gray-600'>
            간단한 설문으로 딱 맞는 작물을 찾아보세요!
          </p>
        </div>
      </div>

      <div className='w-full space-y-4'>
        <div className='flex items-center space-x-3'>
          <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg text-green-600'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-5 w-5'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <path d='M22 12h-4l-3 9L9 3l-3 9H2' />
            </svg>
          </div>
          <span className='text-sm font-medium text-gray-700'>
            최소한의 노력으로 최대의 즐거움
          </span>
        </div>
        <div className='flex items-center space-x-3'>
          <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg text-green-600'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-5 w-5'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <circle cx='12' cy='12' r='10' />
              <path d='M8 12h8' />
              <path d='M12 8v8' />
            </svg>
          </div>
          <span className='text-sm font-medium text-gray-700'>
            나에게 맞는 맞춤형 추천
          </span>
        </div>

        <div className='flex items-center space-x-3'>
          <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg text-green-600'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-5 w-5'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <path d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' />
              <path d='M9 10h.01' />
              <path d='M15 10h.01' />
              <path d='M8 15s1.5 2 4 2 4-2 4-2' />
            </svg>
          </div>
          <span className='text-sm font-medium text-gray-700'>
            간단한 설문으로 바로 확인
          </span>
        </div>
      </div>

      <button
        onClick={onRecommendClick}
        className='w-full rounded-full bg-[#8ECC2C] py-3 font-bold text-white shadow-md transition-all duration-200 hover:bg-[#7CB342]'
      >
        나만의 작물 추천받기
      </button>
    </div>
  );
};

export default CropAdviceCard;
