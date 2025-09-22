import { useState, useEffect } from 'react';
import { getCropList } from '../../api/cropsService';
import type { UICropCardData } from '../../types/crops';
import type { CropDetailData } from '../../types/crops';
import { calculateCropMetrics } from '../../utils/dateUtils';

export const useCropList = (farmId: number | null) => {
  const [crops, setCrops] = useState<UICropCardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
              return {
                id: apiCrop.id,
                name: apiCrop.cropAlias,
                // TODO: 실제 작물 이미지 경로를 cropSpecies 등을 이용해 매핑해야 합니다.
                imageSrc: `https://i.ibb.co/L5g11Sg/potato-icon.png`,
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
  }, [farmId]); // farmId가 바뀔 때마다 다시 데이터를 가져옴

  return { crops, isLoading, error };
};
