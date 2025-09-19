function HomeHeader() {
  return (
    <header className='border-b border-gray-200 bg-white'>
      <div className='mx-auto h-[63px] max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='flex h-16 items-center justify-between'>
          <div className='text-2xl font-semibold text-green-800'>틔움</div>
          <button
            type='button'
            aria-label='알림'
            className='rounded-md bg-white p-2 text-green-900 hover:bg-green-50'
          >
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
              className='lucide lucide-bell-icon lucide-bell'
            >
              <path d='M10.268 21a2 2 0 0 0 3.464 0' />
              <path d='M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326' />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

export default HomeHeader;
