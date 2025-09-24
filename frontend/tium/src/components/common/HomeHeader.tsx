import { Link } from 'react-router-dom';
import { useFarmStore } from '../../store/useFarmStore';
import { useFarmDetail } from '../../hooks/farm/useFarmDetail';
import { useFarm } from '../../hooks/farm/useFarm';

function HomeHeader() {
  const { selectedFarmId } = useFarmStore();
  const { farmDetail, isLoading } = useFarmDetail(selectedFarmId);
  const { hasFarms } = useFarm();
  const displayName = isLoading
    ? '불러오는 중…'
    : farmDetail?.nickname || '농장 선택';

  return (
    <header className='bg-white'>
      <div className='mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center gap-2'>
          <img
            src='/icons/icon-192x192.png'
            alt='틔움 로고'
            className='h-8 w-8 rounded-md'
          />
          <span className='text-brown-800 mt-1 text-2xl font-semibold'>
            틔움
          </span>
        </div>
        {hasFarms ? (
          <Link
            to='/farmlist'
            className='flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-gray-800 hover:bg-gray-50'
            aria-label='농장 선택'
          >
            {/* 전역에서 불러온 선택된 농장 이름 */}
            <span>{displayName}</span>
            <svg
              className='h-4 w-4 text-gray-400'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M5 9l7 7 7-7'
              />
            </svg>
          </Link>
        ) : null}
      </div>
    </header>
  );
}

export default HomeHeader;
