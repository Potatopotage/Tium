import apiClient from './axiosInstance';
import type { ApiResponse } from '../types/api';
import type { DiaryListResponse, DiaryDetailResponse } from '../types/diary';

// 일지 생성 API
export const createDiary = async (
  cropId: number,
  formData: FormData
): Promise<ApiResponse<null>> => {
  const response = await apiClient.post<ApiResponse<null>>(
    `/crops/${cropId}/diaries`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );
  return response.data;
};

// 일지 목록 조회 API
export const getDiaryList = async (
  cropId: number
): Promise<ApiResponse<DiaryListResponse>> => {
  const response = await apiClient.get<ApiResponse<DiaryListResponse>>(
    `/crops/${cropId}/diaries`,
    { validateStatus: () => true }
  );
  return response.data;
};

// 일지 상세 조회 API
export const getDiaryDetail = async (
  cropId: number,
  diaryId: number
): Promise<ApiResponse<DiaryDetailResponse>> => {
  const response = await apiClient.get<ApiResponse<DiaryDetailResponse>>(
    `/crops/${cropId}/diaries/${diaryId}`
  );
  return response.data;
};

// 일지 수정 API
export const updateDiary = async (
  cropId: number,
  diaryId: number,
  formData: FormData
): Promise<ApiResponse<null>> => {
  const response = await apiClient.put<ApiResponse<null>>(
    `/crops/${cropId}/diaries/${diaryId}`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );
  return response.data;
};

// 일지 삭제 API
export const deleteDiary = async (
  cropId: number,
  diaryId: number
): Promise<ApiResponse<null>> => {
  const response = await apiClient.delete<ApiResponse<null>>(
    `/crops/${cropId}/diaries/${diaryId}`
  );
  return response.data;
};
