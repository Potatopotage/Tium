import React from 'react';
import type { UITask } from '../../types/task';

interface TodoItemProps {
  task: UITask;
}

const TaskItem: React.FC<TodoItemProps> = ({ task }) => {
  return (
    <div key={task.id} className='flex items-center rounded-lg bg-gray-50 p-3'>
      <div
        className={`flex h-6 w-6 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border-2 ${
          task.completed ? 'border-green-500 bg-green-500' : 'border-gray-300'
        }`}
      >
        {task.completed && (
          <svg
            className='h-4 w-4 text-white'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='3'
              d='M5 13l4 4L19 7'
            ></path>
          </svg>
        )}
      </div>
      <span
        className={`ml-3 ${
          task.completed ? 'text-gray-400 line-through' : 'text-gray-800'
        }`}
      >
        {task.text}
      </span>
    </div>
  );
};

export default TaskItem;
