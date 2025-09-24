import React, { useState } from 'react';
import { useNavigate, useParams, createSearchParams } from 'react-router-dom';
import CropItem from '../../components/crop/CropItem';
import SearchField from '../../components/common/SearchField';
import CenterLayout from '../../layout/CenterLayout';
import { useCropRef } from '../../hooks/crops/useCropRefs';
import { formatCropName } from '../../utils/cropUtils';
import potatoImage from '../../assets/crops/Potato.png';

const CropsSelect = () => {
  const { farmId } = useParams();
  const navigate = useNavigate();

  // 스토어에서 작물 참조 데이터 가져오기
  const { cropRefs, isLoading, error } = useCropRef();

  // 검색어 상태 관리
  const [searchValue, setSearchValue] = useState<string>('');

  // 검색 입력값 변경 핸들러
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const handleCropClick = (cropName: string, cropRefId: number) => {
    navigate({
      pathname: `/farms/${farmId}/register-crop`,
      search: `?${createSearchParams({
        cropName: cropName,
        cropRefId: cropRefId.toString(),
      })}`,
    });
  };

  // 검색 필터링된 작물 목록 (이름순 정렬)
  const filteredCrops = cropRefs
    .filter((crop) =>
      crop.cropName.toLowerCase().includes(searchValue.toLowerCase())
    )
    .sort((a, b) => a.cropName.localeCompare(b.cropName));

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
          />
        </div>

        {/* 작물 목록 그리드 */}
        <div className='grid w-full grid-cols-[repeat(auto-fit,minmax(80px,1fr))] justify-items-center gap-4'>
          {isLoading ? (
            <div className='col-span-full text-center'>
              작물 목록을 불러오는 중...
            </div>
          ) : error ? (
            <div className='col-span-full text-center text-red-500'>
              작물 목록을 불러오는데 실패했습니다.
            </div>
          ) : (
            filteredCrops.map((crop) => (
              <CropItem
                key={crop.id}
                imageSrc={crop.imageUrl || potatoImage}
                cropName={formatCropName(crop.cropName)}
                onClick={() => handleCropClick(crop.cropName, crop.id)}
              />
            ))
          )}
        </div>
      </div>
    </CenterLayout>
  );
};

export default CropsSelect;
