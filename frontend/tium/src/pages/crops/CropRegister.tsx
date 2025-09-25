import CenterLayout from '../../layout/CenterLayout';
import { useCropRegisterFrom } from '../../hooks/crops/useCropRegister';
import { useParams, useSearchParams } from 'react-router-dom';
import { formatCropName } from '../../utils/cropUtils';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const CropRegister = () => {
  const [searchParams] = useSearchParams();
  const { farmId } = useParams();

  // 이전 페이지에서 전달받은 작물 이름 가져오기
  const cropName = searchParams.get('cropName') || '알 수 없는 작물';
  const surveyId = searchParams.get('surveyId');

  const {
    cropDetails,
    isFormValid,
    isLoading,
    error,
    handleChange,
    handleSubmit,
  } = useCropRegisterFrom({
    farmId: Number(farmId),
    surveyId: surveyId ? Number(surveyId) : undefined,
    // cropName: cropName,
  });

  return (
    <CenterLayout>
      <div className='flex h-full flex-col items-center justify-start p-4'>
        <div className='w-full max-w-sm'>
          <h2 className='mt-12 text-3xl font-bold text-gray-900'>
            {formatCropName(cropName)}
          </h2>
          <p className='mt-2 text-lg text-gray-600'>
            상세 정보를 입력해주세요.
          </p>

          <form onSubmit={handleSubmit} className='mt-8 space-y-6'>
            <Input
              id='nickname'
              label='작물 별명'
              type='text'
              value={cropDetails.nickname}
              onChange={handleChange}
              placeholder='작물의 별명을 지어주세요'
              required
              labelClassName='text-lg'
              inputClassName='p-3'
            />
            <Input
              id='plantingDate'
              label='심은 날짜'
              type='date'
              value={cropDetails.plantingDate}
              onChange={handleChange}
              required
              labelClassName='text-lg'
              inputClassName='p-3'
            />
            <Input
              id='endDate'
              label='수확 예정일'
              type='date'
              value={cropDetails.endDate}
              onChange={handleChange}
              required
              labelClassName='text-lg'
              inputClassName='p-3'
            />

            {error && <p className='text-sm text-red-600'>{error}</p>}

            <Button
              type='submit'
              backgroundColor='#8ECC2C'
              className='w-full py-3 text-lg font-semibold shadow-md'
              disabled={!isFormValid || isLoading}
            >
              {isLoading ? '등록 중...' : '완료'}
            </Button>
          </form>
        </div>
      </div>
    </CenterLayout>
  );
};

export default CropRegister;
