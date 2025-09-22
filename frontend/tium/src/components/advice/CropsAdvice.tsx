// 아이콘과 텍스트를 묶는 작은 컴포넌트
const Feature = ({ icon, text }: { icon: string; text: string }) => (
  <div className='flex items-center space-x-3'>
    <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-lg text-white'>
      {icon}
    </div>
    <span className='font-medium text-gray-700'>{text}</span>
  </div>
);

interface CropAdviceCardProps {
  // 클릭 핸들러가 필요하다면 여기에 추가합니다.
  onRecommendClick: () => void;
}

/**
 * 작물 추천 기능을 소개하고 실행하는 카드 컴포넌트입니다.
 * 이미지의 디자인과 유사하게 구성됩니다.
 */
const CropAdviceCard = ({ onRecommendClick }: CropAdviceCardProps) => {
  return (
    <div className='w-full max-w-lg space-y-5 rounded-2xl bg-green-50 p-6 shadow-sm'>
      {/* 제목 부분 */}
      <div className='flex items-center space-x-3'>
        <div className='flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white'>
          {/* 잎사귀 아이콘 */}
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
            <path d='M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.4 17 2c0 2.2-2.3 2.8-6.2 6.2C6.5 9.3 1 14.5 2 20c2.2 0 2.8-2.3 6.2-6.2C10.6 9.8 11 20 11 20Z' />
          </svg>
        </div>
        <div>
          <h2 className='text-xl font-bold text-gray-900'>작물 추천</h2>
          <p className='text-sm text-gray-600'>
            나에게 꼭 맞는 작물을 찾아보세요!
          </p>
        </div>
      </div>

      {/* 특징 소개 부분 */}
      <div className='space-y-3 pl-5'>
        <Feature icon='🤔' text='간단한 설문으로 맞춤 추천' />
        <Feature icon='🌱' text='초보자도 쉽게 키우는 작물' />
        <Feature icon='🤖' text='AI가 알려주는 재배 꿀팁' />
      </div>

      {/* 버튼 */}
      <button
        onClick={onRecommendClick}
        className='w-full rounded-lg bg-green-600 py-3 font-bold text-white transition hover:bg-green-700'
      >
        나만의 작물 추천받기
      </button>
    </div>
  );
};

export default CropAdviceCard;
