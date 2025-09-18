import { useLocation, useNavigate, createSearchParams } from 'react-router-dom';
import type { RecommendedCrop } from '../../types/survey';
import CenterLayout from '../../layout/CenterLayout';
import { useFarmStore } from '../../store/useFarmStore';
import { formatCropName } from '../../utils/cropUtils';

const CropSurveyResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedFarmId } = useFarmStore();

  const { results } = (location.state as { results: RecommendedCrop[] }) || {
    results: null,
  };

  const handlePlantClick = (crop: RecommendedCrop) => {
    if (!selectedFarmId) {
      alert('농장을 먼저 선택해주세요.'); // 혹은 토스트 메시지
      navigate('/'); // 홈으로 보내기
      return;
    }

    // 작물 등록 페이지로 이동하면서 필요한 정보를 쿼리 파라미터로 전달
    navigate({
      pathname: `/farms/${selectedFarmId}/register-crop`,
      search: `?${createSearchParams({
        cropName: formatCropName(crop.nickname),
      })}`,
    });
  };

  if (!results || results.length === 0) {
    return (
      <CenterLayout>
        <div className='p-4 text-center'>
          <p>추천 작물 정보가 없습니다.</p>
          <button
            onClick={() => navigate('/crops-survey')}
            className='mt-4 rounded bg-green-500 px-4 py-2 text-white'
          >
            설문 다시하기
          </button>
        </div>
      </CenterLayout>
    );
  }

  return (
    <CenterLayout>
      <div className='py-6'>
        <div className='text-center'>
          <h1 className='text-balance text-2xl font-bold'>
            당신을 위한 작물입니다!
          </h1>
          <p className='mt-2 text-balance text-gray-500'>
            설문 내용을 바탕으로 가장 잘 맞는 작물을 골라보았어요.
          </p>
        </div>

        <div className='mt-8 space-y-3'>
          {results.map((crop, index) => (
            <div
              key={crop.cropRefId}
              className='flex items-center space-x-4 rounded-xl bg-white p-4 shadow-md'
            >
              {/* 순위 */}
              <div className='text-2xl font-bold text-green-500'>
                {index + 1}
              </div>
              {/* 임시 이미지 */}
              <div className='flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-2xl'>
                🌱
              </div>
              {/* 작물 정보 */}
              <div className='flex-grow'>
                <p className='text-lg font-bold'>
                  {formatCropName(crop.nickname)}
                </p>
                <p className='text-sm text-gray-500'>
                  나와의 궁합 {Math.round(crop.score * 100)}점
                </p>
              </div>
              {/* 작물 심기 버튼 */}
              <button
                onClick={() => handlePlantClick(crop)}
                className='rounded-lg bg-green-100 px-3 py-2 font-semibold text-green-700 hover:bg-green-200'
              >
                심으러 가기
              </button>
            </div>
          ))}
        </div>
      </div>
    </CenterLayout>
  );
};

export default CropSurveyResultPage;
