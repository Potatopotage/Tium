import { useState, useEffect } from 'react';
import { getFarmAPI } from '../../api/farmService';
import type { GetFarmItem } from '../../types/farm';

export const useFarmDetail = (farmId: number | null) => {
  const [farmDetail, setFarmDetail] = useState<GetFarmItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // farmId가 없으면 API를 호출하지 않음
    if (farmId === null) {
      setIsLoading(false);
      setFarmDetail(null);
      return;
    }

    const fetchFarmDetail = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await getFarmAPI(farmId);
        if (response.success) {
          setFarmDetail(response.content);
        } else {
          setError(response.message || '농장 정보를 불러오는 데 실패했습니다.');
        }
      } catch (e) {
        console.error('농장 상세 정보 조회 중 오류 발생:', e);
        setError('네트워크 오류가 발생했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchFarmDetail();
  }, [farmId]); // farmId가 변경될 때마다 다시 데이터를 가져옴

  return { farmDetail, isLoading, error };
};
