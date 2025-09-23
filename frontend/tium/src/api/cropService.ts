import apiClient from './axiosInstance';
import type { ApiResponse } from '../types/api';

// 작물 상태 변경 API
export const updateCropStatus = async (
  farmId: number,
  cropId: number,
  status: 'PROGRESS' | 'SICK' | 'HARVESTED'
): Promise<ApiResponse<null>> => {
  const response = await apiClient.patch<ApiResponse<null>>(
    `/farms/${farmId}/crops/${cropId}/status?status=${status}`
  );
  return response.data;
};
