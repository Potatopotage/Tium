import type { CropDetailData } from '../../types/crops';
import { useEffect, useMemo } from 'react';
import { useCropRefStore } from '../../store/useCropRefStore';
import { formatCropName } from '../../utils/cropUtils';

interface SelectableCropCardProps {
  crop: CropDetailData;
  onClick: (crop: CropDetailData) => void;
}

const SelectableCropCard = ({ crop, onClick }: SelectableCropCardProps) => {
  const { cropRefs, isLoaded: isRefLoaded, isLoading: isRefLoading, loadCropRefs } = useCropRefStore();

  useEffect(() => {
    if (!isRefLoaded && !isRefLoading) {
      void loadCropRefs();
    }
  }, [isRefLoaded, isRefLoading, loadCropRefs]);

  const refIdToImageUrl = useMemo(() => {
    const map = new Map<number, string>();
    for (const ref of cropRefs) {
      if (ref && typeof ref.id === 'number' && typeof (ref as any).imageUrl === 'string') {
        map.set(ref.id, (ref as any).imageUrl as string);
      }
    }
    return map;
  }, [cropRefs]);

  const imageSrc = refIdToImageUrl.get(crop.cropRefId) || '/kongbu_basic.png';
  return (
    <div
      onClick={() => onClick(crop)}
      className='flex w-full cursor-pointer flex-row items-center justify-between space-x-5 rounded-2xl bg-white p-4 shadow-sm transition-transform duration-300 hover:scale-[1.01] hover:shadow-md'
    >
      <div className='flex min-w-0 items-center space-x-5'>
        <div className='flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white p-2'>
          <img
            src={imageSrc}
            alt={crop.cropAlias}
            className='h-full w-full object-contain'
          />
        </div>
        <div className='flex min-w-0 flex-col'>
          <h4 className='flex items-center gap-2 text-xl font-bold text-gray-800'>
            <span className='min-w-0 truncate'>{crop.cropAlias}</span>
            <span className='ml-1 flex-shrink-0 rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-800'>
              {formatCropName(crop.cropName)}
            </span>
          </h4>
        </div>
      </div>

      <div className='shrink-0'>
        <svg
          className='h-6 w-6 text-gray-400'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
          xmlns='http://www.w3.org/2000/svg'
          strokeWidth='2'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M9 5l7 7-7 7'
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default SelectableCropCard;
