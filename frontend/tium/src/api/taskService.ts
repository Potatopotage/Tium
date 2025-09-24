import apiClient from './axiosInstance';
import { getWeekSincePlanted } from '../utils/cropUtils';
import type { ApiResponse } from '../types/api';
import type {
  ApiTaskItem,
  TaskRequest,
  TaskRecommendationRequest,
  TaskRecommendationServerResponse,
} from '../types/task';

/**
 * 특정 작물, 특정 주의 할 일 목록을 서버에서 가져옵니다.
 * @param cropId 할 일 목록을 조회할 작물의 ID
 * @param date 조회할 주차에 해당하는 날짜
 * @param plantingDate 작물을 심은 날짜 (주차 계산에 필요)
 */
export const getTaskList = async (
  cropId: number,
  date: Date,
  plantingDate: string
): Promise<ApiResponse<ApiTaskItem>> => {
  const week = getWeekSincePlanted(plantingDate, date);

  const response = await apiClient.get<ApiResponse<ApiTaskItem>>(
    `/crops/${cropId}/task-week/${week}`
  );
  return response.data;
};

/**
 * 특정 작물의 할 일을 등록하거나 수정합니다.
 * @param cropId 할 일을 등록/수정할 작물의 ID
 * @param data 등록/수정할 할 일 데이터
 * @returns 성공 여부를 포함하는 Promise
 */
export const postOrUpdateTasks = async (
  cropId: number,
  data: TaskRequest
): Promise<ApiResponse<null>> => {
  const response = await apiClient.post<ApiResponse<null>>(
    `/crops/${cropId}/tasks`,
    data
  );
  return response.data;
};

// 할 일 추천
export const getRecommendedTasks = async (
  cropId: number,
  data: TaskRecommendationRequest
): Promise<ApiResponse<TaskRecommendationServerResponse>> => {
  const response = await apiClient.post<
    ApiResponse<TaskRecommendationServerResponse>
  >(
    `/crops/${cropId}/task-recom`,
    data
  );
  return response.data;
};
