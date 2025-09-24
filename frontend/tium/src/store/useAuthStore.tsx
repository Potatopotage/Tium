import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useCropRefStore } from './useCropRefStore';

interface AuthState {
  // refreshToken: string | null;
  isLoggedIn: boolean;
  // signIn: (refreshToken: string) => void;
  signIn: () => void;
  signOut: () => void;
  // setRefreshToken: (token: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      // 기본값
      // refreshToken: null,
      isLoggedIn: false,

      signIn: () => {
        set({ isLoggedIn: true });
        useCropRefStore.getState().loadCropRefs();
      },

      // signIn: (refreshToken: string) => {
      //   set({
      //     refreshToken: refreshToken,
      //     isLoggedIn: true,
      //   });

      //   // 작물 참조 데이터 로딩
      //   useCropRefStore.getState().loadCropRefs();
      // },

      // 로그아웃 시 모든 인증 정보 지우기
      signOut: () => {
        console.log('🔐 로그아웃 - 작물 참조 데이터 초기화');
        set({
          // refreshToken: null,
          isLoggedIn: false,
        });

        // 작물 참조 데이터 초기화
        useCropRefStore.getState().resetCropRefs();
      },

      // // 리프레시 토큰 새로 발급 시 token을 받아 refreshToken 값으로 저장
      // setRefreshToken: (token: string) => {
      //   set({ refreshToken: token });
      // },
    }),
    {
      // storage에 저장
      name: 'auth-storage',
      // refreshToken과 isLoggedIn 모두 저장
      partialize: (state) => ({
        // refreshToken: state.refreshToken,
        isLoggedIn: state.isLoggedIn,
      }),
    }
  )
);
