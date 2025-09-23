import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

const VITE_API_BASE_URL = import.meta.env.VITE_SERVER_URL;
const base = VITE_API_BASE_URL || '';
const baseURL = `${base}/api`;

const apiClient = axios.create({
  baseURL: baseURL,
  withCredentials: true,
});

// 토큰 재발급 함수
const refreshToken = async (): Promise<boolean> => {
  const refreshToken = useAuthStore.getState().refreshToken;
  // 토큰이 없으면 false 리턴
  if (!refreshToken) return false;

  // 토큰 재발급 요청
  try {
    const response = await apiClient.post('/auth/refresh', {
      refreshToken,
    });

    // 재발급 성공
    if (response.data.success) {
      // 토큰 갱신
      const newRefreshToken = response.data.content.refreshToken;
      useAuthStore.getState().setRefreshToken(newRefreshToken);
      return true;
    }
    // 재발급 실패시 false 리턴
    return false;
    // 에러 발생 시 false 리턴(리프레시 토큰 만료)
  } catch (error) {
    // 로그아웃 처리
    useAuthStore.getState().signOut();
    return false;
  }
};

// 401 응답 시 자동 재요청
apiClient.interceptors.response.use(
  // 응답 성공 시 그대로 실행
  (response) => response,

  // 오류 시
  async (error) => {
    const originalRequest = error.config;

    // 401 에러이고 아직 재시도하지 않은 요청인 경우
    if (error.response?.status === 401 && !originalRequest._retry) {
      // 시도한 요청으로 변경
      originalRequest._retry = true;

      // 재요청 성공 시 true 반환
      const refreshSuccess = await refreshToken();

      if (refreshSuccess) {
        // 원래 요청 재시도
        return apiClient(originalRequest);
      } else {
        // 로그아웃 후 로그인 페이지로 이동
        useAuthStore.getState().signOut();
        window.location.href = '/login';
      }
    }

    // 401이 아닌 에러 전달
    return Promise.reject(error);
  }
);

export default apiClient;
