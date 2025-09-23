import { useNavigate } from 'react-router-dom';
import { updateCropStatus } from '../../api/cropService';
import { useToast } from '../common/useToast';

export const useCropHarvest = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();

  const harvestCrop = async (farmId: number, cropId: number) => {
    try {
      const response = await updateCropStatus(farmId, cropId, 'HARVESTED');
      
      if (response.success) {
        // 수확 성공 시 토스트 메시지 표시
        showSuccess('작물이 성공적으로 수확되었습니다! 🎉');
        
        // 농장 홈으로 이동
        navigate(`/?farmId=${farmId}`);
        return true;
      } else {
        showError('수확 처리 중 오류가 발생했습니다.');
        return false;
      }
    } catch (error) {
      console.error('수확 API 호출 실패:', error);
      showError('수확 처리 중 오류가 발생했습니다.');
      return false;
    }
  };

  return { harvestCrop };
};
