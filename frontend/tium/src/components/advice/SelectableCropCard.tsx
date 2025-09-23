import type { CropDetailData } from '../../types/crops';
import { formatCropName } from '../../utils/cropUtils';

interface SelectableCropCardProps {
  crop: CropDetailData;
  onClick: (crop: CropDetailData) => void;
}

const SelectableCropCard = ({ crop, onClick }: SelectableCropCardProps) => {
  return (
    <div
      onClick={() => onClick(crop)}
      className='flex cursor-pointer flex-col items-center space-y-2 rounded-2xl bg-white p-4 shadow-sm transition-transform duration-200 hover:scale-105 hover:shadow-md'
    >
      {/* 작물 아이콘 컨테이너 */}
      <div className='flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 p-2'>
        <img
          src={'/kongbu_basic.png'}
          alt={crop.cropAlias}
          className='h-full w-full object-contain'
        />
      </div>
      <div className='flex flex-col items-center space-y-1'>
        <p className='min-w-0 truncate text-center font-semibold text-gray-800'>
          {crop.cropAlias}
        </p>
        <p className='text-xs text-gray-500'>{formatCropName(crop.cropName)}</p>
      </div>
    </div>
  );
};

export default SelectableCropCard;
