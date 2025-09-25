import React from 'react';
import { useLocation, useMatch } from 'react-router-dom';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';

interface DefaultLayoutProps {
  children: React.ReactNode;
  centered?: boolean;
}

function DefaultLayout({ children, centered = false }: DefaultLayoutProps) {
  const location = useLocation();
  const cropDetailMatch = useMatch('/farms/:farmId/crops/:cropId');

  const getPageTitle = (pathname: string) => {
    if (cropDetailMatch) {
      return '작물 상세';
    }
    switch (pathname) {
      case '/login':
        return '로그인';
      case '/crop-survey/results':
        return '작물 추천';
      default:
        return '페이지';
    }
  };

  return (
    // 1. 최상위 div를 flex 컨테이너로 변경
    <div className='flex h-[100dvh] flex-col bg-white text-gray-900'>
      {/* Header: 높이만 지정 */}
      <header className='h-16'>
        <Header title={getPageTitle(location.pathname)} showBackButton={true} />
      </header>

      {/* 2. Main: 남은 공간을 모두 차지하고(flex-1) 스스로 스크롤 */}
      <main
        className={`flex-1 overflow-y-auto ${
          centered ? 'flex items-center justify-center' : ''
        }`}
      >
        <div className='h-full w-full'>{children}</div>
      </main>

      {/* Footer: 높이만 지정 */}
      <footer className='h-16 border-t border-gray-200'>
        <Footer />
      </footer>
    </div>
  );
}

export default DefaultLayout;
