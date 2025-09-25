import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signIn as signInAPI } from '../../api/authService';
import { useAuthStore } from '../../store/useAuthStore';
import { validateEmail, validatePassword } from './useAuthValidation';
import { useToast } from '../common/useToast';
import type { SignInFormData, SignInErrors } from '../../types/auth';

// 훅 반환 타입
interface UseSignInReturn {
  formData: SignInFormData;
  errors: SignInErrors;
  isLoading: boolean;
  apiError: string;
  handleInputChange: (field: string, value: string) => void;
  handleSignIn: () => Promise<void>;
  isFormValid: () => boolean;
  resetForm: () => void;
}

export const useSignIn = (): UseSignInReturn => {
  const navigate = useNavigate();
  const { signIn } = useAuthStore();
  const { showSuccess, showError } = useToast();
  const [apiError, setApiError] = useState('');

  const [formData, setFormData] = useState<SignInFormData>({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState<SignInErrors>({
    email: '',
    password: '',
  });

  const [isLoading, setIsLoading] = useState(false);

  // 입력값 변경
  const handleInputChange = (field: string, value: string): void => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // 실시간 검증
    if (field === 'email') {
      setErrors((prev) => ({ ...prev, email: validateEmail(value) }));
    } else if (field === 'password') {
      setErrors((prev) => ({ ...prev, password: validatePassword(value) }));
    }
  };

  // 폼이 유효한지 확인하는 함수
  const isFormValid = (): boolean => {
    return (
      Boolean(formData.email) &&
      Boolean(formData.password) &&
      !errors.email &&
      !errors.password
    );
  };

  // 로그인 API 호출 함수
  const callSignInAPI = async (data: { email: string; password: string }) => {
    return await signInAPI(data);
  };

  // 로그인 처리 함수
  const handleSignIn = async (): Promise<void> => {
    if (!isFormValid() || isLoading) return;

    setIsLoading(true);
    setApiError('');

    try {
      const signInData = {
        email: formData.email,
        password: formData.password,
      };

      const response = await callSignInAPI(signInData);
      try {
        console.log('signin: api response', response);
      } catch {}

      if (response.success) {
        const token =
          (response as any)?.content?.refreshToken ??
          (typeof (response as any)?.content === 'string'
            ? (response as any).content
            : null);
        try {
          console.log('signin: refreshToken from response', token);
        } catch {}
        // signIn 호출 시 토큰 저장까지 함께 처리
        signIn(token ?? null);
        showSuccess('로그인에 성공했습니다!');

        navigate('/');
      } else {
        let message = '로그인에 실패했습니다.';
        switch (response.errorCode) {
          case 'A001': // INVALID_PASSWORD
            message = '이메일 또는 비밀번호가 올바르지 않습니다.';
            break;
          case 'A003': // USER_NOT_FOUND_FOR_AUTH
            message = '등록되지 않은 이메일입니다.';
            break;
          case 'A004': // LOGIN_FAILED
            message = '로그인에 실패했습니다. 잠시 후 다시 시도해주세요.';
            break;
          default:
            message = response.message || message;
            break;
        }
        setApiError(message);
        showError(message);
      }
    } catch (error) {
      console.error('로그인 오류:', error);
      showError('로그인 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  // 폼 초기화
  const resetForm = (): void => {
    setFormData({
      email: '',
      password: '',
    });
    setErrors({
      email: '',
      password: '',
    });
  };

  return {
    formData,
    errors,
    isLoading,
    apiError,
    handleInputChange,
    handleSignIn,
    isFormValid,
    resetForm,
  };
};
