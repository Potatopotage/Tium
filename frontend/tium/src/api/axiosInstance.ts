import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

const VITE_API_BASE_URL = import.meta.env.VITE_SERVER_URL;
const base = VITE_API_BASE_URL || '';
const baseURL = `${base}/api`;

const apiClient = axios.create({
  baseURL: baseURL,
  withCredentials: true,
});

const refreshApiClient = axios.create({
  baseURL: baseURL,
  withCredentials: true,
});

// 토큰 재발급 함수
const refreshToken = async (): Promise<boolean> => {
  try {
    await refreshApiClient.post('/auth/refresh');
    useAuthStore.getState().signIn();
    return true;
  } catch (error) {
    console.error('Refresh token failed:', error);
    return false;
  }
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshSuccess = await refreshToken();

      if (refreshSuccess) {
        return apiClient(originalRequest);
      } else {
        // 재발급 실패 시 로그아웃 처리
        useAuthStore.getState().signOut();
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
