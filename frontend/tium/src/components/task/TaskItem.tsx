import { useState, useEffect, useRef } from 'react';
import type { UITask } from '../../types/task';

interface TodoItemProps {
  task: UITask;
  isEditing: boolean;
  onToggle: (id: UITask['id']) => void;
  onTextClick: (id: UITask['id']) => void;
  onTextUpdate: (id: UITask['id'], text: string) => void;
  onDelete: (id: UITask['id']) => void;
}

const TaskItem = ({
  task,
  isEditing,
  onToggle,
  onTextClick,
  onTextUpdate,
  onDelete,
}: TodoItemProps) => {
  const [editText, setEditText] = useState(task.text);
  const inputRef = useRef<HTMLInputElement>(null);

  // 편집 모드로 전환되면 자동으로 input에 포커스
  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
    }
  }, [isEditing]);

  const handleUpdate = () => {
    if (editText.trim() === '') {
      onDelete(task.id);
    } else if (editText !== task.text) {
      onTextUpdate(task.id, editText);
    }
  };

  return (
    <div
      key={task.id}
      className='flex items-center space-x-3 rounded-md bg-gray-50 p-3'
    >
      <div
        onClick={() => onToggle(task.id)}
        className={`flex h-6 w-6 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border-2 ${
          task.checked ? 'border-green-500 bg-green-500' : 'border-gray-300'
        }`}
      >
        {task.checked && (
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

      {/* 텍스트 또는 입력창 */}
      {isEditing ? (
        <input
          ref={inputRef}
          type='text'
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleUpdate}
          onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
          className='w-full rounded border border-gray-300 bg-white px-2 py-1 text-gray-800 transition focus:border-green-500 focus:ring-1 focus:ring-green-400'
        />
      ) : (
        <span
          onClick={() => onTextClick(task.id)}
          className={`mt-1 flex-grow cursor-pointer ${task.checked ? 'text-gray-400 line-through' : 'text-gray-800'}`}
        >
          {task.text || '할 일 입력'}
        </span>
      )}

      {/* 삭제 버튼 */}
      {!isEditing && (
        <button
          onClick={() => onDelete(task.id)}
          className='flex-shrink-0 bg-gray-50 text-gray-600 hover:text-red-600'
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <line x1='18' y1='6' x2='6' y2='18'></line>
            <line x1='6' y1='6' x2='18' y2='18'></line>
          </svg>
        </button>
      )}
    </div>
  );
};

export default TaskItem;
