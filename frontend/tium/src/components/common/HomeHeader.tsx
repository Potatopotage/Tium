function HomeHeader() {
  return (
    <header className='border-b border-gray-200 bg-white'>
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
      </div>
    </header>
  );
}

export default HomeHeader;
