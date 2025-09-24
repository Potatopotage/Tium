// 가능한 답변들을 타입으로 정의하여 안정성 확보
type Difficulty = '상' | '중' | '하' | '상관없음';

interface Step4_DifficultyProps {
  onAnswer: (answer: { difficulty: Difficulty }) => void;
}

const Step4_Difficulty = ({ onAnswer }: Step4_DifficultyProps) => {
  // 버튼 클릭 시 선택된 난이도 값을 부모에게 전달하는 핸들러
  const handleSelect = (difficulty: Difficulty) => {
    onAnswer({ difficulty });
  };

  return (
    <div className='mt-8 flex h-full flex-col items-center md:mt-10'>
      <div className='mb-6 mt-3 text-center md:mb-8'>
        <h2 className='text-balance text-2xl font-bold text-gray-800'>
          선호하는
        </h2>{' '}
        <h2 className='text-balance text-2xl font-bold text-gray-800'>
          재배 난이도가 있나요?
        </h2>
      </div>
      <div className='my-10 w-full max-w-xs space-y-3 md:my-12'>
        <button
          onClick={() => handleSelect('상')}
          className='w-full rounded-lg border bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition hover:border-green-500 hover:bg-green-50'
        >
          상
        </button>
        <button
          onClick={() => handleSelect('중')}
          className='w-full rounded-lg border bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition hover:border-green-500 hover:bg-green-50'
        >
          중
        </button>
        <button
          onClick={() => handleSelect('하')}
          className='w-full rounded-lg border bg-gray-100 p-4 text-lg font-semibold text-gray-700 shadow-sm transition hover:border-green-500 hover:bg-green-50'
        >
          하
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

export default Step4_Difficulty;
