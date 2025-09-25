import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { recommendCrop } from '../../api/cropsService';
import type { SurveyAnswers } from '../../types/survey';
import { useToast } from '../common/useToast';
import { useFarmStore } from '../../store/useFarmStore';

export const useSubmitSurvey = () => {
  const navigate = useNavigate();
  const { showError } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const { selectedFarmId } = useFarmStore();

  const submit = async (answers: SurveyAnswers) => {
    if (!selectedFarmId) {
      showError('농장 ID가 올바르지 않아 추천을 요청할 수 없습니다.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await recommendCrop(selectedFarmId, answers);

      if (response.success) {
        navigate('/crop-survey/results', {
          state: {
            results: response.content.cropRecommends,
            surveyId: response.content.surveyId,
          },
        });
      } else {
        showError(response.message || '추천에 실패했습니다.');
      }
    } catch (err) {
      showError('오류가 발생했습니다. 다시 시도해주세요.');
      console.error('설문 제출 오류:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return { submit, isLoading };
};
