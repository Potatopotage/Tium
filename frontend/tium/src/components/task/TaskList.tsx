import { useState } from 'react';
import { useTaskList } from '../../hooks/task/useTaskList';
import {
  getWeekOfMonthString,
  getWeekSincePlanted,
} from '../../utils/cropUtils';
import type { UITask } from '../../types/task';
import TaskItem from './TaskItem';
import { Link } from 'react-router-dom';

interface TaskListProps {
  cropId: number;
  plantingDate: string;
  readOnly?: boolean;
}

const TaskList = ({ cropId, plantingDate, readOnly = false }: TaskListProps) => {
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

  // readOnly일 때는 no-op 핸들러로 전달하여 타입 오류 방지 및 상호작용 차단
  const safeToggle = (id: UITask['id']) => {
    if (!readOnly) toggleTask(id);
  };
  const safeTextClick = (id: UITask['id']) => {
    if (!readOnly) setEditingTaskId(id);
  };
  const safeTextUpdate = (id: UITask['id'], text: string) => {
    if (!readOnly) handleUpdateAndExitEdit(id, text);
  };
  const safeDelete = (id: UITask['id']) => {
    if (!readOnly) deleteTask(id);
  };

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
      <div className='p-0'>
        {/* 주차 네비게이션 */}
        <div className='mb-4 flex items-center justify-between'>
          <button
            onClick={handlePrevWeek}
            disabled={isPrevDisabled}
            className='bg-white text-2xl font-bold text-green-500 disabled:cursor-not-allowed disabled:text-gray-300'
          >
            &lt;
          </button>
          <span className='mt-1 font-semibold text-gray-700'>
            {getWeekOfMonthString(plantingDate, currentDate)}
          </span>
          <button
            onClick={handleNextWeek}
            className='bg-white text-2xl font-bold text-green-500'
          >
            &gt;
          </button>
        </div>

        {/* 할 일 아이템 목록 */}
        <div className='space-y-2'>
          {isTasksLoading ? (
            // 로딩 중일 때 스켈레톤 UI 표시
            <>{/* <TaskItemSkeleton /> */}</>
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
                onToggle={safeToggle}
                onTextClick={safeTextClick}
                onTextUpdate={safeTextUpdate}
                onDelete={safeDelete}
              />
            ))
          ) : (
            // 데이터가 없을 때
            readOnly ? (
              <div className='flex items-center justify-center rounded-lg bg-white p-8 text-center text-gray-500'>
                할 일이 없습니다.
              </div>
            ) : (
              <div className='flex flex-col items-center justify-center rounded-lg bg-white p-8 text-center'>
                <div className='flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100 text-yellow-400'>
                  <svg
                    className='h-8 w-8'
                    xmlns='http://www.w3.org/2000/svg'
                    width='24'
                    height='24'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  >
                    <path d='M15.09 16.05a1 1 0 0 1-1.41 1.41l-2.12-2.12a1 1 0 0 1 1.41-1.41z' />
                    <path d='M12 9a3.02 3.02 0 0 1 2.12 5.12l-2.12 2.12a1 1 0 0 1-1.41-1.41l2.12-2.12A3.02 3.02 0 0 1 12 9z' />
                    <path d='M12 2a7 7 0 0 0-7 7c0 2.22 1.21 4.16 3 5.2V17a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3v-2.8c1.79-1.04 3-2.98 3-5.2a7 7 0 0 0-7-7z' />
                    <path d='M9 21h6' />
                  </svg>
                </div>

                <h3 className='mt-4 text-lg font-semibold text-gray-800'>
                  작물을 위해 무엇을 해볼까요?
                </h3>
                <p className='mt-1 text-sm text-gray-500'>
                  AI 추천을 받거나 직접 할 일을 추가해보세요.
                </p>
                <Link
                  to='/ai-recommend'
                  className='mt-4 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 underline transition-colors hover:bg-gray-50'
                >
                  추천 할 일 보러가기
                </Link>
              </div>
            )
          )}
        </div>
      </div>

      {!readOnly && (
        <button
          aria-label='할 일 추가'
          onClick={() => {
            const newTaskId = addTask();
            setEditingTaskId(newTaskId);
          }}
          className='fixed bottom-24 right-6 inline-flex h-14 w-14 appearance-none items-center justify-center rounded-full bg-[#8ECC2C] p-0 leading-none text-white shadow-lg transition-colors hover:bg-[#7CBF2A] focus:outline-none focus:ring-2 focus:ring-[#8ECC2C]/40 focus:ring-offset-2'
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='28'
            height='28'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2.5'
            strokeLinecap='round'
            strokeLinejoin='round'
            aria-hidden='true'
            focusable='false'
          >
            <line x1='12' y1='5' x2='12' y2='19' />
            <line x1='5' y1='12' x2='19' y2='12' />
          </svg>
        </button>
      )}
    </>
  );
};

export default TaskList;
