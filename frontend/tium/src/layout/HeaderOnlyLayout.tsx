import React from 'react';
import { useLocation, useMatch } from 'react-router-dom';
import Header from '../components/common/Header';

interface HeaderOnlyLayoutProps {
  readonly children: React.ReactNode;
  readonly centered?: boolean;
}

function HeaderOnlyLayout({
  children,
  centered = false,
}: HeaderOnlyLayoutProps) {
  const location = useLocation();

  // -- 동적 경로 처리 --
  // useMatch: '/farms/123/...'와 같이 URL에 변수(:farmId)가 포함된 경로의 제목을 설정할 때 사용
  // 현재 URL이 주어진 경로 패턴과 일치하면 match 객체, 아니면 null 반환
  const selectCropsMatch = useMatch('/farms/:farmId/select-crops');
  const registerCropMatch = useMatch('/farms/:farmId/register-crop');

  const getPageTitle = (pathname: string) => {
    if (selectCropsMatch || registerCropMatch) {
      return '작물 등록';
    }

    // -- 정적 경로 처리 --
    // switch: '/login'과 같이 URL이 고정된 경로의 제목을 설정할 때 사용
    // pathname과 case가 정확히 일치해야 함
    switch (pathname) {
      case '/login':
        return '로그인';
      case '/regiter-plant':
        return '작물 등록';
      case '/signup':
        return '회원가입';
      case '/farmlist':
        return '내 농장';
      case '/register-farm':
        return '농장 등록';
      default:
        return '페이지';
    }
  };

  // Header 고정 높이 (Tailwind h-16 = 64px)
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
        style={{ paddingTop: BAR_H }}
      >
        {children}
      </main>
    </div>
  );
}

export default HeaderOnlyLayout;
