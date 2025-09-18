import { Link } from 'react-router-dom';

interface FarmSelectorProps {
  readonly farmNickname?: string;
}

const FarmSelector = ({ farmNickname }: FarmSelectorProps) => {
  return (
    <Link
      to='/farmlist'
      className='mt-3 flex w-full cursor-pointer items-center justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-colors hover:bg-gray-50'
    >
      <span className='font-medium text-gray-800'>
        {farmNickname || '대표농장'}
      </span>
      <svg
        className='h-5 w-5 text-gray-400'
        fill='none'
        stroke='currentColor'
        viewBox='0 0 24 24'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth={2}
          d='M9 5l7 7-7 7'
        />
      </svg>
    </Link>
  );
};

export default FarmSelector;
