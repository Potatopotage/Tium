import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signUp, signIn as signInAPI } from '../../api/authService';
import { useAuthStore } from '../../store/useAuthStore';
import { useEmailCheck } from './useEmailCheck';
import { validatePassword, validateConfirmPassword } from './useAuthValidation';
import { useToast } from '../common/useToast';
import type {
  SignUpFormData,
  SignUpErrors,
  SimpleEmailCheckState,
} from '../../types/auth';

// 훅 반환 타입
interface UseSignUpReturn {
  formData: SignUpFormData;
  errors: SignUpErrors;
  isLoading: boolean;
  emailCheckState: SimpleEmailCheckState;
  handleInputChange: (field: string, value: string) => void;
  handleEmailCheckResult: (isAvailable: boolean, error?: string) => void;
  handleSignUp: () => Promise<void>;
  isFormValid: () => boolean;
  resetForm: () => void;
}

export const useSignUp = (): UseSignUpReturn => {
  const navigate = useNavigate();
  const { signIn } = useAuthStore();
  const { validateEmail } = useEmailCheck();
  const { showSuccess, showError } = useToast();

  // 입력값 관련 상태
  const [formData, setFormData] = useState<SignUpFormData>({
    email: '',
    password: '',
    confirmPassword: '',
    nickname: '',
    // gender: '',
  });

  // 에러 관련 상태
  const [errors, setErrors] = useState<SignUpErrors>({
    email: '',
    password: '',
    confirmPassword: '',
  });

  // 로딩 관련 상태
  const [isLoading, setIsLoading] = useState(false);

  // 이메일 중복 확인 관련 상태
  const [emailCheckState, setEmailCheckState] = useState<SimpleEmailCheckState>(
    {
      isChecked: false,
      isAvailable: false,
    }
  );

  // 입력값 변경
  const handleInputChange = (field: string, value: string): void => {
    // 변경값 반영
    setFormData((prev) => ({ ...prev, [field]: value }));

    // 이메일
    if (field === 'email') {
      // 에러 메세지 반영
      setErrors((prev) => ({ ...prev, email: validateEmail(value) }));
      // 이메일이 변경되면 중복 확인 상태 초기화
      setEmailCheckState({
        isChecked: false,
        isAvailable: false,
      });
      // 비밀번호
    } else if (field === 'password') {
      // 입력값 반영
      const newPassword = value;
      // 에러 메세지 반영
      setErrors((prev) => ({
        ...prev,
        // 비밀번호 업데이트
        password: validatePassword(newPassword),
        // 비밀번호 변경 시 다시 비밀번호 확인 검사
        confirmPassword: formData.confirmPassword
          ? validateConfirmPassword(formData.confirmPassword, newPassword)
          : '',
      }));
      // 비밀번호 확인
    } else if (field === 'confirmPassword') {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validateConfirmPassword(value, formData.password),
      }));
    }
  };

  // 이메일 중복 확인 결과 처리
  const handleEmailCheckResult = (isAvailable: boolean): void => {
    setEmailCheckState({
      isChecked: true,
      isAvailable,
    });
  };

  // 폼이 유효한지 확인하는 함수
  const isFormValid = (): boolean => {
    return (
      Boolean(formData.email) &&
      Boolean(formData.password) &&
      Boolean(formData.confirmPassword) &&
      Boolean(formData.nickname) &&
      // Boolean(formData.gender) &&
      !errors.email &&
      !errors.password &&
      !errors.confirmPassword &&
      emailCheckState.isChecked &&
      emailCheckState.isAvailable
    );
  };

  // 회원가입 API 호출 함수
  const signUpAPI = async (data: {
    email: string;
    password: string;
    nickname: string;
    // gender: string;
  }) => {
    return await signUp(data);
  };

  // 회원가입 처리 함수
  const handleSignUp = async (): Promise<void> => {
    if (!isFormValid() || isLoading) return;

    setIsLoading(true);

    try {
      const signUpData = {
        email: formData.email,
        password: formData.password,
        nickname: formData.nickname,
        // gender: formData.gender,
      };

      const response = await signUpAPI(signUpData);

      if (response.success) {
        // 회원가입 성공 시 자동 로그인
        try {
          const loginResponse = await signInAPI({
            email: formData.email,
            password: formData.password,
          });
          try {
            console.log('signup: auto-login response', loginResponse);
          } catch {}

          if (loginResponse.success) {
            const token =
              (loginResponse as any)?.content?.refreshToken ??
              (typeof (loginResponse as any)?.content === 'string'
                ? (loginResponse as any).content
                : null);
            try {
              console.log(
                'signup auto-login: refreshToken from response',
                token
              );
            } catch {}

            signIn(token ?? null);
            showSuccess('회원가입 및 로그인이 완료되었습니다!');

            // 홈 페이지로 이동
            navigate('/');
          } else {
            // 자동 로그인 실패 (회원가입은 성공)
            showSuccess('회원가입에 성공했습니다! 로그인 페이지로 이동합니다.');
            navigate('/login');
          }
        } catch (loginError) {
          // 자동 로그인 실패 (회원가입은 성공)
          console.error('자동 로그인 오류:', loginError);
          showSuccess('회원가입에 성공했습니다! 로그인 페이지로 이동합니다.');
          navigate('/login');
        }

        resetForm();
      } else {
        // 에러 메시지 표시
        showError(response.message || '회원가입에 실패했습니다.');
      }
    } catch (error) {
      console.error('회원가입 오류:', error);
      showError('회원가입 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  // 폼 초기화
  const resetForm = (): void => {
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      nickname: '',
      // gender: '',
    });
    setErrors({
      email: '',
      password: '',
      confirmPassword: '',
    });
    setEmailCheckState({
      isChecked: false,
      isAvailable: false,
    });
  };

  return {
    formData,
    errors,
    isLoading,
    emailCheckState,
    handleInputChange,
    handleEmailCheckResult,
    handleSignUp,
    isFormValid,
    resetForm,
  };
};
