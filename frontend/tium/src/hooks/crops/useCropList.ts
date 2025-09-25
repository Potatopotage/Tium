import { useState, useEffect, useMemo } from 'react';
import { getCropList } from '../../api/cropsService';
import type { UICropCardData, CropDetailData } from '../../types/crops';
import { calculateCropMetrics } from '../../utils/dateUtils';
import { useCropRefStore } from '../../store/useCropRefStore';

export const useCropList = (farmId: number | null) => {
  const [crops, setCrops] = useState<UICropCardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 작물 참조 이미지 매핑
  const {
    cropRefs,
    isLoaded: isRefLoaded,
    isLoading: isRefLoading,
    loadCropRefs,
  } = useCropRefStore();

  useEffect(() => {
    if (!isRefLoaded && !isRefLoading) {
      void loadCropRefs();
    }
  }, [isRefLoaded, isRefLoading, loadCropRefs]);

  const refIdToImageUrl = useMemo(() => {
    const map = new Map<number, string>();
    for (const ref of cropRefs) {
      if (
        ref &&
        typeof ref.id === 'number' &&
        typeof (ref as any).imageUrl === 'string'
      ) {
        map.set(ref.id, (ref as any).imageUrl as string);
      }
    }
    return map;
  }, [cropRefs]);

  useEffect(() => {
    // farmId가 없으면 API를 호출하지 않음
    if (!farmId) {
      setCrops([]);
      setIsLoading(false);
      return;
    }

    const fetchCrops = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await getCropList(farmId);
        if (response.success) {
          // 수확된 작물 필터링
          const visibleCrops = response.content.filter(
            (apiCrop: CropDetailData) => apiCrop.cropStatus !== 'HARVESTED'
          );

          // API 데이터를 UI 카드에 맞는 형태로 변환 (map)
          const transformedCrops = visibleCrops.map(
            (apiCrop: CropDetailData) => {
              const { progress } = calculateCropMetrics(
                apiCrop.plantingDate,
                apiCrop.harvestDate
              );
              const matchedImage = refIdToImageUrl.get(apiCrop.cropRefId);
              return {
                id: apiCrop.id,
                name: apiCrop.cropAlias,
                cropName: apiCrop.cropName,
                imageSrc:
                  matchedImage || `https://i.ibb.co/L5g11Sg/potato-icon.png`,
                plantedDate: apiCrop.plantingDate,
                progress: progress,
              };
            }
          );
          setCrops(transformedCrops);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError('작물 목록을 불러오는 데 실패했습니다.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCrops();
  }, [farmId, isRefLoading, isRefLoaded, refIdToImageUrl]);

  return { crops, isLoading, error };
};
