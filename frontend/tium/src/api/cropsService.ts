import axios from 'axios';
import apiClient from './axiosInstance';
import type { ApiResponse } from '../types/api';
import type { RegisterCropRequest, CropDetailData } from '../types/crops';

// 작물 등록 API 함수
export const registerCrop = async (
  farmId: number,
  data: RegisterCropRequest
): Promise<ApiResponse<null>> => {
  const response = await axios.post<ApiResponse<null>>(
    `/farms/${farmId}/crops`,
    data
  );
  return response.data;
};

// 내 작물 상세 조회 API 함수
export const getCropDetail = async (
  farmId: number,
  cropId: number
): Promise<ApiResponse<CropDetailData>> => {
  const response = await apiClient.get<ApiResponse<CropDetailData>>(
    `farms/${farmId}/crops/${cropId}`
  );
  return response.data;
};
