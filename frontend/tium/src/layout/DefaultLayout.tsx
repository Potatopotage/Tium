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

  // -- 동적 경로 처리 --
  // useMatch: '/farms/123/...'와 같이 URL에 변수(:farmId)가 포함된 경로의 제목을 설정할 때 사용
  // 현재 URL이 주어진 경로 패턴과 일치하면 match 객체, 아니면 null 반환
  const cropDetailMatch = useMatch('/farms/:farmId/crops/:cropId');

  // 경로 추가 시 입력
  const getPageTitle = (pathname: string) => {
    if (cropDetailMatch) {
      return '작물 상세';
    }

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

export default DefaultLayout;
