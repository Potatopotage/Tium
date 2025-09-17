import type { CreateFarmRequest, FarmListItem } from '../types/farm';
import type { ApiResponse } from '../types/api';
import apiClient from './axiosInstance';

// 농장 생성
export const createFarmAPI = async (
  CreateFarmData: CreateFarmRequest
): Promise<ApiResponse<null>> => {
  const response = await apiClient.post<ApiResponse<null>>(
    '/farms',
    CreateFarmData
  );
  return response.data;
};

// 농장 목록 조회
export const getFarmListAPI = async (): Promise<
  ApiResponse<FarmListItem[]>
> => {
  const response = await apiClient.get<ApiResponse<FarmListItem[]>>('/farms');
  return response.data;
};
