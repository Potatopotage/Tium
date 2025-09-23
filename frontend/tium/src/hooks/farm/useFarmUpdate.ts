import { useState, useCallback } from 'react';
import { changeMainFarmAPI, updateFarmAPI } from '../../api/farmService';
import type { UpdateFarmRequest } from '../../types/farm';

interface UseFarmUpdateArgs {
  readonly farmId: number;
  readonly originalIsMain: boolean;
  readonly originalLatitude: number;
  readonly originalLongitude: number;
}

interface UpdatePayload {
  readonly nickname: string;
  readonly address: string;
  readonly isMain: boolean;
  readonly startDate?: string;
  readonly endDate?: string;
}

export const useFarmUpdate = ({
  farmId,
  originalIsMain,
  originalLatitude,
  originalLongitude,
}: UseFarmUpdateArgs) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateFarm = useCallback(
    async (payload: UpdatePayload) => {
      setIsLoading(true);
      setError(null);
      try {
        const requestBody: UpdateFarmRequest = {
          latitude: originalLatitude,
          longitude: originalLongitude,
          address: payload.address,
          nickname: payload.nickname,
          startDate: payload.startDate,
          endDate: payload.endDate,
        };

        const updateRes = await updateFarmAPI(farmId, requestBody);
        if (!updateRes.success) {
          throw new Error(updateRes.message || '농장 수정에 실패했습니다.');
        }

        // 대표 체크 && 기존 대표가 아니면 대표 변경 추가 호출
        if (payload.isMain && !originalIsMain) {
          const mainRes = await changeMainFarmAPI(farmId);
          if (!mainRes.success) {
            throw new Error(
              mainRes.message || '대표 농장 변경에 실패했습니다.'
            );
          }
        }

        return { success: true } as const;
      } catch (e) {
        const msg =
          e instanceof Error ? e.message : '수정 처리 중 오류가 발생했습니다.';
        setError(msg);
        return { success: false, message: msg } as const;
      } finally {
        setIsLoading(false);
      }
    },
    [farmId, originalIsMain, originalLatitude, originalLongitude]
  );

  return { isLoading, error, updateFarm };
};
