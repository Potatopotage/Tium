import { useState } from 'react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import AddressInputWithSearch from '../../components/farm/AddressInputWithSearch';
import CenterLayout from '../../layout/CenterLayout';
import { useFarmRegister } from '../../hooks/farm/useFarmRegister';

const FarmRegister = () => {
  const {
    formData,
    setField,
    setPlace,
    isSubmitting,
    handleFarmRegister,
    isFormValid,
  } = useFarmRegister();

  const [isAddressSelected, setIsAddressSelected] = useState(false);

  const handleInputChange = (field: string, value: string | boolean) => {
    setField(field, value);
  };

  // 폼이 유효하지 않거나 제출 중일 때 버튼 비활성화
  const buttonDisabled = !isFormValid || isSubmitting;

  const handlePlaceSelect = (place: any) => {
    console.log('📍 장소 선택됨:', place);
    setPlace(place);
    setIsAddressSelected(true);
  };
  return (
    <CenterLayout>
      <div className='mx-auto w-full max-w-sm space-y-8 pt-14'>
        {/* 제목 */}
        <div className='space-y-2 text-center'>
          <h2 className='text-2xl font-bold text-gray-900'>
            농장 정보를 입력해주세요
          </h2>
        </div>

        {/* 입력 폼 */}
        <div className='space-y-6'>
          <Input
            label='농장 이름'
            type='text'
            placeholder='예) 우리가족 텃밭, 행복농장'
            value={formData.nickname}
            onChange={(e) => handleInputChange('nickname', e.target.value)}
            required
          />

          <AddressInputWithSearch
            label='농장 주소'
            placeholder='예) 경기도 용인시 기흥구 농서동'
            value={formData.farmAddress}
            onChange={(e) => handleInputChange('farmAddress', e.target.value)}
            onPlaceSelect={handlePlaceSelect}
            onReSearch={() => setIsAddressSelected(false)}
            isAddressSelected={isAddressSelected}
            required
          />

          <Input
            label='농장 시작일'
            type='date'
            value={formData.startDate}
            max='9999-12-31'
            onChange={(e) => handleInputChange('startDate', e.target.value)}
          />

          {/* <Input
            label='농장 마무리일'
            type='date'
            value={formData.endDate}
            onChange={(e) => handleInputChange('endDate', e.target.value)}
          /> */}

          {/* 대표 농장 체크박스 */}
          <div className='w-full'>
            <label className='flex cursor-pointer items-center'>
              <input
                type='checkbox'
                checked={formData.isMain}
                onChange={(e) => handleInputChange('isMain', e.target.checked)}
                className='mr-3 h-4 w-4 text-green-500 focus:ring-green-500'
              />
              <span className='text-base text-gray-700'>
                대표 농장으로 설정
              </span>
            </label>
          </div>

          <div className='pt-2'>
            <Button disabled={buttonDisabled} onClick={handleFarmRegister}>
              {isSubmitting ? '처리중...' : '농장 등록'}
            </Button>
          </div>
        </div>
      </div>
    </CenterLayout>
  );
};

export default FarmRegister;
