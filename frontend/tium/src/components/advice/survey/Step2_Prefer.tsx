import { useState } from 'react';
import { CROP_CATEGORIES } from '../../../data/crops';
import type { CropCategory } from '../../../data/crops';
import { useToast } from '../../../hooks/common/useToast';

interface Step2_PreferProps {
  onAnswer: (answer: { preferredCrops: (CropCategory | '상관없음')[] }) => void;
}
const Step2_Prefer = ({ onAnswer }: Step2_PreferProps) => {
  const { showError } = useToast();
  const options = [...CROP_CATEGORIES, '상관없음'] as const;
  const [selected, setSelected] = useState<(CropCategory | '상관없음')[]>([]);

  // 카테고리 버튼 클릭 시 선택 목록을 업데이트하는 함수
  const handleCategoryClick = (category: CropCategory | '상관없음') => {
    if (category === '상관없음') {
      setSelected((prev) => (prev.includes('상관없음') ? [] : ['상관없음']));
      return;
    }

    setSelected((prev) => {
      const newSelection = prev.filter((item) => item !== '상관없음');
      return newSelection.includes(category)
        ? newSelection.filter((item) => item !== category)
        : [...newSelection, category];
    });
  };

  // '다음' 버튼 클릭 시 선택된 항목들을 부모에게 전달하는 함수
  const handleSubmit = () => {
    if (selected.length === 0) {
      showError("선호 작물이 없다면 아래 '상관없음' 버튼을 눌러주세요.");
      return;
    }

    if (selected[0] === '상관없음') {
      onAnswer({ preferredCrops: [] });
    } else {
      onAnswer({ preferredCrops: selected as CropCategory[] });
    }
  };

  return (
    <div className='mt-8 flex h-full flex-col items-center md:mt-10'>
      <div className='mb-6 mt-3 text-center md:mb-8'>
        <h2 className='text-balance text-2xl font-bold text-gray-800'>
          선호하는 작물 종류를
        </h2>{' '}
        <h2 className='text-balance text-2xl font-bold text-gray-800'>
          선택해주세요.
        </h2>
        <p className='mt-2 text-gray-500'>여러 개 선택할 수 있어요.</p>
      </div>

      {/* 카테고리 버튼 목록 */}
      <div className='my-10 flex flex-wrap justify-center gap-3 md:my-12'>
        {options.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryClick(category)}
            className={`rounded-full px-4 py-2 text-base font-semibold transition ${
              selected.includes(category)
                ? 'bg-our-green text-white shadow-md'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* 하단 버튼 영역 */}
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

export default Step2_Prefer;
