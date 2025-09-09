import React, { useState } from 'react';
import CropItem from '../../components/plant/CropItem';
import SearchField from '../../components/common/SearchField';
import eggplantImage from '../../assets/plants/Eggplant.png';
import potatoImage from '../../assets/plants/Potato.png';
import tomatoImage from '../../assets/plants/Tomato.png';

const PlantRegister = () => {
  // 검색어 상태 관리
  const [searchValue, setSearchValue] = useState<string>('');

  // 검색 입력값 변경 핸들러
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  // 검색 실행 핸들러 (버튼 클릭 또는 엔터)
  const handleSearch = () => {
    // 실제 검색 로직을 여기에 구현합니다.
  };

  const handleCropClick = (cropName: string) => {
    console.log(cropName);
    // 여기에 모달을 띄우는 로직 또는 페이지 이동 로직을 구현합니다.
    // 예: router.push('/details');
  };

  return (
    <div className='flex flex-col items-center p-4'>
      {/* 검색 필드 컴포넌트 */}
      <div className='mb-6 w-full'>
        <SearchField
          placeholder='작물 이름을 검색해보세요.'
          value={searchValue}
          onChange={handleSearchChange}
          onSearch={handleSearch}
        />
      </div>

      {/* 작물 목록 그리드 */}
      <div className='grid w-full grid-cols-3 justify-items-center gap-4'>
        <CropItem
          imageSrc={eggplantImage}
          cropName='가지'
          onClick={() => handleCropClick('가지')}
        />
        <CropItem
          imageSrc={potatoImage}
          cropName='감자'
          onClick={() => handleCropClick('가지')}
        />
        <CropItem
          imageSrc={tomatoImage}
          cropName='토마토'
          onClick={() => handleCropClick('가지')}
        />
      </div>
    </div>
  );
};

export default PlantRegister;
