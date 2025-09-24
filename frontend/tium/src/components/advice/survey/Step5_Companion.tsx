type Companion =
  | '아이와 함께'
  | '가족과 함께'
  | '부부와 함께'
  | '친구와 함께'
  | '나 홀로'
  | '상관없음';

interface Step5_CompanionProps {
  onAnswer: (answer: { companion: Companion }) => void;
}

const Step5_Companion = ({ onAnswer }: Step5_CompanionProps) => {
  const handleSelect = (companion: Companion) => {
    onAnswer({ companion });
  };

  return (
    <div className='mt-8 flex h-full flex-col items-center md:mt-10'>
      <div className='mb-6 mt-3 text-center md:mb-8'>
        <h2 className='text-balance text-2xl font-bold text-gray-800'>
          누구와 함께
        </h2>{' '}
        <h2 className='text-balance text-2xl font-bold text-gray-800'>
          작물을 기르시나요?
        </h2>
      </div>

      <div className='my-10 w-full max-w-xs space-y-3 md:my-12'>
        <button
          onClick={() => handleSelect('아이와 함께')}
          className='w-full rounded-lg border bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition hover:border-green-500 hover:bg-green-50'
        >
          아이와 함께
        </button>
        <button
          onClick={() => handleSelect('가족과 함께')}
          className='w-full rounded-lg border bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition hover:border-green-500 hover:bg-green-50'
        >
          가족과 함께
        </button>
        <button
          onClick={() => handleSelect('부부와 함께')}
          className='w-full rounded-lg border bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition hover:border-green-500 hover:bg-green-50'
        >
          부부와 함께
        </button>
        <button
          onClick={() => handleSelect('친구와 함께')}
          className='w-full rounded-lg border bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition hover:border-green-500 hover:bg-green-50'
        >
          친구와 함께
        </button>
        <button
          onClick={() => handleSelect('나 홀로')}
          className='w-full rounded-lg border bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition hover:border-green-500 hover:bg-green-50'
        >
          나 홀로
        </button>
        <button
          onClick={() => handleSelect('상관없음')}
          className='w-full rounded-lg border bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition hover:border-green-500 hover:bg-green-50'
        >
          상관없음
        </button>
      </div>
    </div>
  );
};

export default Step5_Companion;
