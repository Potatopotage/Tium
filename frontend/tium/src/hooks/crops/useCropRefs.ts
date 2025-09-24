import { useCropRefStore } from '../../store/useCropRefStore';
import type { CropRefItem } from '../../types/crops';

interface UseCropRefReturn {
  cropRefs: CropRefItem[];
  isLoading: boolean;
  error: string | null;
  isLoaded: boolean;
  handleCropRefs: () => Promise<void>;
}

export const useCropRef = (): UseCropRefReturn => {
  const { cropRefs, isLoading, error, isLoaded, loadCropRefs } =
    useCropRefStore();

  // API 호출
  const handleCropRefs = async () => {
    await loadCropRefs();
  };

  return {
    cropRefs,
    isLoading,
    error,
    isLoaded,
    handleCropRefs,
  };
};
