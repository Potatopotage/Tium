import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import CenterLayout from '../../layout/CenterLayout';
import Button from '../../components/common/Button';
import { useToast } from '../../hooks/common/useToast';

const CropDiagnosisResult = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { farmId, cropId } = useParams();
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

  // 일지에 기록하기 버튼 핸들러
  const handleRecordToDiary = () => {
    if (!farmId || !cropId) {
      showWarning('농장 또는 작물 정보가 없습니다.');
      return;
    }

    navigate(`/farms/${farmId}/crops/${cropId}`, {
      state: {
        openDiaryModal: true,
        initialTitle: result,
        initialContent: solutions,
        initialImage: image,
        targetTab: 'diary',
      },
    });
  };

  return (
    <CenterLayout>
      <div className='flex h-full flex-col justify-between p-6'>
        {/* --- 상단 제목 --- */}
        <h1 className='text-center text-2xl font-bold text-gray-800'>
          AI 분석 결과
        </h1>
        {/* --- 중간 컨텐츠 --- */}
        <div className='flex flex-1 flex-col items-center justify-center gap-5 py-4'>
          {/* 촬영된 이미지 미리보기 */}
          <div className='w-full max-w-xs overflow-hidden rounded-2xl shadow-lg'>
            <img
              src={image}
              alt='분석된 작물 이미지'
              className='aspect-[3/4] w-full object-cover'
            />
          </div>

          {/* 분석 결과 표시 */}
          <div className='w-full max-w-xs rounded-2xl bg-white p-5 text-center'>
            {/* <p className='text-base text-gray-500'>진단 결과</p> */}
            <p
              className={`font-extra-bold mt-1 text-4xl ${
                result === '정상' ? 'text-green-500' : 'text-red-500'
              }`}
            >
              {result}
            </p>
            <div className='mt-4'>
              <p className='text-md break-keep leading-relaxed text-gray-600'>
                {solutions}
              </p>
            </div>
          </div>
        </div>
        {/* --- 하단 버튼 그룹 --- */}
        <div className='mt-2 flex flex-col gap-3'>
          {/* 상단 버튼 행 */}
          <div className='flex flex-row gap-4'>
            <Button
              onClick={handleRetake}
              backgroundColor='#9CA3AF'
              className='flex-1 text-gray-800'
            >
              재촬영
            </Button>
            <Button onClick={handleRecordToDiary} className='flex-1'>
              일지 기록
            </Button>
          </div>
          <button
            type='button'
            onClick={handleGoHome}
            className='bg-white p-2 font-semibold text-green-600 underline underline-offset-4 transition-colors hover:text-green-700'
          >
            홈으로 이동
          </button>
        </div>
      </div>
    </CenterLayout>
  );
};

export default CropDiagnosisResult;
