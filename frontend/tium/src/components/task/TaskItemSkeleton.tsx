const TaskItemSkeleton = () => {
  return (
    <div className='flex h-48 items-center justify-center text-center text-gray-500'>
      <div className='h-6 w-6 flex-shrink-0 rounded-full bg-gray-200'></div>
      <div className='h-4 w-3/4 rounded bg-gray-200'></div>
    </div>
  );
};

export default TaskItemSkeleton;
