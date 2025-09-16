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
    <div className='mx-auto w-full max-w-lg space-y-4 rounded-2xl bg-green-50 p-5 shadow-xl'>
      {/* 아이콘과 제목 */}
      <div className='flex items-center justify-center space-x-2'>
        <div className='flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-white'>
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
            className='lucide lucide-leaf' // 나뭇잎 아이콘 예시
          >
            <path d='M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.4 17 2c0 2.2-2.3 2.8-6.2 6.2C6.5 9.3 1 14.5 2 20c2.2 0 2.8-2.3 6.2-6.2C10.6 9.8 11 20 11 20Z' />
          </svg>
        </div>
        <h2 className='text-xl font-bold text-gray-900'>작물 추천</h2>
      </div>

      {/* 설명 텍스트 */}
      <p className='text-center text-base text-gray-700'>
        간단한 설문을 통해 맞춤형 작물을 알아보세요
      </p>

      {/* 버튼 */}
      <button
        onClick={onRecommendClick}
        className='w-full rounded-lg bg-[#4CAF50] py-3 font-bold text-white transition hover:bg-[#429A45]' // 초록색 계열 버튼
      >
        작물 추천받기
      </button>
    </div>
  );
};

export default CropAdviceCard;
