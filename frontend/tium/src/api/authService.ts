import apiClient from './axiosInstance';
import type {
  ApiResponse,
  SignUpRequest,
  SignInRequest,
  SignInResponse,
} from '../types/auth';

// 이메일 중복 확인 API
export const checkEmailDuplicate = async (
  email: string
): Promise<ApiResponse<boolean>> => {
  const response = await apiClient.post<ApiResponse<boolean>>(
    '/auth/duplicate/email',
    { email }
  );
  return response.data;
};

// 회원가입 API
export const signUp = async (
  signUpData: SignUpRequest
): Promise<ApiResponse<SignUpRequest>> => {
  const response = await apiClient.post<ApiResponse<SignUpRequest>>(
    '/auth/signup',
    signUpData
  );
  return response.data;
};

// 로그인 API
export const signIn = async (
  signInData: SignInRequest
): Promise<ApiResponse<SignInResponse>> => {
  // 401(인증 실패)도 resolve 처리하여 호출부에서 message/errorCode 분기가 동작하도록 함
  const response = await apiClient.post<ApiResponse<SignInResponse>>(
    '/auth/signin',
    signInData,
    { validateStatus: () => true }
  );
  return response.data;
};

// 로그아웃 API
export const signOut = async (): Promise<ApiResponse<null>> => {
  const response = await apiClient.post<ApiResponse<null>>('/auth/logout');
  return response.data;
};
