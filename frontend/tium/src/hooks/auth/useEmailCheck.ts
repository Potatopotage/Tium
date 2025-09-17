import { useState } from 'react';
import { checkEmailDuplicate } from '../../api/authService';
import { validateEmail } from './useAuthValidation';
import type { EmailCheckState } from '../../types/auth';


// 훅 타입
interface UseEmailCheckReturn {
  emailCheckState: EmailCheckState; // 이메일의 응답 확인 상태를 관리
  // 이메일 중복 확인
  checkEmailDuplicate: (
    email: string,
    onResult?: (isAvailable: boolean, error?: string) => void
  ) => Promise<void>;
  // 응답 상태 리셋
  resetEmailCheck: () => void;
  validateEmail: (email: string) => string;
}

export const useEmailCheck = (): UseEmailCheckReturn => {
  const [emailCheckState, setEmailCheckState] = useState<EmailCheckState>({
    isChecking: false, // 확인 중
    isChecked: false, // 확인 됨
    isAvailable: false, // 중복 여부 (true: 중복x, false: 중복)
    error: undefined, // 에러 메시지
  });

  // 이메일 중복 확인 API 호출 함수
  const checkEmailDuplicateAPI = async (email: string) => {
    return await checkEmailDuplicate(email);
  };

  // 이메일 중복 확인 처리 함수
  const handleEmailDuplicateCheck = async (
    email: string,
    // 콜백함수
    onResult?: (isAvailable: boolean, error?: string) => void
  ): Promise<void> => {
    // 이메일이 없으면 바로 리턴
    if (!email?.trim()) return;

    // 이메일 응답 상태 갱신 >> 확인 중
    setEmailCheckState((prev) => ({
      ...prev,
      isChecking: true,
      error: undefined,
    }));

    try {
      const response = await checkEmailDuplicateAPI(email);

      // 응답 성공
      if (response.success) {
        const isAvailable = !response.content; // 백엔드 응답을 반대로 해석
        // 응답 확인, 중복 여부 갱신
        setEmailCheckState({
          isChecking: false,
          isChecked: true,
          isAvailable,
          error: undefined,
        });
        onResult?.(isAvailable);
      } else {
        // 응답 실패 시 상태 모두 false
        const errorMessage =
          response.message || '이메일 중복 확인에 실패했습니다.';
        setEmailCheckState({
          isChecking: false,
          isChecked: false,
          isAvailable: false,
          error: errorMessage,
        });
        onResult?.(false, errorMessage);
        throw new Error(errorMessage);
      }
    } catch (error) {
      console.error('이메일 중복 확인 오류:', error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : '이메일 중복 확인 중 오류가 발생했습니다. 다시 시도해주세요.';
      setEmailCheckState({
        isChecking: false,
        isChecked: false,
        isAvailable: false,
        error: errorMessage,
      });
      onResult?.(false, errorMessage);
      throw error;
    }
  };

  // 이메일 중복 확인 상태 초기화
  const resetEmailCheck = () => {
    setEmailCheckState({
      isChecking: false,
      isChecked: false,
      isAvailable: false,
      error: undefined,
    });
  };

  return {
    emailCheckState,
    checkEmailDuplicate: handleEmailDuplicateCheck,
    resetEmailCheck,
    validateEmail,
  };
};
