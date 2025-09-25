import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useCropRefStore } from './useCropRefStore';

interface AuthState {
  refreshToken: string | null;
  isLoggedIn: boolean;
  signIn: (token?: string | null) => void;
  signOut: () => void;
  setRefreshToken: (token: string | null) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      // 기본값
      refreshToken: null,
      isLoggedIn: false,

      signIn: (token?: string | null) => {
        if (typeof token !== 'undefined') {
          set({ refreshToken: token ?? null });
        }
        set({ isLoggedIn: true });
        useCropRefStore.getState().loadCropRefs();
      },

      signOut: () => {
        set({
          refreshToken: null,
          isLoggedIn: false,
        });

        // 작물 참조 데이터 초기화
        useCropRefStore.getState().resetCropRefs();
      },

      // 리프레시 토큰 저장/삭제
      setRefreshToken: (token: string | null) => {
        set({ refreshToken: token });
      },
    }),
    {
      // storage에 저장
      name: 'auth-storage',
      // refreshToken과 isLoggedIn 모두 저장
      partialize: (state) => ({
        refreshToken: state.refreshToken,
        isLoggedIn: state.isLoggedIn,
      }),
    }
  )
);
