import { useEffect, useState } from 'react';
import AddFarmButton from '../../components/farm/AddFarmButton';
import FarmCard from '../../components/farm/FarmCard';
import CenterLayout from '../../layout/CenterLayout';
import type { FarmListItem } from '../../types/farm';
import { getFarmListAPI } from '../../api/farmService';

const FarmList = () => {
  const [farms, setFarms] = useState<FarmListItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFarms = async () => {
      try {
        setLoading(true);
        // api 호출
        const response = await getFarmListAPI();

        if (response.success && response.content) {
          // 대표 농장을 맨 위에 배치
          const sortedFarms = response.content.sort((a, b) => {
            if (a.isMain && !b.isMain) return -1;
            if (!a.isMain && b.isMain) return 1;
            return 0;
          });
          // 농장 목록 저장
          setFarms(sortedFarms);
        } else {
          console.error('농장 목록 조회 실패:', response.message);
          setFarms([]);
        }
      } catch (error) {
        console.error('농장 목록 조회 중 오류 발생:', error);
        setFarms([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFarms();
  }, []);

  const handleFarmUpdated = (updated: { id: number; nickname: string; address: string; isMain: boolean }) => {
    setFarms((prev) => {
      const next = prev.map((f) => {
        if (f.id === updated.id) {
          return { ...f, nickname: updated.nickname, address: updated.address, isMain: updated.isMain };
        }
        // 대표로 설정된 경우, 나머지는 대표 해제
        if (updated.isMain) {
          return { ...f, isMain: f.id === updated.id };
        }
        return f;
      });
      // 대표 농장을 맨 위로 정렬 유지
      next.sort((a, b) => {
        if (a.isMain && !b.isMain) return -1;
        if (!a.isMain && b.isMain) return 1;
        return 0;
      });
      return next;
    });
  };

  const handleFarmDeleted = (deletedId: number) => {
    setFarms((prev) => prev.filter((f) => f.id !== deletedId));
  };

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
              id={farm.id}
              nickname={farm.nickname}
              isMain={farm.isMain}
              address={farm.address}
              onUpdated={handleFarmUpdated}
              onDeleted={handleFarmDeleted}
            />
          ))}
        </div>
      </div>
    </CenterLayout>
  );
};

export default FarmList;
