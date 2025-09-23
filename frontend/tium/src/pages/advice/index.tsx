import { useNavigate } from 'react-router-dom';
import TaskAdvice from '../../components/advice/TaskAdvice';
import CropAdviceCard from '../../components/advice/CropsAdvice';
import { useTaskListManager } from '../../hooks/task/useTaskList';
import type { CropDetailData } from '../../types/crops';
import type { AITask } from '../../types/task';

const IndexPage = () => {
  const navigate = useNavigate();

  const { addTaskFromRecommendation } = useTaskListManager();

  // 할 일 추가 버튼 핸들러
  const handleAddTask = (task: AITask, crop: CropDetailData) => {
    addTaskFromRecommendation(crop.id, crop.plantingDate, task.title);
  };

  // 작물 추천 카드 클릭 핸들러
  const handleRecommendClick = () => {
    navigate('/crops-survey');
  };

  return (
    <div className='flex flex-col items-center space-y-6 p-4'>
      <CropAdviceCard onRecommendClick={handleRecommendClick} />
      <TaskAdvice onAddClick={handleAddTask} />
    </div>
  );
};

export default IndexPage;
