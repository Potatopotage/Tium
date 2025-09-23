import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  title?: string;
  showBackButton?: boolean;
  onBackClick?: () => void;
}

function Header({
  title = '페이지',
  showBackButton = true,
  onBackClick,
}: HeaderProps) {
  const navigate = useNavigate();

  const handleBackClick = () => {
    if (onBackClick) {
      onBackClick();
    } else {
      navigate(-1);
    }
  };

  return (
    <header className='border-b border-gray-200 bg-white'>
      <div className='relative flex h-[63px] items-center justify-center px-4'>
        {showBackButton && (
          <button
            onClick={handleBackClick}
            className='absolute left-4 top-1/2 -translate-y-1/2 transform rounded-lg bg-white p-1.5 hover:bg-gray-100'
            aria-label='뒤로가기'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              className='h-5 w-5 text-gray-800'
            >
              <path d='M15 18l-6-6 6-6' />
            </svg>
          </button>
        )}

        <h1 className='text-lg font-medium text-gray-800'>{title}</h1>
      </div>
    </header>
  );
}

export default Header;
