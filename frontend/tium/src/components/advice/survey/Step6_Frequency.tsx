// 가능한 답변들을 타입으로 정의
type Frequency =
  | '주 1회 미만'
  | '주 1~2회'
  | '주 3~4회'
  | '거의 매일'
  | '상관없음';

interface Step6_FrequencyProps {
  onAnswer: (answer: { frequency: Frequency }) => void;
}

const Step6_Frequency = ({ onAnswer }: Step6_FrequencyProps) => {
  const handleSelect = (frequency: Frequency) => {
    onAnswer({ frequency });
  };

  return (
    <div className='mt-8 flex h-full flex-col items-center md:mt-10'>
      <div className='mb-6 mt-3 text-center md:mb-8'>
        <h2 className='text-balance text-2xl font-bold text-gray-800'>
          일주일에 몇 번
        </h2>{' '}
        <h2 className='text-balance text-2xl font-bold text-gray-800'>
          방문할 수 있나요?
        </h2>
        <p className='mt-2 text-balance text-gray-500'>
          예상 방문 주기를 알려주세요.
        </p>
      </div>

      <div className='my-10 w-full max-w-xs space-y-3 md:my-12'>
        <button
          onClick={() => handleSelect('주 1회 미만')}
          className='w-full rounded-lg border bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition hover:border-green-500 hover:bg-green-50'
        >
          주 1회 미만
        </button>
        <button
          onClick={() => handleSelect('주 1~2회')}
          className='w-full rounded-lg border bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition hover:border-green-500 hover:bg-green-50'
        >
          주 1-2회
        </button>
        <button
          onClick={() => handleSelect('주 3~4회')}
          className='w-full rounded-lg border bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition hover:border-green-500 hover:bg-green-50'
        >
          주 3-4회
        </button>
        <button
          onClick={() => handleSelect('거의 매일')}
          className='w-full rounded-lg border bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition hover:border-green-500 hover:bg-green-50'
        >
          거의 매일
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

export default Step6_Frequency;
