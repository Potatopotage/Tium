import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut as signOutAPI } from '../../api/authService';
import { useAuthStore } from '../../store/useAuthStore';
import { useToast } from '../common/useToast';

// 훅 반환 타입
interface UseSignOutReturn {
  isLoading: boolean;
  handleSignOut: () => Promise<void>;
}

export const useSignOut = (): UseSignOutReturn => {
  const navigate = useNavigate();
  const { signOut } = useAuthStore();
  const { showSuccess, showError } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  // 로그아웃 처리 함수
  const handleSignOut = async (): Promise<void> => {
    if (isLoading) return;

    setIsLoading(true);

    try {
      // 로그아웃 API 호출
      const response = await signOutAPI();

      if (response.success) {
        // 로그아웃 성공 시 스토어에서 인증 정보 제거
        signOut();
        showSuccess('로그아웃되었습니다.');
        navigate('/login');
      } else {
        // API 에러 응답 처리
        showError(response.message || '로그아웃 중 오류가 발생했습니다.');
        console.error('로그아웃 API 에러:', response.message);
      }
    } catch (error) {
      console.error('로그아웃 API 오류:', error);
      showError('로그아웃 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    handleSignOut,
  };
};
