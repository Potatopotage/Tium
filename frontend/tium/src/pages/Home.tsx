import { useNavigate, useSearchParams } from 'react-router-dom';
import CenterLayout from '../layout/CenterLayout';
import InitialFarm from '../components/farm/InitialFarm';
import FarmHome from '../components/farm/FarmHome';
import { useFarm } from '../hooks/farm/useFarm';
import { useFarmStore } from '../store/useFarmStore';

const Home = () => {
  const [searchParams] = useSearchParams();
  const urlFarmId = searchParams.get('farmId');
  const { hasFarms, isLoading } = useFarm({
    urlFarmId: urlFarmId ? Number(urlFarmId) : null,
  });

  const { selectedFarmId } = useFarmStore();
  const navigate = useNavigate();

  // 로딩 중일 때
  if (isLoading || hasFarms === null) {
    return (
      <CenterLayout>
        <div className='flex items-center justify-center'>
          <div className='text-lg text-gray-600'>로딩 중...</div>
        </div>
      </CenterLayout>
    );
  }

  // 농장이 없을 때 InitialFarm 컴포넌트 렌더링
  if (!hasFarms) {
    // URL에 farmId가 남아있다면 제거하여 혼란 최소화
    if (urlFarmId) {
      navigate(`/`, { replace: true });
    }
    return (
      <CenterLayout>
        <div className='flex items-center justify-center'>
          <InitialFarm />
        </div>
      </CenterLayout>
    );
  }

  // 농장이 있을 때 기존 Home 화면 렌더링
  return (
    <CenterLayout>
      <div className='flex flex-col'>
        <FarmHome farmId={selectedFarmId} />
      </div>
    </CenterLayout>
  );
};

export default Home;
