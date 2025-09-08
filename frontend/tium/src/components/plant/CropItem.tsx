import React from 'react';

// Props 타입 정의
interface CropItemProps {
  imageSrc: string;
  cropName: string;
  onClick: () => void;
}

const CropItem = ({ imageSrc, cropName, onClick }: CropItemProps) => {
  return (
    <div
      className='flex cursor-pointer flex-col items-center p-2 sm:p-4'
      onClick={onClick}
    >
      {/* 이미지 컨테이너 */}
      <div className='flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-md sm:h-24 sm:w-24'>
        {/* 작물 이미지 */}
        <img
          src={imageSrc}
          alt={cropName}
          className='h-2/3 w-2/3 object-contain'
        />
      </div>
      {/* 작물 이름 */}
      <div className='mt-2 text-sm font-semibold text-gray-700 sm:text-base'>
        {cropName}
      </div>
    </div>
  );
};

export default CropItem;
