import type {
  CreateFarmRequest,
  FarmListItem,
  GetFarmItem,
  UpdateFarmRequest,
} from '../types/farm';
import type { ApiResponse } from '../types/api';
import apiClient from './axiosInstance';
import type { WeatherData } from '../types/farm';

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

// 농장 상세 조회
export const getFarmAPI = async (
  farmId: number
): Promise<ApiResponse<GetFarmItem>> => {
  const response = await apiClient.get(`/farms/${farmId}`);
  return response.data;
};

// 메인 농장 변경
export const changeMainFarmAPI = async (
  farmId: number
): Promise<ApiResponse<null>> => {
  const response = await apiClient.put<ApiResponse<null>>(
    `/farms/main/${farmId}`
  );
  return response.data;
};

// 농장 수정
export const updateFarmAPI = async (
  farmId: number,
  data: UpdateFarmRequest
): Promise<ApiResponse<null>> => {
  const response = await apiClient.put<ApiResponse<null>>(
    `/farms/${farmId}`,
    data
  );
  return response.data;
};

// 농장 삭제
export const deleteFarmAPI = async (
  farmId: number
): Promise<ApiResponse<null>> => {
  const response = await apiClient.delete<ApiResponse<null>>(
    `/farms/${farmId}`
  );
  return response.data;
};

// 날씨 예보 조회
export const fetchWeatherForecast = async (
  latitude: number,
  longitude: number
): Promise<ApiResponse<WeatherData>> => {
  const response = await apiClient.get<ApiResponse<WeatherData>>(
    '/weather/forecast',
    { params: { latitude, longitude } }
  );
  return response.data;
};
