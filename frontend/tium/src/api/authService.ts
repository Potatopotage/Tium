import axios from 'axios';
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
  const response = await axios.post<ApiResponse<boolean>>(
    '/api/auth/duplicate/email',
    { email }
  );
  return response.data;
};

// 회원가입 API
export const signUp = async (
  signUpData: SignUpRequest
): Promise<ApiResponse<null>> => {
  const response = await axios.post<ApiResponse<null>>(
    '/api/auth/signup',
    signUpData
  );
  return response.data;
};

// 로그인 API
export const signIn = async (
  signInData: SignInRequest
): Promise<ApiResponse<SignInResponse>> => {
  const response = await axios.post<ApiResponse<SignInResponse>>(
    '/api/auth/login',
    signInData
  );
  return response.data;
};

// 로그아웃 API
export const signOut = async (): Promise<ApiResponse<null>> => {
  const response = await axios.post<ApiResponse<null>>('/api/auth/logout');
  return response.data;
};
