import type { CropDetailData } from '../../types/crops';

interface SelectableCropCardProps {
  crop: CropDetailData;
  onClick: (crop: CropDetailData) => void;
}

const SelectableCropCard = ({ crop, onClick }: SelectableCropCardProps) => {
  return (
    <div
      onClick={() => onClick(crop)}
      className='flex cursor-pointer flex-col items-center p-2 text-center transition-transform hover:scale-105'
    >
      <div className='flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-md'>
        {/* TODO: 실제 작물 이미지로 교체 */}
        <span className='text-4xl'>🌱</span>
      </div>
      <div className='mt-2'>
        <p className='font-semibold text-gray-800'>{crop.cropAlias}</p>
        <p className='text-xs text-gray-400'>{crop.cropName}</p>
      </div>
    </div>
  );
};

export default SelectableCropCard;
