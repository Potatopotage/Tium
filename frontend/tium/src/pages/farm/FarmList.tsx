import { useEffect, useState } from 'react';
import AddFarmButton from '../../components/farm/AddFarmButton';
import FarmCard from '../../components/farm/FarmCard';
import CenterLayout from '../../layout/CenterLayout';
import type { Farm } from '../../types/farm';

const FarmList = () => {
  const [farms, setFarms] = useState<Farm[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFarms = async () => {
      try {
        const currentUserId = 1; // 임시로 1 사용

        const response = await fetch(`/api/farms?userId=${currentUserId}`);
        const data = await response.json();
        setFarms(data);
      } catch (error) {
        console.error('농장 목록 조회 실패:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFarms();
  }, []);

  if (loading) {
    return (
      <CenterLayout>
        <div className='mx-auto w-full max-w-sm'>
          <div className='p-4'>
            <div className='text-center'>내 농장을 불러오는 중</div>
          </div>
        </div>
      </CenterLayout>
    );
  }

  return (
    <CenterLayout>
      <div className='mx-auto w-full max-w-sm'>
        <div className='p-4'>
          <AddFarmButton />
        </div>
        <div className='space-y-4 px-4 pb-4 pt-2'>
          {farms.map((farm) => (
            <FarmCard
              key={farm.id}
              nickname={farm.nickname || '농장 이름'}
              isMain={farm.isMain || false}
              address={farm.address || '주소'}
            />
          ))}
        </div>
      </div>
    </CenterLayout>
  );
};

export default FarmList;
