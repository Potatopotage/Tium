import axios from 'axios';

// API 응답 타입 정의 -> 추후 통합
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  content: T;
  errorCode?: string;
}

// 작물 등록 요청 데이터 타입
export interface RegisterCropRequest {
  cropName: string;
  cropNickname: string;
  cropStartedAt: string;
  cropEndedAt: string;
}

// 작물 등록 API 함수
export const registerCrop = async (
  farmId: number,
  data: RegisterCropRequest
): Promise<ApiResponse<null>> => {
  const response = await axios.post<ApiResponse<null>>(
    `/api/farms/${farmId}/crops`,
    data
  );
  return response.data;
};
