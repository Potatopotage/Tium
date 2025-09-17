import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskAdvice from '../../components/advice/TaskAdvice';
import CropAdviceCard from '../../components/advice/CropsAdvice';
import { useToast } from '../../hooks/common/useToast';

const IndexPage = () => {
  const navigate = useNavigate();
  const { showSuccess } = useToast();

  // 전체 할 일 목록
  const allTasks = [
    {
      id: 1,
      priority: '중요',
      title: '감자 잎 상태 확인',
      description: '감자 잎이 노랗게 변하고 있는지 확인해보세요.',
      crop: '감자',
    },
    {
      id: 2,
      priority: '보통',
      title: '토마토 물 주기',
      description: '토마토의 흙이 말랐는지 확인하고 물을 주세요.',
      crop: '토마토',
    },
    {
      id: 3,
      priority: '중요',
      title: '병충해 방제',
      description: '작물에 해로운 벌레가 있는지 꼼꼼하게 살펴보세요.',
      crop: '감자',
    },
    {
      id: 4,
      priority: '보통',
      title: '토마토 지지대 점검',
      description: '토마토가 자라면서 지지대가 필요할 수 있습니다.',
      crop: '토마토',
    },
    {
      id: 5,
      priority: '중요',
      title: '상추 간격 조절',
      description: '상추가 너무 빽빽하게 자라고 있다면 솎아내세요.',
      crop: '상추',
    },
  ];

  // 작물 종류 목록
  const crops = ['전체', ...new Set(allTasks.map((task) => task.crop))];
  const [currentCropIndex, setCurrentCropIndex] = useState(0);

  // 현재 선택된 작물에 따라 필터링된 할 일 목록
  const filteredTasks =
    crops[currentCropIndex] === '전체'
      ? allTasks
      : allTasks.filter((task) => task.crop === crops[currentCropIndex]);

  // 이전 작물로 이동
  const handlePreviousCrop = () => {
    setCurrentCropIndex((prevIndex) =>
      prevIndex === 0 ? crops.length - 1 : prevIndex - 1
    );
  };

  // 다음 작물로 이동
  const handleNextCrop = () => {
    setCurrentCropIndex((prevIndex) =>
      prevIndex === crops.length - 1 ? 0 : prevIndex + 1
    );
  };

  // 할 일 추가 버튼 핸들러
  const handleAddTask = (taskId: number) => {
    showSuccess(`Task ID ${taskId}가 추가되었습니다!`);
  };

  // --- 작물 추천 카드 관련 로직 ---
  const handleRecommendClick = () => {
    navigate('/crops-survey');
  };

  return (
    <div className='flex flex-col items-center space-y-6 p-4'>
      <CropAdviceCard onRecommendClick={handleRecommendClick} />
      <TaskAdvice
        tasks={filteredTasks}
        onAddClick={handleAddTask}
        currentCrop={crops[currentCropIndex]}
        onPreviousCrop={handlePreviousCrop}
        onNextCrop={handleNextCrop}
      />
    </div>
  );
};

export default IndexPage;
