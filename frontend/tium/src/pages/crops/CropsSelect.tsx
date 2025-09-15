import React, { useState } from 'react';
import { useNavigate, useParams, createSearchParams } from 'react-router-dom';
import CropItem from '../../components/crop/CropItem';
import SearchField from '../../components/common/SearchField';
import CenterLayout from '../../layout/CenterLayout';

// 목업 데이터
import eggplantImage from '../../assets/crops/Eggplant.png';
import potatoImage from '../../assets/crops/Potato.png';
import tomatoImage from '../../assets/crops/Tomato.png';

const CropsSelect = () => {
  const { farmId } = useParams();
  const navigate = useNavigate();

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
    navigate({
      pathname: `/farms/${farmId}/register-crop`,
      search: `?${createSearchParams({ cropName: cropName })}`,
    });
  };

  return (
    <CenterLayout>
      <div className='flex flex-col p-4'>
        <div className='w-full'>
          <h3>어떤 작물을 심으시나요?</h3>
          <p>심을 작물을 선택해주세요.</p>
        </div>
        {/* 검색 필드 컴포넌트 */}
        <div className='my-6 w-full'>
          <SearchField
            placeholder='작물 이름을 검색해보세요.'
            value={searchValue}
            onChange={handleSearchChange}
            onSearch={handleSearch}
          />
        </div>

        {/* 작물 목록 그리드 */}
        <div className='grid w-full grid-cols-[repeat(auto-fit,minmax(80px,1fr))] justify-items-center gap-4'>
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
    </CenterLayout>
  );
};

export default CropsSelect;
