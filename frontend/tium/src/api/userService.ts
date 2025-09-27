import apiClient from './axiosInstance';
import type { ApiResponse } from '../types/api';
import type { MyProfileContent, ModifyProfileRequest } from '../types/user';
import type { CropDetailData } from '../types/crops';

// 내 프로필 조회
export const getMyProfile = async (): Promise<ApiResponse<MyProfileContent>> => {
  const response = await apiClient.get<ApiResponse<MyProfileContent>>('/me');
  return response.data;
};

// 내 프로필 수정
export const updateMyProfile = async (
  payload: ModifyProfileRequest
): Promise<ApiResponse<void>> => {
  const response = await apiClient.put<ApiResponse<void>>('/me', payload);
  return response.data;
};

// 비밀번호 일치 검증
export const matchPassword = async (
  password: string
): Promise<ApiResponse<boolean>> => {
  const response = await apiClient.post<ApiResponse<boolean>>(
    '/me/match/password',
    { password }
  );
  return response.data;
};

// 비밀번호 변경
export const changePassword = async (
  newPassword: string
): Promise<ApiResponse<void>> => {
  const response = await apiClient.post<ApiResponse<void>>('/me/password', {
    password: newPassword,
  });
  return response.data;
};

// 수확된 작물 전체 조회
export const getMyHarvestedCrops = async (): Promise<ApiResponse<CropDetailData[]>> => {
	const response = await apiClient.get<ApiResponse<CropDetailData[]>>('/me/harvested');
	return response.data;
};
