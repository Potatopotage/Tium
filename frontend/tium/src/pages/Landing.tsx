import { useEffect, useState } from 'react';
import CenterLayout from '../layout/CenterLayout';
import { useNavigate } from 'react-router-dom';

import KongbuBasic from '../assets/kongbu/kongbu_basic.png';
import KongbuHarvest from '../assets/kongbu/kongbu_harvest.png';
import KongbuDiagnosis from '../assets/kongbu/kongbu_diagnosis.png';
import KongbuCamera from '../assets/kongbu/kongbu_camera.png';
import { useAuthStore } from '../store/useAuthStore';

const Landing = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const { isLoggedIn } = useAuthStore();

  const totalSteps = 4;
  const navigate = useNavigate();

  const steps = [
    {
      id: 1,
      title: '환영합니다!',
      subtitle: '모두의 농사생활 도우미 콩부에요',
      content:
        '처음 농사를 시작하는 분도 걱정 마세요!\n콩부가 차근차근 알려드릴게요',
      img: KongbuBasic,
    },
    {
      id: 2,
      title: '추천',
      subtitle: '작물과 작업을 추천해드려요',
      content:
        '오늘 날씨에 딱 맞는 농사일을 추천해드려요.\n심기부터 수확까지 콩부가 알려드릴게요!',
      img: KongbuDiagnosis,
    },
    {
      id: 3,
      title: '병충해 탐지',
      subtitle: '직접 사진을 찍어 상태를 확인해요',
      content:
        '작물이 아픈 것 같다고요?\n사진만 찍으면 콩부가 바로 진단해드려요!',
      img: KongbuCamera,
    },
    {
      id: 4,
      title: '시작할 준비 완료!',
      subtitle: '지금 바로 시작해보세요',
      content:
        '콩부와 함께 풍성한 수확을 경험해보세요.\n우리의 농장 여행이 지금 시작됩니다!',
      img: KongbuHarvest,
    },
  ];

  const currentStepData = steps.find((step) => step.id === currentStep);

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  useEffect(() => {
    // 온보딩 완료 여부 확인
    const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');

    if (hasSeenOnboarding) {
      if (!isLoggedIn) navigate('/login');
      else navigate('/');
    }
  }, [navigate]);

  const handleLogin = () => {
    // 온보딩 완료 표시
    localStorage.setItem('hasSeenOnboarding', 'true');
    navigate('/login');
  };

  return (
    <CenterLayout>
      <div className='flex min-h-screen flex-col items-center justify-center px-6 py-8'>
        {/* 상단 이전/건너뛰기 버튼 */}
        <div className='mb-8 flex w-full max-w-md items-center justify-between'>
          <span
            onClick={handlePrev}
            className={`cursor-pointer text-sm font-medium transition-colors duration-200 ${
              currentStep === 1
                ? 'cursor-not-allowed text-transparent'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            이전
          </span>

          <span
            onClick={handleLogin}
            className={`cursor-pointer text-sm font-medium transition-colors duration-200 ${
              currentStep === 4
                ? 'cursor-not-allowed text-transparent'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            건너뛰기
          </span>
        </div>

        {/* 메인 콘텐츠 */}
        <div className='mx-auto flex max-w-md flex-1 flex-col items-center justify-center text-center'>
          {/* 이미지 */}
          <div className='mb-1'>
            <img
              src={currentStepData?.img}
              alt={currentStepData?.title}
              className='h-[30vh] w-auto object-contain'
            />
          </div>

          {/* 제목과 부제목 */}
          <h1 className='mb-3 text-3xl font-bold text-gray-800 transition-all duration-500'>
            {currentStepData?.title}
          </h1>
          <h2 className='mb-6 text-lg text-gray-600 transition-all duration-500'>
            {currentStepData?.subtitle}
          </h2>

          {/* 내용 */}
          <p className='mb-12 whitespace-pre-line leading-relaxed text-gray-500 transition-all duration-500'>
            {currentStepData?.content}
          </p>
        </div>

        {/* 단계 표시기 */}
        <div className='mb-6 flex items-center justify-center space-x-4'>
          {Array.from({ length: totalSteps }, (_, index) => (
            <div
              key={index + 1}
              className={`h-3 w-3 rounded-full border-2 transition-all duration-300 ${
                index + 1 === currentStep
                  ? 'border-black bg-black'
                  : 'border-gray-300 bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* 하단 다음/로그인 버튼 */}
        <div className='w-full max-w-md'>
          {currentStep < totalSteps ? (
            <button
              onClick={handleNext}
              className='w-full rounded-full bg-[#8ECC2C] py-3 font-medium text-white shadow-lg transition-all duration-300'
            >
              다음
            </button>
          ) : (
            <button
              onClick={handleLogin}
              className='w-full rounded-full bg-[#8ECC2C] py-3 font-medium text-white shadow-lg transition-all duration-300'
            >
              로그인하기
            </button>
          )}
        </div>
      </div>
    </CenterLayout>
  );
};

export default Landing;
