import apiClient from './axiosInstance';
import type { ApiResponse } from '../types/api';
import type { TaskItem } from '../types/task';

/**
 * 특정 날짜가 속한 주차를 'YYYY-WW' 형식으로 반환하는 헬퍼 함수 (ISO 8601 기준)
 * @param date 날짜 객체
 */
const getYearWeek = (date: Date): string => {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(
    ((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7
  );
  return `${d.getUTCFullYear()}-${String(weekNo).padStart(2, '0')}`;
};

/**
 * 특정 작물, 특정 주의 할 일 목록을 서버에서 가져옵니다.
 * @param cropId 할 일 목록을 조회할 작물의 ID
 * @param date 조회할 주차에 해당하는 날짜
 */
export const getTaskList = async (
  cropId: number,
  date: Date
): Promise<ApiResponse<TaskItem[]>> => {
  const week = getYearWeek(date);

  const response = await apiClient.get<ApiResponse<TaskItem[]>>(
    `/crops/${cropId}/tasks`,
    {
      params: { week },
    }
  );
  return response.data;
};
