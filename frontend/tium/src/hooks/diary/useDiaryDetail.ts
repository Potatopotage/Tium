import { useState, useEffect } from 'react';
import { getDiaryDetail } from '../../api/diaryService';
import type { DiaryDetailResponse } from '../../types/diary';
import { useToast } from '../common/useToast';

interface UseDiaryDetailProps {
  cropId: number;
  diaryId: number;
  isOpen: boolean;
}

export const useDiaryDetail = ({ cropId, diaryId, isOpen }: UseDiaryDetailProps) => {
  const [diary, setDiary] = useState<DiaryDetailResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { showError } = useToast();

  // 일지 상세 조회
  const fetchDiaryDetail = async () => {
    try {
      setIsLoading(true);
      const response = await getDiaryDetail(cropId, diaryId);
      if (response.success) {
        setDiary(response.content);
      } else {
        showError('일지를 불러오는데 실패했습니다.');
      }
    } catch (error) {
      console.error('일지 상세 조회 실패:', error);
      showError('일지를 불러오는데 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && diaryId) {
      fetchDiaryDetail();
    }
  }, [isOpen, diaryId]);

  return {
    diary,
    isLoading,
    fetchDiaryDetail,
  };
};
