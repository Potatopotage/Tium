import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import CenterLayout from '../../layout/CenterLayout';
import Button from '../../components/common/Button';
import { useToast } from '../../hooks/common/useToast';

const CropDiagnosisResult = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { showWarning } = useToast();

  const { result, image } = location.state || {};

  useEffect(() => {
    if (!result || !image) {
      showWarning('잘못된 접근입니다. 다시 시도해주세요.');
      navigate(-1);
    }
  }, [result, image, navigate, showWarning]);

  if (!result || !image) {
    return null;
  }

  const handleViewSolution = () => {
    // TODO: 병해충 상세 정보 페이지로 이동
    alert(`'${result}'에 대한 대처법 페이지로 이동합니다.`);
  };

  const handleRetake = () => {
    navigate(-1);
  };

  return (
    <CenterLayout>
      <div className='flex h-full flex-col p-4'>
        <h1 className='text-center text-xl font-bold text-gray-800'>
          AI 분석 결과
        </h1>

        <div className='flex flex-1 flex-col items-center justify-center gap-4 py-4'>
          {/* 촬영된 이미지 미리보기 */}
          <div className='w-full max-w-sm overflow-hidden rounded-lg shadow-lg'>
            <img
              src={image}
              alt='분석된 작물 이미지'
              className='aspect-square w-full object-cover'
            />
          </div>

          {/* 분석 결과 표시 */}
          <div className='w-full max-w-sm rounded-lg bg-white p-4 text-center shadow-md'>
            <p className='text-sm text-gray-500'>진단 결과</p>
            <p className='mt-1 text-2xl font-bold text-red-500'>{result}</p>
          </div>
        </div>

        <div className='flex flex-col gap-3'>
          <Button onClick={handleViewSolution}>대처법 알아보기</Button>
          <Button onClick={handleRetake} backgroundColor='#808080'>
            다시 촬영하기
          </Button>
        </div>
      </div>
    </CenterLayout>
  );
};

export default CropDiagnosisResult;
