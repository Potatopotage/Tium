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
  const selectCropsMatch = useMatch('/farms/:farmId/select-crops');
  const registerCropMatch = useMatch('/farms/:farmId/register-crop');
  const diagnosisMatch = useMatch('/farms/:farmId/crops/:cropId/diagnosis');
  const diagnosisResultMatch = useMatch(
    '/farms/:farmId/crops/:cropId/diagnosis/result'
  );

  const getPageTitle = (pathname: string) => {
    if (selectCropsMatch || registerCropMatch) {
      return '작물 등록';
    }
    if (diagnosisMatch) {
      return '작물 상태 촬영';
    }
    if (diagnosisResultMatch) {
      return '작물 진단 결과';
    }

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

  // 로그인, 회원가입 페이지에서는 뒤로가기 버튼 숨기기
  const shouldShowBackButton =
    location.pathname !== '/login' && location.pathname !== '/signup';

  return (
    // 1. 최상위 div를 flex 컨테이너로 변경
    <div className='flex h-[100dvh] flex-col bg-white text-gray-900'>
      {/* Header: 높이만 지정 */}
      <header className='h-16'>
        <Header
          title={getPageTitle(location.pathname)}
          showBackButton={shouldShowBackButton}
        />
      </header>

      {/* 2. Main: 남은 공간을 모두 차지하고(flex-1) 스스로 스크롤 */}
      <main
        className={`flex-1 overflow-y-auto ${
          centered ? 'flex items-center justify-center' : ''
        }`}
      >
        <div className='h-full w-full'>{children}</div>
      </main>
    </div>
  );
}

export default HeaderOnlyLayout;
