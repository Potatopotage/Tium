import { useState } from 'react';
import { getFarmListAPI, getFarmAPI } from '../../api/farmService';
import type { GetFarmItem } from '../../types/farm';

// 훅 반환 타입
interface UseFarmReturn {
  isFarm: boolean; // 농장 존재 여부
  isLoading: boolean;
  mainFarmId: number | null; // 메인 농장
  effectiveFarmId: number | null; // 렌더링 할 농장
  error?: string;
  getFarmStatus: (args?: { urlFarmId?: number | null }) => Promise<{
    isFarm: boolean;
    mainFarmId: number | null;
    effectiveFarmId: number | null;
  }>;
  getFarm: (farmId: number) => Promise<GetFarmItem | null>;
}

export const useFarm = (): UseFarmReturn => {
  const [isFarm, setIsFarm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mainFarmId, setMainFarmId] = useState<number | null>(null);
  const [effectiveFarmId, setEffectiveFarmId] = useState<number | null>(null);
  const [error, setError] = useState<string | undefined>();

  const getFarmStatus = async (args?: {
    urlFarmId?: number | null;
  }): Promise<{
    isFarm: boolean;
    mainFarmId: number | null;
    effectiveFarmId: number | null;
  }> => {
    setIsLoading(true);
    setError(undefined);

    try {
      // URL farmId가 있으면 바로 사용
      if (args?.urlFarmId != null) {
        setIsFarm(true);
        setEffectiveFarmId(args.urlFarmId);
        // 즉시 분기에서도 로딩 종료 보장
        setIsLoading(false);
        return { isFarm: true, mainFarmId, effectiveFarmId: args.urlFarmId };
      }

      // 없으면 리스트 호출해서 대표 농장 결정
      const response = await getFarmListAPI();
      if (response.success && response.content) {
        // 농장이 하나 이상 있는 경우
        const hasFarms = response.content.length > 0;
        // 메인 농장 조회
        const main = hasFarms
          ? response.content.find((f: any) => f.isMain)
          : null;

        // 상태 갱신
        setIsFarm(hasFarms);
        // 메인 농장이 있다면 갱신, 없다면 null 할당
        const newMainId = main ? Number(main.id) : null;
        setMainFarmId(newMainId);

        // 렌더링 할 농장 갱신
        const newEffective = newMainId;
        setEffectiveFarmId(newEffective);
        return {
          isFarm: hasFarms,
          mainFarmId: newMainId,
          effectiveFarmId: newEffective,
        };
      }

      console.warn(
        '농장 목록 조회 실패:',
        response.message || '알 수 없는 오류'
      );
      setIsFarm(false);
      setMainFarmId(null);
      setEffectiveFarmId(null);
      setError(response.message || '농장 목록 조회 실패');
      return { isFarm: false, mainFarmId: null, effectiveFarmId: null };
    } catch (e) {
      console.error('농장 목록 조회 중 오류 발생:', e);
      setIsFarm(false);
      setMainFarmId(null);
      setEffectiveFarmId(null);
      setError('네트워크 오류');
      return { isFarm: false, mainFarmId: null, effectiveFarmId: null };
    } finally {
      setIsLoading(false);
    }
  };

  // 농장 상세 조회 API 호출
  const getFarm = async (farmId: number): Promise<GetFarmItem | null> => {
    setIsLoading(true);
    setError(undefined);

    try {
      const response = await getFarmAPI(farmId);

      if (response.success && response.content) {
        return response.content;
      }

      console.warn(
        '농장 상세 조회 실패:',
        response.message || '알 수 없는 오류'
      );
      setError(response.message || '농장 상세 조회 실패');
      return null;
    } catch (e) {
      console.error('농장 상세 조회 중 오류 발생:', e);
      setError('네트워크 오류');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isFarm,
    isLoading,
    mainFarmId,
    effectiveFarmId,
    error,
    getFarmStatus,
    getFarm,
  };
};
