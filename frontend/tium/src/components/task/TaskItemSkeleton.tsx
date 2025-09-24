const TaskItemSkeleton = () => {
  return (
    <div className='flex h-48 items-center justify-center space-x-2 text-center text-gray-500'>
      <div
        className='h-6 w-6 animate-spin rounded-full border-4 border-solid border-green-500 border-t-transparent'
        role='status'
        aria-label='loading'
      ></div>
      <span>로딩 중...</span>
    </div>
  );
};

export default TaskItemSkeleton;
