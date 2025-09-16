import { useLocation, useMatch } from 'react-router-dom';

/**
 * 현재 경로(URL)에 따라 페이지의 제목을 결정하는 커스텀 훅입니다.
 * @returns {string} 현재 페이지의 제목
 */
export const usePageTitle = () => {
  const location = useLocation();

  // -- 동적 경로 처리 --
  // useMatch: '/farms/123/...'와 같이 URL에 변수가 포함된 경로의 제목을 설정할 때 사용합니다.
  const selectCropsMatch = useMatch('/farms/:farmId/select-crops');
  const registerCropMatch = useMatch('/farms/:farmId/register-crop');
  const cropDetailMatch = useMatch('/farms/:farmId/crops/:cropId'); // 작물 상세 페이지 추가

  if (selectCropsMatch || registerCropMatch) {
    return '작물 등록';
  }

  if (cropDetailMatch) {
    return '작물 상세 정보'; // 기본 제목
  }

  // -- 정적 경로 처리 --
  // switch: '/login'과 같이 URL이 고정된 경로의 제목을 설정할 때 사용합니다.
  switch (location.pathname) {
    case '/login':
      return '로그인';
    case '/signup':
      return '회원가입';
    case '/farmlist':
      return '내 농장';
    default:
      return '페이지'; // 일치하는 경로가 없을 때의 기본 제목
  }
};
