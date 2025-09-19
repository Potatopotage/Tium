import apiClient from './axiosInstance';
import type { ApiResponse } from '../types/api';
import type {
  RegisterCropRequest,
  CropDetailData,
  CropRefItem,
} from '../types/crops';
import type { SurveyAnswers, RecommendedCrop } from '../types/survey';

// 작물 등록 API 함수
export const registerCrop = async (
  farmId: number,
  data: RegisterCropRequest
): Promise<ApiResponse<null>> => {
  const response = await apiClient.post<ApiResponse<null>>(
    `/farms/${farmId}/crops`,
    data
  );
  return response.data;
};

// 특정 농장의 내 작물 목록 확인 API 함수
export const getCropList = async (
  farmId: number
): Promise<ApiResponse<CropDetailData[]>> => {
  const response = await apiClient.get<ApiResponse<CropDetailData[]>>(
    `/farms/${farmId}/crops`
  );
  return response.data;
};

// 내 작물 상세 조회 API 함수
export const getCropDetail = async (
  farmId: number,
  cropId: number
): Promise<ApiResponse<CropDetailData>> => {
  const response = await apiClient.get<ApiResponse<CropDetailData>>(
    `/farms/${farmId}/crops/${cropId}`
  );
  return response.data;
};

// 심을 작물 추천
export const recommendCrop = async (
  farmId: number,
  data: SurveyAnswers
): Promise<ApiResponse<RecommendedCrop[]>> => {
  const response = await apiClient.post<ApiResponse<RecommendedCrop[]>>(
    `/farms/${farmId}/crop-recom`,
    data
  );
  return response.data;
};

// 작물 참조 목록 조회 API 함수
export const getCropRefs = async (): Promise<ApiResponse<CropRefItem[]>> => {
  const response = await apiClient.get<ApiResponse<CropRefItem[]>>(
    '/crop-refs'
  );
  return response.data;
};
