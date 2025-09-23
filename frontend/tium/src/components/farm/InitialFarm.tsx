import React from 'react';
import kongbuRegister from '../../assets/kongbu/kongbu_register.png';
import AddFarmButton from './AddFarmButton';

const InitialFarm: React.FC = () => {
  return (
    <div className='flex h-screen w-full flex-col items-center justify-center bg-white'>
      <div className='w-full max-w-sm px-8'>
        {/* 제목 */}
        <div className='mb-8 text-center'>
          <h1 className='mb-2 text-2xl font-bold text-black'>틔움과 함께</h1>
          <h2 className='text-2xl font-bold text-black'>
            농장을 만들어보세요!
          </h2>
        </div>

        {/* 캐릭터 이미지 */}
        <div className='mb-8 flex justify-center'>
          <img
            src={kongbuRegister}
            alt='콩부 캐릭터'
            className='h-auto w-40'
          />
        </div>

        {/* 등록 버튼 */}
        <AddFarmButton />
      </div>
    </div>
  );
};

export default InitialFarm;
