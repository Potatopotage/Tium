interface SurveyProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

const SurveyProgressBar = ({
  currentStep,
  totalSteps,
}: SurveyProgressBarProps) => {
  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className='h-2 w-full rounded-full bg-gray-200'>
      <div
        className='h-full rounded-full transition-all duration-300 ease-in-out'
        style={{ width: `${progressPercentage}%`, backgroundColor: '#8ECC2C' }}
      ></div>
    </div>
  );
};

export default SurveyProgressBar;
