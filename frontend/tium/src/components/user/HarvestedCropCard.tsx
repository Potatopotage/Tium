interface HarvestedCropCardProps {
  name: string; // cropAlias or cropName
  imageSrc: string;
  plantedDate: string;
  harvestedDate: string;
  onClick: () => void;
}

const HarvestedCropCard = ({
  name,
  imageSrc,
  plantedDate,
  harvestedDate,
  onClick,
}: HarvestedCropCardProps) => {
  const harvestedDisplay =
    harvestedDate && harvestedDate.includes('T')
      ? harvestedDate.split('T')[0]
      : harvestedDate;
  return (
    <button
      type='button'
      className='flex w-full cursor-pointer flex-row items-center justify-between space-x-5 rounded-2xl bg-slate-50 p-5 text-left transition-transform duration-300 hover:scale-[1.01] hover:shadow-xl'
      onClick={onClick}
    >
      <div className='flex min-w-0 flex-1 items-center space-x-5'>
        <div className='flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-slate-100 bg-white p-2'>
          <img
            src={imageSrc}
            alt={name}
            className='h-full w-full object-contain'
          />
        </div>

        <div className='flex min-w-0 flex-1 flex-col'>
          <h4 className='truncate text-lg font-bold text-gray-800'>{name}</h4>
          <p className='mt-1 text-sm text-gray-500'>심은 날</p>
          <p className='text-sm text-gray-500'>{plantedDate}</p>
          <p className='mt-0.5 text-sm font-semibold text-green-700'>수확일</p>
          <p className='text-sm font-semibold text-green-700'>
            {harvestedDisplay}
          </p>
        </div>
      </div>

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
    </button>
  );
};

export default HarvestedCropCard;
