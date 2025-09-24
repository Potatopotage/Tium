import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CenterLayout from '../../layout/CenterLayout';
import Header from '../../components/common/Header';
import { useSubmitSurvey } from '../../hooks/advice/useSubmitSurvey';

// 각 설문 단계 컴포넌트
import Step1_Period from '../../components/advice/survey/Step1_Period';
import Step2_Prefer from '../../components/advice/survey/Step2_Prefer';
import Step3_Dislike from '../../components/advice/survey/Step3_Dislike';
import Step4_Difficulty from '../../components/advice/survey/Step4_Difficulty';
import Step5_Companion from '../../components/advice/survey/Step5_Companion';
import Step6_Frequency from '../../components/advice/survey/Step6_Frequency';
import type { SurveyAnswers } from '../../types/survey';
import SurveyLoading from '../../components/common/SurveyLoading';

const TOTAL_STEPS = 6;

const CropSurveyPage = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<SurveyAnswers>({});
  const { submit, isLoading } = useSubmitSurvey();

  // 이전 단계로 이동하는 함수
  const handlePrevStep = () => {
    if (step > 1) {
      setStep((prevStep) => prevStep - 1);
    } else {
      navigate(-1);
    }
  };

  // 답변을 선택했을 때 실행될 함수
  const handleAnswerSelect = (answer: { [key: string]: any }) => {
    const newAnswers = { ...answers, ...answer };
    setAnswers(newAnswers);

    if (step < TOTAL_STEPS) {
      setStep((prevStep) => prevStep + 1);
    } else {
      submit(newAnswers);
      navigate('/crop-survey/results', { state: { answers: newAnswers } });
    }
  };

  // 현재 단계에 맞는 컴포넌트를 보여주는 함수
  const renderStepComponent = () => {
    switch (step) {
      case 1:
        return <Step1_Period onAnswer={handleAnswerSelect} />;
      case 2:
        return <Step2_Prefer onAnswer={handleAnswerSelect} />;
      case 3:
        return (
          <Step3_Dislike
            onAnswer={handleAnswerSelect}
            preferredCrops={answers.preferredCrops || []}
          />
        );
      case 4:
        return <Step4_Difficulty onAnswer={handleAnswerSelect} />;
      case 5:
        return <Step5_Companion onAnswer={handleAnswerSelect} />;
      case 6:
        return <Step6_Frequency onAnswer={handleAnswerSelect} />;
      default:
        return null;
    }
  };

  return (
    <div className='flex h-screen flex-col bg-gray-50'>
      <Header
        title='작물 추천'
        showBackButton={true}
        onBackClick={handlePrevStep}
      />

      <main className='flex flex-grow justify-center overflow-y-auto'>
        <CenterLayout verticalAlign='top'>
          {/* 진행 상태 바 */}
          <div className='mb-8 pt-8'>
            <div className='mb-1 text-right text-sm text-gray-500'>
              {step} / {TOTAL_STEPS}
            </div>
            <div className='h-2 w-full rounded-full bg-gray-200'>
              <div
                className='h-2 rounded-full bg-[#8ECC2C] transition-all duration-300'
                style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* 현재 단계에 맞는 질문 컴포넌트 렌더링 */}
          <div className='flex-grow'>
            {isLoading ? (
              <SurveyLoading
                message='결과를 분석 중입니다…'
                tips={['농장 조건과 선호도를 함께 고려하고 있어요']}
              />
            ) : (
              renderStepComponent()
            )}
          </div>
        </CenterLayout>
      </main>
    </div>
  );
};

export default CropSurveyPage;
