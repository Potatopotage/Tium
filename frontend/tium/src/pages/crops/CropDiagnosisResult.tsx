import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import CenterLayout from '../../layout/CenterLayout';
import Button from '../../components/common/Button';
import { useToast } from '../../hooks/common/useToast';

const CropDiagnosisResult = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { showWarning } = useToast();

  const { solutions, result, image } = location.state || {};

  useEffect(() => {
    if (!result || !solutions || !image) {
      showWarning('잘못된 접근입니다. 다시 시도해주세요.');
      navigate(-1);
    }
  }, [result, image, navigate, showWarning]);

  if (!result || !solutions || !image) {
    return null;
  }

  const handleGoHome = () => {
    navigate('/');
  };

  const handleRetake = () => {
    navigate(-1);
  };

  return (
    <CenterLayout>
      <div className='flex h-full flex-col justify-between p-6'>
        {/* --- 상단 제목 --- */}
        <h1 className='text-center text-2xl font-bold text-gray-800'>
          AI 분석 결과
        </h1>
        {/* --- 중간 컨텐츠 --- */}
        <div className='flex flex-col items-center justify-center gap-5 py-4'>
          {/* 촬영된 이미지 미리보기 */}
          <div className='w-full max-w-xs overflow-hidden rounded-2xl shadow-lg'>
            <img
              src={image}
              alt='분석된 작물 이미지'
              className='aspect-square w-full object-cover'
            />
          </div>

          {/* 분석 결과 표시 */}
          <div className='w-full max-w-xs rounded-2xl bg-white p-5 text-center shadow-md'>
            <p className='text-base text-gray-500'>진단 결과</p>
            <p className='mt-1 text-3xl font-bold text-red-500'>{result}</p>
            <div className='mt-4 border-t border-gray-200 pt-4'>
              <p className='text-base font-semibold text-gray-700'>해결책</p>
              <p className='mt-1 text-sm leading-relaxed text-gray-600'>
                {solutions}
              </p>
            </div>
          </div>
        </div>
        {/* --- 하단 버튼 그룹 --- */}
        <div className='flex flex-row gap-4'>
          <Button
            onClick={handleRetake}
            backgroundColor='#808080'
            className='flex-1'
          >
            다시 촬영하기
          </Button>
          <Button onClick={handleGoHome} className='flex-1'>
            홈으로 가기
          </Button>
        </div>
      </div>
    </CenterLayout>
  );
};

export default CropDiagnosisResult;
