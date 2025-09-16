// API 응답의 공통 구조
export interface ApiResponse<T> {
  isSuccess: boolean;
  message: string;
  content: T;
  errorCode?: string;
}
