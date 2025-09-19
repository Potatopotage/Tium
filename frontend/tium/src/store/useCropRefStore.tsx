import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CropRefItem } from '../types/crops';
import { getCropRefs } from '../api/cropsService';

interface CropRefState {
  cropRefs: CropRefItem[];
  isLoading: boolean;
  error: string | null;
  isLoaded: boolean;
  loadCropRefs: () => Promise<void>;
  resetCropRefs: () => void;
}

export const useCropRefStore = create<CropRefState>()(
  persist(
    (set, get) => ({
      // 기본값
      cropRefs: [],
      isLoading: false,
      error: null,
      isLoaded: false,

      loadCropRefs: async () => {
        const { isLoaded, isLoading } = get();

        // 중복호출 방지
        if (isLoaded || isLoading) {
          console.log(
            '🌱 작물 참조 데이터가 이미 로딩되어 있습니다. (isLoaded:',
            isLoaded,
            ', isLoading:',
            isLoading,
            ')'
          );
          return;
        }

        console.log('🌱 작물 참조 데이터 로딩 시작...');
        set({ isLoading: true, error: null });

        try {
          // API 호출
          const response = await getCropRefs();

          if (response.success && response.content) {
            // 메모리 스토어 업데이트
            set({
              cropRefs: response.content,
              isLoading: false,
              error: null,
              isLoaded: true,
            });
          } else {
            console.error('작물 참조 데이터 로딩 실패:', response.message);
            set({
              error:
                response.message ||
                '작물 참조 데이터를 불러오는데 실패했습니다.',
              isLoading: false,
            });
          }
        } catch (error) {
          console.error('작물 참조 데이터 로딩 중 오류 발생:', error);
          set({
            error: '작물 참조 데이터를 불러오는 중 오류가 발생했습니다.',
            isLoading: false,
          });
        }
      },

      // 작물 참조 데이터 초기화 (로그아웃 시 사용)
      resetCropRefs: () => {
        set({
          cropRefs: [],
          isLoading: false,
          error: null,
          isLoaded: false,
        });
      },
    }),
    // 로컬 스토리지 저장
    {
      name: 'crop-ref-storage',
      partialize: (state) => ({
        cropRefs: state.cropRefs,
        isLoaded: state.isLoaded,
      }),
    }
  )
);
