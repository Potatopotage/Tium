import { useState, useEffect } from 'react';
import { getCropDetail } from '../../api/cropsService';
import type { CropDetailData } from '../../types/crops';

export const useCropDetail = (farmId?: string, cropId?: string) => {
  const [cropData, setCropData] = useState<CropDetailData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // farmId나 cropId가 없으면 API를 호출하지 않습니다.
    if (!farmId || !cropId) {
      setIsLoading(false);
      setError('잘못된 접근입니다.');
      return;
    }

    const fetchCropData = async () => {
      // 컴포넌트에 있던 로직을 그대로 가져옵니다.
      try {
        const response = await getCropDetail(Number(farmId), Number(cropId));
        if (response.success) {
          setCropData(response.content);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError('작물 정보를 불러오는 데 실패했습니다.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCropData();
  }, [farmId, cropId]);

  // 컴포넌트가 사용할 데이터와 상태를 반환합니다.
  return { cropData, isLoading, error };
};
