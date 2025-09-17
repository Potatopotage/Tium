import React from 'react';
import HomeHeader from '../components/common/HomeHeader';
import Footer from '../components/common/Footer';

interface HomeLayoutProps {
  children: React.ReactNode;
  centered?: boolean;
}

function HomeLayout({ children, centered = false }: HomeLayoutProps) {
  // Header/Footer 고정 높이 (Tailwind h-16 = 64px)
  const BAR_H = 64;

  return (
    <div className='h-[100dvh] bg-white'>
      {/* 상단 고정 홈 헤더 */}
      <div className='fixed left-0 right-0 top-0 z-50 h-16 bg-white'>
        <HomeHeader />
      </div>

      {/* 스크롤 되는 메인 영역 */}
      <main
        // centered 설정한 경우 중앙정렬
        className={`flex min-h-full ${centered ? 'items-center justify-center' : 'items-start'}`}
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

export default HomeLayout;
