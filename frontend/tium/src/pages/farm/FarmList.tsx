import AddFarmButton from '../../components/farm/AddFarmButton';
import FarmCard from '../../components/farm/FarmCard';

import CenterLayout from '../../layout/CenterLayout';

const FarmList = () => {
  return (
    <CenterLayout>
      <div className='mx-auto w-full max-w-sm'>
        <div className='p-4'>
          <AddFarmButton />
        </div>
        <div className='px-4 pb-4 pt-2'>
          <FarmCard
            nickname='테스트 농장'
            isMain={true}
            address='서울시 강남구 테헤란로 123'
          />
        </div>
      </div>
    </CenterLayout>
  );
};

export default FarmList;
