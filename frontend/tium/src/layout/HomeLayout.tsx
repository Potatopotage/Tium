import React from 'react';
import HomeHeader from '../components/common/HomeHeader';
import Footer from '../components/common/Footer';

interface HomeLayoutProps {
  readonly children: React.ReactNode;
  readonly centered?: boolean;
}

function HomeLayout({ children, centered = false }: HomeLayoutProps) {
  return (
    <div className='flex h-[100dvh] flex-col bg-white text-gray-900'>
      {/* Header */}
      <header className='relative z-50 h-16 border-b border-gray-200 bg-white'>
        <HomeHeader />
      </header>

      {/* Main */}
      <main
        className={`flex-1 overflow-y-auto ${
          centered ? 'flex items-center justify-center' : ''
        }`}
      >
        <div className='h-full w-full'>
          {' '}
          {/* centered 시 내부 콘텐츠 정렬을 위한 래퍼 */}
          {children}
        </div>
      </main>

      {/* Footer: 높이만 지정합니다. fixed가 필요 없습니다. */}
      <footer className='h-16 border-t border-gray-200'>
        <Footer />
      </footer>
    </div>
  );
}

export default HomeLayout;
