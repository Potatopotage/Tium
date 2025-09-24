import { useState, useEffect } from 'react';
import { getFarmListAPI } from '../../api/farmService';
import { useFarmStore } from '../../store/useFarmStore';

interface UseFarmArgs {
  urlFarmId?: number | null;
}

export const useFarm = (args?: UseFarmArgs) => {
  const [hasFarms, setHasFarms] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { selectedFarmId, setSelectedFarmId } = useFarmStore();

  useEffect(() => {
    const initializeFarm = async () => {
      setIsLoading(true);
      try {
        const response = await getFarmListAPI();
        if (response.success) {
          const farms: any[] = response.content ?? [];
          if (farms.length === 0) {
            setHasFarms(false);
            if (selectedFarmId !== null) {
              setSelectedFarmId(null);
            }
            return;
          }

          let nextSelectedId: number | null = null;

          // 1) URL의 farmId가 있으면 목록에서 존재 검증 후 채택
          if (args?.urlFarmId != null) {
            const match = farms.find((f: any) => f.id === args.urlFarmId);
            if (match) {
              nextSelectedId = match.id;
            }
          }

          // 2) 스토어의 selectedFarmId가 유효하면 유지
          if (nextSelectedId == null && selectedFarmId != null) {
            const match = farms.find((f: any) => f.id === selectedFarmId);
            if (match) {
              nextSelectedId = match.id;
            }
          }

          // 3) 위 조건 불충분 시 대표 농장 또는 첫 농장 선택
          if (nextSelectedId == null) {
            const mainFarm = farms.find((f: any) => f.isMain) || farms[0];
            nextSelectedId = mainFarm ? mainFarm.id : null;
          }

          setHasFarms(nextSelectedId != null);
          if (nextSelectedId !== selectedFarmId) {
            setSelectedFarmId(nextSelectedId);
          }
        } else {
          setHasFarms(false);
        }
      } catch (e) {
        console.error('농장 목록 조회 중 오류 발생:', e);
        setHasFarms(false);
      } finally {
        setIsLoading(false);
      }
    };

    initializeFarm();
  }, [args?.urlFarmId, selectedFarmId, setSelectedFarmId]);

  return { hasFarms, isLoading };
};
