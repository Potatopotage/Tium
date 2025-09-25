import { useNavigate } from 'react-router-dom';
import TaskAdvice from '../../components/advice/TaskAdvice';
import CropAdviceCard from '../../components/advice/CropsAdvice';
import { useTaskListManager } from '../../hooks/task/useTaskList';
import type { CropDetailData } from '../../types/crops';
import type { AITask } from '../../types/task';
import CenterLayout from '../../layout/CenterLayout';
import { useFarm } from '../../hooks/farm/useFarm';
import InitialFarm from '../../components/farm/InitialFarm';

const IndexPage = () => {
  const navigate = useNavigate();

  const { hasFarms, isLoading } = useFarm();

  const { addTaskFromRecommendation } = useTaskListManager();

  // 할 일 추가 버튼 핸들러
  const handleAddTask = (task: AITask, crop: CropDetailData) => {
    addTaskFromRecommendation(crop.id, crop.plantingDate, task.title);
  };

  // 작물 추천 카드 클릭 핸들러
  const handleRecommendClick = () => {
    navigate('/crops-survey');
  };

  // 로딩 중일 때는 로딩 표시
  if (isLoading) {
    return (
      <CenterLayout>
        <div className='flex items-center justify-center'>
          <div>농장 정보를 불러오는 중...</div>
        </div>
      </CenterLayout>
    );
  }

  // 농장이 없을 때 InitialFarm 컴포넌트 렌더링
  if (!hasFarms) {
    return (
      <CenterLayout>
        <div className='flex items-center justify-center'>
          <InitialFarm />
        </div>
      </CenterLayout>
    );
  }

  return (
    <CenterLayout>
      <div className='flex flex-col items-center space-y-3 py-2'>
        <CropAdviceCard onRecommendClick={handleRecommendClick} />
        <TaskAdvice onAddClick={handleAddTask} />
      </div>
    </CenterLayout>
  );
};

export default IndexPage;
