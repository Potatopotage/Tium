import { useLocation, useNavigate, createSearchParams } from 'react-router-dom';
import type { RecommendedCrop } from '../../types/survey';
import CenterLayout from '../../layout/CenterLayout';
import { useFarmStore } from '../../store/useFarmStore';
import { formatCropName } from '../../utils/cropUtils';

const CropSurveyResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedFarmId } = useFarmStore();

  const { results, surveyId } = (location.state as {
    results: RecommendedCrop[];
    surveyId: number;
  }) || {
    results: null,
    surveyId: null,
  };

  const handlePlantClick = (crop: RecommendedCrop) => {
    if (!selectedFarmId) {
      alert('농장을 먼저 선택해주세요.');
      navigate('/');
      return;
    }

    if (!surveyId) {
      alert('설문 ID가 없습니다.');
      return;
    }

    // 작물 등록 페이지로 이동하면서 필요한 정보를 쿼리 파라미터로 전달
    navigate({
      pathname: `/farms/${selectedFarmId}/register-crop`,
      search: `?${createSearchParams({
        cropName: formatCropName(crop.nickname),
        cropRefId: String(crop.cropRefId),
        surveyId: String(surveyId),
      })}`,
    });
  };

  if (!results || results.length === 0) {
    return (
      <CenterLayout>
        <div className='flex h-full flex-col items-center justify-center p-6 text-center'>
          <div className='mb-6 text-6xl'>🌱</div>

          <h1 className='text-2xl font-bold text-gray-800'>
            아쉽지만, 추천 작물이 없어요.
          </h1>
          <p className='mt-2 text-gray-500'>
            설문 내용을 다시 확인하고 새로운 작물을 찾아볼까요?
          </p>

          <button
            onClick={() => navigate('/crops-survey')}
            className='bg-our-green mt-8 rounded-full px-6 py-3 text-white transition-colors duration-200 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2'
          >
            설문 다시하기
          </button>
        </div>
      </CenterLayout>
    );
  }

  return (
    <CenterLayout>
      <div className='py-8'>
        <div className='text-center'>
          <h1 className='text-balance text-2xl font-bold text-gray-800'>
            당신만을 위한 추천 작물
          </h1>
          <p className='text-md mt-3 text-balance text-gray-500'>
            설문 결과를 바탕으로 최고의 궁합을
          </p>
          <p className='text-md text-balance text-gray-500'>
            자랑하는 작물들을 골라봤어요.
          </p>
        </div>

        <div className='mt-10 space-y-4'>
          {results.map((crop, index) => (
            <div
              key={crop.cropRefId}
              className='flex transform items-center justify-between space-x-4 rounded-2xl bg-slate-100 p-6 shadow-sm transition-transform duration-300 hover:scale-[1.01] hover:shadow-lg'
            >
              {/* 순위와 작물 정보 컨테이너 */}
              <div className='flex items-center space-x-6'>
                {/* 순위 */}
                <div className='text-xl font-bold text-gray-600'>
                  {index + 1}
                </div>

                {/* 작물 정보 */}
                <div className='flex-grow'>
                  <p className='mt-1 text-xl font-bold text-gray-800'>
                    {formatCropName(crop.nickname)}
                  </p>
                  <p className='text-sm font-medium text-gray-500'>
                    나와의 궁합{' '}
                    <span className='font-semibold text-green-600'>
                      {Math.round(crop.score * 100)}점
                    </span>
                  </p>
                </div>
              </div>

              {/* 작물 심기 버튼 */}
              <button
                onClick={() => handlePlantClick(crop)}
                aria-label='심기'
                className='bg-our-green inline-flex h-10 w-10 items-center justify-center rounded-full p-0 text-white transition-colors duration-200 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2'
              >
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className='h-5 w-5 shrink-0'
                >
                  <path d='M12 5v14' />
                  <path d='M5 12h14' />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </CenterLayout>
  );
};

export default CropSurveyResultPage;
