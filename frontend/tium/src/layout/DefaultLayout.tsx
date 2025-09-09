import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';

interface DefaultLayoutProps {
  children: React.ReactNode;
}

function DefaultLayout({ children }: DefaultLayoutProps) {
  const location = useLocation();

  // 경로 추가 시 입력
  const getPageTitle = (pathname: string) => {
    switch (pathname) {
      case '/login':
        return '로그인';
      default:
        return '페이지';
    }
  };

  // Header/Footer 고정 높이 (Tailwind h-16 = 64px)
  const BAR_H = 64;

  return (
    <div className='h-[100dvh] bg-white'>
      {/* 상단 고정 헤더 */}
      <div className='fixed left-0 right-0 top-0 z-50 h-16 bg-white'>
        <Header title={getPageTitle(location.pathname)} showBackButton={true} />
      </div>

      {/* 스크롤 되는 메인 영역 */}
      <main
        className='flex min-h-full items-center justify-center'
        style={{ paddingTop: BAR_H, paddingBottom: BAR_H }}
      >
        {children}
      </main>

      {/* 하단 고정 푸터 */}
      <div className='fixed bottom-0 left-0 right-0 z-50 h-16 border-t border-gray-200 bg-white'>
        <Footer />
      </div>
    </div>
  );
}

export default DefaultLayout;
