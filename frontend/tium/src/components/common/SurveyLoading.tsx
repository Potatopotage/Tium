interface SurveyLoadingProps {
  message?: string;
  tips?: string[];
}

const SurveyLoading = ({
  message = '결과를 분석 중입니다…',
  tips = [],
}: SurveyLoadingProps) => {
  return (
    <div
      role='status'
      aria-live='polite'
      aria-busy='true'
      className='mt-6 flex w-full flex-col items-center justify-center'
    >
      <div className='mb-3 h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-[#8ECC2C]'></div>
      <p className='text-center text-base font-medium text-gray-700'>
        {message}
      </p>
      {tips.length > 0 && (
        <ul className='mt-2 list-inside list-disc text-center text-sm text-gray-500'>
          {tips.map((tip, idx) => (
            <li key={idx}>{tip}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SurveyLoading;
