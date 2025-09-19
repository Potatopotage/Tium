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

  // 뒤로 가기 클릭
  const handleBackClick = () => {
    if (onBackClick) {
      onBackClick();
    } else {
      navigate(-1);
    }
  };
  return (
    <header className='relative z-50 border-b border-gray-200 bg-white'>
      <div className='flex h-[63px] items-center justify-between px-4 py-3'>
        {showBackButton && (
          <button
            onClick={handleBackClick}
            className='flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 bg-white hover:bg-gray-200'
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
              className='h-5 w-5 shrink-0 text-gray-800'
            >
              <path d='M15 18l-6-6 6-6' />
            </svg>
          </button>
        )}

        <h1 className='flex-1 text-center text-lg font-medium text-gray-800'>
          {title}
        </h1>

        {/* 뒤로가기 버튼이 있을 때 공간 맞추기 */}
        {showBackButton && <div className='w-8' />}
      </div>
    </header>
  );
}

export default Header;
