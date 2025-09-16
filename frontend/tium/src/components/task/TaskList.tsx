import React, { useState } from 'react';
import { useTaskList } from '../../hooks/task/useTaskList';
import { getWeekOfMonthString } from '../../utils/dateUtils';
import TaskItem from './TaskItem';

interface TaskListProps {
  cropId: number;
}

const TaskList: React.FC<TaskListProps> = ({ cropId }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const {
    tasks,
    isLoading: isTasksLoading,
    error: tasksError,
  } = useTaskList(cropId ? Number(cropId) : undefined, currentDate);

  const handlePrevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  // 로딩 및 에러 상태 처리
  if (isTasksLoading)
    return <div className='text-center'>할 일 목록을 불러오는 중...</div>;
  if (tasksError)
    return <div className='text-center text-red-500'>{tasksError}</div>;
  if (tasks.length === 0)
    return (
      <div className='text-center text-gray-500'>등록된 할 일이 없습니다.</div>
    );

  return (
    <div className='rounded-xl bg-white p-4 shadow-md'>
      {/* 주차 네비게이션 (현재는 기능 없음) */}
      <div className='mb-4 flex items-center justify-between'>
        <button
          onClick={handlePrevWeek}
          className='text-xl font-bold text-green-500'
        >
          &lt;
        </button>
        <span className='font-semibold text-gray-700'>
          {getWeekOfMonthString(currentDate)}
        </span>
        <button
          onClick={handleNextWeek}
          className='text-xl font-bold text-green-500'
        >
          &gt;
        </button>
      </div>

      {/* 할 일 아이템 목록 */}
      <div className='space-y-3'>
        {tasks.length > 0 ? (
          tasks.map((task) => <TaskItem key={task.id} task={task} />)
        ) : (
          <div className='text-center text-gray-500'>
            등록된 할 일이 없습니다.
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskList;
