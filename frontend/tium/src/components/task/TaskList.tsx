import { useState } from 'react';
import { useTaskList } from '../../hooks/task/useTaskList';
import {
  getWeekOfMonthString,
  getWeekSincePlanted,
} from '../../utils/cropUtils';
import type { UITask } from '../../types/task';
import TaskItem from './TaskItem';
import TaskItemSkeleton from './TaskItemSkeleton';

interface TaskListProps {
  cropId: number;
  plantingDate: string;
}

const TaskList = ({ cropId, plantingDate }: TaskListProps) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const weekNumber = getWeekSincePlanted(plantingDate, currentDate);
  const isPrevDisabled = weekNumber <= 0;

  const [editingTaskId, setEditingTaskId] = useState<UITask['id'] | null>(null);

  const {
    tasks,
    isLoading: isTasksLoading,
    error: tasksError,
    toggleTask,
    addTask,
    updateTaskText,
    deleteTask,
  } = useTaskList(
    cropId ? Number(cropId) : undefined,
    currentDate,
    plantingDate
  );

  const handleUpdateAndExitEdit = (id: UITask['id'], text: string) => {
    updateTaskText(id, text);
    setEditingTaskId(null);
  };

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

  return (
    <>
      <div className='rounded-xl bg-white p-4 shadow-md'>
        {/* 주차 네비게이션 */}
        <div className='mb-4 flex items-center justify-between'>
          <button
            onClick={handlePrevWeek}
            disabled={isPrevDisabled}
            className='text-xl font-bold text-green-500 disabled:cursor-not-allowed disabled:text-gray-300'
          >
            &lt;
          </button>
          <span className='font-semibold text-gray-700'>
            {getWeekOfMonthString(plantingDate, currentDate)}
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
          {isTasksLoading ? (
            // 로딩 중일 때 스켈레톤 UI 표시
            <>
              <TaskItemSkeleton />
            </>
          ) : tasksError ? (
            // 에러 발생 시
            <div className='text-center text-red-500'>{tasksError}</div>
          ) : tasks.length > 0 ? (
            // 데이터가 있을 때
            tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                isEditing={editingTaskId === task.id}
                onToggle={toggleTask}
                onTextClick={() => setEditingTaskId(task.id)}
                onTextUpdate={handleUpdateAndExitEdit}
                onDelete={deleteTask}
              />
            ))
          ) : (
            // 데이터가 없을 때
            <div className='flex h-48 items-center justify-center text-center text-gray-500'>
              등록된 할 일이 없습니다.
            </div>
          )}
        </div>
      </div>

      <button
        onClick={() => {
          const newTaskId = addTask();
          setEditingTaskId(newTaskId);
        }}
        className='fixed bottom-24 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#8ECC2C] text-4xl text-white shadow-lg'
      >
        +
      </button>
    </>
  );
};

export default TaskList;
