// API 응답 타입 정의 (모든 auth API에서 사용)
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  content: T;
  errorCode?: string;
}

// API 요청 타입들
export interface SignUpRequest {
  email: string;
  password: string;
  nickname: string;
  // gender: string;
}

export interface SignInRequest {
  email: string;
  password: string;
}

// API 응답 타입들
export interface SignInResponse {
  refreshToken: string;
}

// 토큰 갱신 응답 타입
export interface RefreshTokenResponse {
  refreshToken: string;
}

// 폼 데이터 타입들
export interface SignUpFormData {
  email: string;
  password: string;
  confirmPassword: string;
  nickname: string;
  // gender: string;
}

export interface SignInFormData {
  email: string;
  password: string;
}

// 폼 에러 타입들
export interface SignUpErrors {
  email: string;
  password: string;
  confirmPassword: string;
}

export interface SignInErrors {
  email: string;
  password: string;
}

// 이메일 중복 확인 상태 타입 (useEmailCheck에서 사용)
export interface EmailCheckState {
  isChecking: boolean;
  isChecked: boolean;
  isAvailable: boolean;
  error?: string;
}

// 이메일 중복 확인 상태 타입 (useSignUp에서 사용하는 간단한 버전)
export interface SimpleEmailCheckState {
  isChecked: boolean;
  isAvailable: boolean;
}
