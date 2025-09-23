interface CropCardProps {
  name: string;
  imageSrc: string;
  plantedDate: string;
  progress: number;
  onClick: () => void;
}

const CropCard = ({
  name,
  imageSrc,
  plantedDate,
  progress,
  onClick,
}: CropCardProps) => {
  return (
    <div
      className='flex w-full cursor-pointer flex-row items-center justify-between space-x-5 rounded-2xl bg-slate-50 p-5 transition-transform duration-300 hover:scale-[1.01] hover:shadow-xl'
      onClick={onClick}
    >
      {/* 작물 아이콘/이미지 및 정보 컨테이너 */}
      <div className='flex items-center space-x-5'>
        {/* 작물 아이콘/이미지 */}
        <div className='flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-slate-100 p-2'>
          <img
            src={imageSrc}
            alt={name}
            className='h-full w-full object-contain'
          />
        </div>

        <div className='flex flex-col'>
          {/* 작물 이름 */}
          <h4 className='text-xl font-bold text-gray-800'>{name}</h4>

          {/* 심은 날짜 */}
          <p className='mt-1 text-sm text-gray-500'>심은 날 : {plantedDate}</p>

          {/* 진행률 바 */}
          {/* ⭐ 여기를 수정했습니다. ⭐ */}
          <div className='mt-3 flex items-center space-x-2'>
            <div className='h-2.5 flex-1 rounded-full bg-gray-200'>
              <div
                className='h-full rounded-full bg-gradient-to-r from-[#9FE64A] via-[#8ECC2C] to-[#64CF3A] transition-all duration-500'
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span className='w-10 text-right text-sm font-semibold text-green-600'>
              {progress}%
            </span>
          </div>
        </div>
      </div>

      {/* 오른쪽 화살표 아이콘 (SVG 직접 사용) */}
      <div className='shrink-0'>
        <svg
          className='h-6 w-6 text-gray-400'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
          xmlns='http://www.w3.org/2000/svg'
          strokeWidth='2'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M9 5l7 7-7 7'
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default CropCard;
