import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface FarmState {
  selectedFarmId: number | null;
  setSelectedFarmId: (farmId: number | null) => void;
  resetFarm: () => void;
}

export const useFarmStore = create<FarmState>()(
  persist(
    (set) => ({
      // 기본값
      selectedFarmId: null,

      setSelectedFarmId: (farmId) => set({ selectedFarmId: farmId }),
      resetFarm: () => set({ selectedFarmId: null }),
    }),
    {
      name: 'farm-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
