import { create } from 'zustand';

interface FarmState {
  selectedFarmId: number | null;
  setSelectedFarmId: (farmId: number | null) => void;
  resetFarm: () => void;
}

export const useFarmStore = create<FarmState>((set) => ({
  // 기본값
  selectedFarmId: null,

  setSelectedFarmId: (farmId) => set({ selectedFarmId: farmId }),
  resetFarm: () => set({ selectedFarmId: null }),
}));
