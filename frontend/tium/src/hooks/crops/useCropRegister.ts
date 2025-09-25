import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { registerCrop } from '../../api/cropsService';
import { useToast } from '../common/useToast';
import type { RegisterCropRequest } from '../../types/crops';

// 훅에 필요한 props 타입 정의
interface UseCropRegisterFromProps {
  farmId: number;
  surveyId?: number;
  // cropName: string;
}

export const useCropRegisterFrom = ({
  farmId,
  surveyId,
}: UseCropRegisterFromProps) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showSuccess, showError } = useToast();
  const [cropDetails, setCropDetails] = useState({
    plantingDate: '',
    endDate: '',
    nickname: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { plantingDate, endDate, nickname } = cropDetails;

  // 모든 필드가 채워졌는지 확인 (종료 날짜 포함)
  const isFormValid = plantingDate !== '' && endDate !== '' && nickname !== '';

  // 입력 변경 핸들러
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setCropDetails((prev) => ({ ...prev, [id]: value }));
  };

  // 폼 제출 핸들러
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    const planting = new Date(cropDetails.plantingDate);
    const harvest = new Date(cropDetails.endDate);

    if (harvest < planting) {
      showError('수확 예정일은 심은 날짜보다 빠를 수 없습니다.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const cropRefId = searchParams.get('cropRefId');
      if (!cropRefId) {
        throw new Error('작물 참조 ID가 없습니다.');
      }

      const requestData: RegisterCropRequest = {
        plantingDate: cropDetails.plantingDate,
        harvestDate: cropDetails.endDate,
        cropStatus: 'PROGRESS',
        cropAlias: cropDetails.nickname,
        cropRefId: cropRefId,
        ...(surveyId ? { surveyId } : {}),
      };

      // API 호출
      await registerCrop(farmId, requestData);

      showSuccess('작물이 성공적으로 등록되었습니다!');
      navigate('/');
    } catch (err) {
      console.error('작물 등록 실패:', err);
      setError('작물 등록에 실패했습니다. 다시 시도해주세요.');
      showError('작물 등록에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    cropDetails,
    isFormValid,
    isLoading,
    error,
    handleChange,
    handleSubmit,
  };
};
