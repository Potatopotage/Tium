import type { CreateFarmRequest } from '../types/farm';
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
