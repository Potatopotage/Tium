import { useState, useEffect } from 'react';
import { useFarmStore } from '../../store/useFarmStore';
import { getCropList } from '../../api/cropsService';
// import { getRecommendedTasks } from '../../api/taskService';
import type { CropDetailData } from '../../types/crops';
import type { AITask } from '../../types/task';

// Mock 데이터 (실제 API를 호출하지 않을 때 사용)
const MOCK_AI_TASKS: { [key: number]: AITask[] } = {
  1: [
    {
      id: 101,
      title: '감자 잎 상태 확인',
      description: '잎이 노랗게 변하는지 확인하세요.',
    },
    {
      id: 102,
      title: '북주기 실행',
      description: '감자 줄기 주변에 흙을 덮어주세요.',
    },
  ],
  2: [
    {
      id: 201,
      title: '토마토 곁순 제거',
      description: '원줄기와 잎 사이의 곁순을 제거해주세요.',
    },
  ],
  15: [
    {
      id: 201,
      title: '토마토 곁순 제거',
      description: '원줄기와 잎 사이의 곁순을 제거해주세요.',
    },
  ],
};

export const useTaskAdvice = () => {
  const { selectedFarmId } = useFarmStore();

  const [myCrops, setMyCrops] = useState<CropDetailData[]>([]);
  const [selectedCrop, setSelectedCrop] = useState<CropDetailData | null>(null);
  const [recommendedTasks, setRecommendedTasks] = useState<AITask[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 1. 선택된 농장의 작물 목록을 불러옵니다.
  useEffect(() => {
    if (!selectedFarmId) {
      setIsLoading(false);
      setMyCrops([]);
      return;
    }

    const fetchMyCrops = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await getCropList(selectedFarmId);
        if (response.success) {
          const activeCrops = response.content.filter(
            (crop) => crop.cropStatus !== 'HARVESTED'
          );

          activeCrops.sort((a, b) => a.cropName.localeCompare(b.cropName));

          setMyCrops(activeCrops);
        } else {
          throw new Error(response.message);
        }
      } catch (e: any) {
        setError(e.message || '데이터를 불러오는데 실패했습니다.');
        setMyCrops([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMyCrops();
  }, [selectedFarmId]);

  const handleSelectCrop = (crop: CropDetailData) => {
    setSelectedCrop(crop);
    setIsLoading(true);
    setError(null);

    /*
    // --- 💥 나중에 실제 API를 사용할 때 아래 코드로 교체하세요. 💥 ---
    try {
      // API에 보낼 userData를 구성합니다. (날씨 정보 제외)
      const requestData: TaskRecommendationRequest = {
        userData: {
          plantingDate: crop.plantingDate,
          week: getWeekSincePlanted(crop.plantingDate, new Date()),
        }
      };

      const response = await getRecommendedTasks(crop.id, requestData);
      if (response.isSuccess) {
        setRecommendedTasks(response.content);
      } else {
        throw new Error(response.message);
      }
    } catch (e: any) {
      setError(e.message || `${crop.cropAlias}의 추천 할 일을 가져오는데 실패했습니다.`);
    } finally {
      setIsLoading(false);
    }
    */

    // --- 현재 Mock 데이터를 사용하는 로직 ---
    setTimeout(() => {
      const mockTasks = MOCK_AI_TASKS[crop.id] || [];
      setRecommendedTasks(mockTasks);
      setIsLoading(false);
    }, 500);
  };

  const handleBackToSelection = () => {
    setSelectedCrop(null);
    setRecommendedTasks([]);
  };

  return {
    myCrops,
    selectedCrop,
    recommendedTasks,
    isLoading,
    error,
    handleSelectCrop,
    handleBackToSelection,
  };
};
