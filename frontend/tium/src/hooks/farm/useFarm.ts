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
      // URL에 farmId가 있으면, 그것을 최우선으로 전역 ID로 설정
      if (args?.urlFarmId) {
        setSelectedFarmId(args.urlFarmId);
        setHasFarms(true);
        setIsLoading(false);
        return;
      }

      // 전역 스토어에 이미 farmId가 설정되어 있다면, 농장이 있다고 간주하고 종료
      if (selectedFarmId) {
        setHasFarms(true);
        setIsLoading(false);
        return;
      }

      // 위의 두 조건에 해당하지 않을 때만 API를 호출하여 대표 농장을 찾음
      try {
        const response = await getFarmListAPI();
        if (response.success && response.content.length > 0) {
          setHasFarms(true);
          const mainFarm =
            response.content.find((f: any) => f.isMain) || response.content[0];
          setSelectedFarmId(mainFarm.id); // 대표 농장을 전역 스토어에 설정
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
