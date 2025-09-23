import { useState, useCallback } from 'react';
import { deleteFarmAPI } from '../../api/farmService';
import { useToast } from '../common/useToast';

export const useFarmDelete = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { showSuccess, showError } = useToast();

  const deleteFarm = useCallback(async (farmId: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await deleteFarmAPI(farmId);
      if (res.success) {
        showSuccess('농장이 삭제되었습니다.');
        return { success: true } as const;
      }
      const message = res.message || '농장 삭제에 실패했습니다.';
      showError(message);
      return { success: false, message } as const;
    } catch (_) {
      const message = '농장 삭제 중 오류가 발생했습니다.';
      showError(message);
      setError(message);
      return { success: false, message } as const;
    } finally {
      setIsLoading(false);
    }
  }, [showSuccess, showError]);

  return { isLoading, error, deleteFarm };
};


