import { useState, useEffect } from 'react';
import { useFarmStore } from '../../store/useFarmStore';
import { getCropList } from '../../api/cropsService';
import { getRecommendedTasks } from '../../api/taskService';
import type { CropDetailData } from '../../types/crops';
import type { AITask } from '../../types/task';

export const useTaskAdvice = () => {
  const { selectedFarmId } = useFarmStore();

  const [myCrops, setMyCrops] = useState<CropDetailData[]>([]);
  const [selectedCrop, setSelectedCrop] = useState<CropDetailData | null>(null);
  const [recommendedTasks, setRecommendedTasks] = useState<AITask[]>([]);
  const [optimisticallyAdded, setOptimisticallyAdded] = useState<Set<string>>(new Set());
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
    setOptimisticallyAdded(new Set());
    setIsLoading(true);
    setError(null);

    const fetchRecommendations = async () => {
      try {
        // 빈 userData로 요청
        const response = await getRecommendedTasks(crop.id, { userData: {} });
        if (response.success) {
          const items = response.content?.recommendedContents ?? [];
          const mapped: AITask[] = items.map((item, index) => ({
            id: index,
            title: item.task,
            description: item.comment,
            added: item.added || optimisticallyAdded.has(item.task),
          }));
          setRecommendedTasks(mapped);
        } else {
          throw new Error(response.message);
        }
      } catch (e: any) {
        setError(
          e?.message ||
            `${crop.cropAlias}의 추천 할 일을 가져오는데 실패했습니다.`
        );
        setRecommendedTasks([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecommendations();
  };

  const handleBackToSelection = () => {
    setSelectedCrop(null);
    setRecommendedTasks([]);
    setOptimisticallyAdded(new Set());
  };

  const markRecommendedAsAdded = (taskText: string) => {
    setRecommendedTasks((prev) =>
      prev.map((t) => (t.title === taskText ? { ...t, added: true } : t))
    );
    setOptimisticallyAdded((prev) => {
      const next = new Set(prev);
      next.add(taskText);
      return next;
    });
  };

  return {
    myCrops,
    selectedCrop,
    recommendedTasks,
    isLoading,
    error,
    handleSelectCrop,
    handleBackToSelection,
    markRecommendedAsAdded,
  };
};
