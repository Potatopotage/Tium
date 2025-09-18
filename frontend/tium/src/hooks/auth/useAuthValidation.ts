// 인증 관련 검증 함수들

// 이메일 검증
export const validateEmail = (email: string): string => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return '';
  if (!emailRegex.test(email)) return '올바른 이메일 형식을 입력해주세요';
  return '';
};

// 비밀번호 검증
export const validatePassword = (password: string): string => {
  if (!password) return '';
  if (password.length < 8) return '비밀번호는 8자 이상이어야 합니다';
  if (
    !/(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?])/.test(
      password
    )
  ) {
    return '비밀번호는 문자, 숫자, 특수문자를 포함해야 합니다';
  }
  return '';
};

// 비밀번호 확인 검증
export const validateConfirmPassword = (
  confirmPassword: string,
  password: string
): string => {
  if (!confirmPassword) return '';
  if (confirmPassword !== password) return '비밀번호가 일치하지 않습니다';
  return '';
};
