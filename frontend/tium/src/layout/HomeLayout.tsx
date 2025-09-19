import React from 'react';
import HomeHeader from '../components/common/HomeHeader';
import Footer from '../components/common/Footer';

interface HomeLayoutProps {
  children: React.ReactNode;
  centered?: boolean;
}

function HomeLayout({ children, centered = false }: HomeLayoutProps) {
  return (
    // 1. 최상위 div를 flex 컨테이너로 만듭니다. 화면 전체 높이를 차지합니다.
    <div className='flex h-[100dvh] flex-col bg-white'>
      {/* Header: 높이만 지정합니다. fixed가 필요 없습니다. */}
      <header className='h-16'>
        <HomeHeader />
      </header>

      {/* 2. Main: 남은 공간을 모두 차지하고(flex-1), 내용이 길어지면 스스로 스크롤됩니다. */}
      <main
        className={`flex-1 overflow-y-auto ${
          centered ? 'flex items-center justify-center' : ''
        }`}
      >
        {/*
          만약 centered일 때 자식 요소가 flex 레이아웃을 가져야 한다면
          별도의 div로 한 번 더 감싸주는 것이 좋습니다.
        */}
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
