import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  refreshToken: string | null;
  isLoggedIn: boolean;
  signIn: (refreshToken: string) => void;
  signOut: () => void;
  setRefreshToken: (token: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      // 기본값
      refreshToken: null,
      isLoggedIn: false,

      // 로그인 시 refreshToken 저장
      signIn: (refreshToken: string) => {
        set({
          refreshToken: refreshToken,
          isLoggedIn: true,
        });
      },

      // 로그아웃 시 모든 인증 정보 지우기
      signOut: () => {
        set({
          refreshToken: null,
          isLoggedIn: false,
        });
      },

      // 리프레시 토큰 새로 발급 시 token을 받아 refreshToken 값으로 저장
      setRefreshToken: (token: string) => {
        set({ refreshToken: token });
      },

      // 모든 인증 정보 초기화
      clearAuth: () => {
        set({
          refreshToken: null,
          isLoggedIn: false,
        });
      },
    }),
    {
      // storage에 저장
      name: 'auth-storage',
      // refreshToken만 저장
      partialize: (state) => ({
        refreshToken: state.refreshToken,
      }),
    }
  )
);
