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
      className='flex cursor-pointer items-center space-x-4 rounded-lg bg-white p-4 shadow-sm transition-shadow hover:shadow-md'
      onClick={onClick}
    >
      {/* 작물 아이콘/이미지 */}
      <div className='flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F0F0] p-2'>
        <img
          src={imageSrc}
          alt={name}
          className='h-full w-full object-contain'
        />
      </div>

      <div className='flex flex-grow flex-col'>
        {/* 작물 이름 */}
        <h4 className='text-lg font-semibold text-gray-900'>{name}</h4>

        {/* 진행률 바 */}
        <div className='mt-1 flex items-center space-x-2'>
          <div className='h-2 flex-grow rounded-full bg-gray-200'>
            <div
              className='h-full rounded-full bg-gradient-to-r from-[#9FE64A] via-[#8ECC2C] to-[#64CF3A]'
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className='text-sm text-gray-700'>{progress}%</span>
        </div>

        {/* 심은 날짜 */}
        <p className='mt-1 text-xs text-gray-500'>심은 날짜: {plantedDate}</p>
      </div>

      {/* 오른쪽 화살표 아이콘 */}
      <svg
        className='h-5 w-5 text-gray-400'
        fill='none'
        stroke='currentColor'
        viewBox='0 0 24 24'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth='2'
          d='M9 5l7 7-7 7'
        ></path>
      </svg>
    </div>
  );
};

export default CropCard;
