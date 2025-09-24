interface Step1_PeriodProps {
  onAnswer: (answer: { period: string }) => void;
}

const Step1_Period = ({ onAnswer }: Step1_PeriodProps) => {
  return (
    <div className='mt-8 flex h-full flex-col items-center md:mt-10'>
      <div className='mb-6 mt-3 text-center md:mb-8'>
        <h2 className='text-balance text-2xl font-bold text-gray-800'>
          재배 기간은 어느 정도
        </h2>{' '}
        <h2 className='text-balance text-2xl font-bold text-gray-800'>
          생각하시나요?
        </h2>
      </div>
      <div className='my-10 w-full max-w-xs space-y-4 md:my-12'>
        <button
          onClick={() => onAnswer({ period: '3개월 내외' })}
          className='w-full rounded-xl border-2 border-transparent bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition-all duration-200 ease-in-out hover:border-green-500 hover:shadow-lg active:scale-95'
        >
          3개월 내외
        </button>
        <button
          onClick={() => onAnswer({ period: '6개월 내외' })}
          className='w-full rounded-xl border-2 border-transparent bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition-all duration-200 ease-in-out hover:border-green-500 hover:shadow-lg active:scale-95'
        >
          6개월 내외
        </button>
        <button
          onClick={() => onAnswer({ period: '상관없음' })}
          className='w-full rounded-xl border-2 border-transparent bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition-all duration-200 ease-in-out hover:border-green-500 hover:shadow-lg active:scale-95'
        >
          상관없음
        </button>
      </div>
    </div>
  );
};

export default Step1_Period;
