import { useLocation, useNavigate } from 'react-router-dom';
import CenterLayout from '../../layout/CenterLayout';

const CropSurveyResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // location.state가 없을 경우에 대비해 기본값을 설정합니다.
  const { answers } = location.state || { answers: null };

  if (!answers) {
    return (
      <div className='p-4 text-center'>
        <p>설문 데이터가 없습니다.</p>
        <button
          onClick={() => navigate('/crop-survey')}
          className='mt-4 rounded bg-green-500 px-4 py-2 text-white'
        >
          설문 다시하기
        </button>
      </div>
    );
  }

  return (
    <CenterLayout>
      <div className='p-6'>
        <h1 className='mb-6 text-2xl font-bold'>설문 결과 (임시)</h1>
        <div className='space-y-4 rounded-lg bg-gray-50 p-4'>
          {Object.entries(answers).map(([key, value]) => (
            <div key={key}>
              <p className='font-semibold text-gray-500'>{key}:</p>
              {/* 값이 배열이면 쉼표로 구분하여 표시 */}
              <p className='text-lg font-bold'>
                {Array.isArray(value) ? value.join(', ') : String(value)}
              </p>
            </div>
          ))}
        </div>

        {/* 개발/디버깅용으로 전체 데이터를 확인하고 싶을 때 유용합니다. */}
        <details className='mt-6'>
          <summary className='cursor-pointer text-gray-500'>
            전체 데이터 보기 (JSON)
          </summary>
          <pre className='mt-2 rounded bg-gray-100 p-4 text-sm'>
            {JSON.stringify(answers, null, 2)}
          </pre>
        </details>
      </div>
    </CenterLayout>
  );
};

export default CropSurveyResultPage;
