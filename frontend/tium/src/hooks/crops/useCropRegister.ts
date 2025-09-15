import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerCrop } from '../../api/cropsService'; // API 함수 경로는 실제 프로젝트에 맞게 수정해주세요.

// 훅에 필요한 props 타입 정의
interface UseCropRegisterFromProps {
  farmId: number;
  cropName: string;
}

export const useCropRegisterFrom = ({
  farmId,
  cropName,
}: UseCropRegisterFromProps) => {
  const navigate = useNavigate();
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

    setIsLoading(true);
    setError(null);

    try {
      const requestData = {
        cropName: cropName,
        cropNickname: nickname,
        cropStartedAt: plantingDate,
        cropEndedAt: endDate,
      };

      // API 호출
      await registerCrop(farmId, requestData);

      alert('작물이 성공적으로 등록되었습니다!');
      navigate('/');
    } catch (err) {
      console.error('작물 등록 실패:', err);
      setError('작물 등록에 실패했습니다. 다시 시도해주세요.');
      alert('작물 등록에 실패했습니다.');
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
