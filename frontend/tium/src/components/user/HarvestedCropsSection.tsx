import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHarvestedCrops } from '../../hooks/user/useHarvestedCrops';
import HarvestedCropCard from './HarvestedCropCard';

const HarvestedCropsSection = () => {
  const navigate = useNavigate();
  const { raw, uiItems, isLoading, error } = useHarvestedCrops();

  const rawById = useMemo(() => {
    const m = new Map<number, typeof raw[number]>();
    for (const r of raw) m.set(r.id, r);
    return m;
  }, [raw]);

  const handleClick = (id: number) => {
    const crop = rawById.get(id);
    if (!crop) return;
    if (crop.farmId && crop.id) {
      navigate(`/farms/${crop.farmId}/crops/${crop.id}`);
    }
  };

  return (
    <div className='mt-6 w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm'>
      <div className='mb-4 flex items-center justify-between'>
        <h2 className='text-lg font-semibold'>수확한 작물</h2>
      </div>

      {isLoading && <p className='text-gray-500'>불러오는 중...</p>}
      {error && !isLoading && <p className='text-red-500'>{error}</p>}

      {!isLoading && !error && uiItems.length === 0 && (
        <p className='text-gray-500'>아직 수확한 작물이 없습니다.</p>
      )}

      {!isLoading && !error && uiItems.length > 0 && (
        <div className='flex flex-col space-y-3'>
          {uiItems.map((card) => (
            <HarvestedCropCard
              key={card.id}
              name={card.name}
              imageSrc={card.imageSrc}
              plantedDate={card.plantedDate}
              harvestedDate={rawById.get(card.id)?.updatedAt || ''}
              onClick={() => handleClick(card.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HarvestedCropsSection;


