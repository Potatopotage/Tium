import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';
import type { RefreshTokenResponse } from '../types/auth';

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

// 단일 비행(single-flight) 제어 변수들
let isRefreshing = false;
let refreshPromise: Promise<boolean> | null = null;
const pendingQueue: Array<(ok: boolean) => void> = [];

// 토큰 재발급 함수
const refreshToken = async (): Promise<boolean> => {
  try {
    const { refreshToken: storedRefreshToken } = useAuthStore.getState();
    if (!storedRefreshToken) {
      return false;
    }

    const res = await refreshApiClient.post<
      { success: boolean; content: RefreshTokenResponse }
    >('/auth/refresh', { refreshToken: storedRefreshToken });

    if (res.data?.success && res.data?.content?.refreshToken) {
      useAuthStore.getState().setRefreshToken(res.data.content.refreshToken);
      useAuthStore.getState().signIn();
      return true;
    }
    return false;
  } catch (error) {
    return false;
  }
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      // 로그인 및 토큰 재발급 요청은 예외: 자동 리프레시/리다이렉트하지 않음
      const requestUrl = String(originalRequest?.url || '');
      let path = requestUrl;
      try {
        if (requestUrl.startsWith('http')) {
          path = new URL(requestUrl).pathname;
        }
      } catch {}
      const isSignInRequest = path === '/auth/signin';
      const isRefreshRequest = path === '/auth/refresh';
      if (isSignInRequest || isRefreshRequest) {
        const rejectionReason = error instanceof Error ? error : new Error(String(error?.message || error));
        return Promise.reject(rejectionReason);
      }

      originalRequest._retry = true;
      // 이미 리프레시 중이라면 큐에 적재하고 결과를 기다림
      if (isRefreshing && refreshPromise) {
        return new Promise((resolve, reject) => {
          pendingQueue.push((ok) => {
            if (ok) {
              resolve(apiClient(originalRequest));
            } else {
              useAuthStore.getState().signOut();
              window.location.href = '/login';
              reject(error);
            }
          });
        });
      }

      // 최초 진입: 리프레시 1회만 수행
      isRefreshing = true;
      if (!refreshPromise) {
        refreshPromise = refreshToken();
      }

      let ok = false;
      try {
        ok = await refreshPromise;
      } finally {
        isRefreshing = false;
        refreshPromise = null;
      }

      // 대기중인 요청들 처리
      while (pendingQueue.length) {
        const notify = pendingQueue.shift();
        notify?.(ok);
      }

      if (ok) {
        return apiClient(originalRequest);
      } else {
        // 재발급 실패 시 로그아웃 처리
        useAuthStore.getState().signOut();
        window.location.href = '/login';
      }
    }
    const reason = error instanceof Error ? error : new Error(String(error?.message || error));
    return Promise.reject(reason);
  }
);

export default apiClient;
