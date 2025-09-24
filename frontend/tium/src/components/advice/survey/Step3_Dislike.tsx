import { useState, useMemo } from 'react';
import { CROP_CATEGORIES } from '../../../data/crops';
import type { CropCategory } from '../../../data/crops';
import { useToast } from '../../../hooks/common/useToast';

interface Step3_DislikeProps {
  onAnswer: (answer: { dislikedCrops: (CropCategory | '상관없음')[] }) => void;
  preferredCrops: (CropCategory | '상관없음')[];
}

const Step3_Dislike = ({ onAnswer, preferredCrops }: Step3_DislikeProps) => {
  const { showError } = useToast();
  const [selected, setSelected] = useState<(CropCategory | '상관없음')[]>([]);

  const availableCategories = useMemo(() => {
    if (preferredCrops.includes('상관없음')) {
      return CROP_CATEGORIES;
    }
    return CROP_CATEGORIES.filter(
      (category) => !preferredCrops.includes(category)
    );
  }, [preferredCrops]);

  const options = [...availableCategories, '상관없음'] as const;

  const handleCategoryClick = (category: CropCategory | '상관없음') => {
    // '상관없음'을 클릭한 경우
    if (category === '상관없음') {
      setSelected((prev) => (prev.includes('상관없음') ? [] : ['상관없음']));
      return;
    }

    // 다른 카테고리를 클릭한 경우
    setSelected((prev) => {
      const newSelection = prev.filter((item) => item !== '상관없음');
      return newSelection.includes(category)
        ? newSelection.filter((item) => item !== category)
        : [...newSelection, category];
    });
  };

  const handleSubmit = () => {
    if (selected.length === 0) {
      showError("비선호 작물이 없다면 아래 '상관없음' 버튼을 눌러주세요.");
      return;
    }

    if (selected.length === 1 && selected[0] === '상관없음') {
      onAnswer({ dislikedCrops: [] });
    } else {
      onAnswer({ dislikedCrops: selected as CropCategory[] });
    }
  };

  return (
    <div className='mt-8 flex h-full flex-col items-center md:mt-10'>
      <div className='mb-6 mt-3 text-center md:mb-8'>
        <h2 className='text-balance text-2xl font-bold text-gray-800'>
          특별히 선호하지 않는
        </h2>{' '}
        <h2 className='text-balance text-2xl font-bold text-gray-800'>
          종류가 있나요?
        </h2>
        <p className='mt-2 text-gray-500'>여러 개 선택할 수 있어요.</p>
      </div>

      <div className='my-10 flex flex-wrap justify-center gap-3 md:my-12'>
        {options.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryClick(category)}
            className={`rounded-full px-4 py-2 text-base font-semibold transition ${
              selected.includes(category)
                ? 'bg-neutral-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className='mt-10 w-full max-w-xs space-y-2 md:mt-12'>
        <button
          onClick={handleSubmit}
          disabled={selected.length === 0}
          className={`w-full rounded-lg p-3 text-lg font-bold text-white shadow-md transition ${
            selected.length > 0
              ? 'bg-gray-500'
              : 'cursor-not-allowed bg-gray-300'
          }`}
        >
          다음
        </button>
      </div>
    </div>
  );
};

export default Step3_Dislike;
