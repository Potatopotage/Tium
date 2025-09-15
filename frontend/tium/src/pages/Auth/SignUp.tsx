import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import EmailInputWithCheck from '../../components/Auth/EmailInputWithCheck';
import CenterLayout from '../../layout/CenterLayout';
import { useSignUp } from '../../hooks/auth/useSignUp';

const SignUp = () => {
  const {
    formData,
    errors,
    isLoading,
    handleInputChange,
    handleEmailCheckResult,
    handleSignUp,
    isFormValid,
  } = useSignUp();
  return (
    <CenterLayout>
      <div className='mx-auto w-full max-w-sm space-y-8 pt-14'>
        {/* 제목 및 슬로건 */}
        <div className='space-y-2 text-center'>
          <h2 className='text-2xl font-bold text-gray-900'>
            새로운 농장 여정을 시작하세요
          </h2>
          <p className='text-sm text-gray-600'>
            건강한 작물과 함께하는 주말농장
          </p>
        </div>

        {/* 입력 폼 */}
        <div className='space-y-6'>
          <EmailInputWithCheck
            label='이메일'
            placeholder='이메일을 입력해주세요'
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            error={errors.email}
            required
            onEmailCheckResult={handleEmailCheckResult}
          />

          <Input
            label='비밀번호'
            type='password'
            placeholder='비밀번호를 입력해주세요'
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            error={errors.password}
            required
          />

          <Input
            label='비밀번호 확인'
            type='password'
            placeholder='비밀번호를 다시 입력해주세요'
            value={formData.confirmPassword}
            onChange={(e) =>
              handleInputChange('confirmPassword', e.target.value)
            }
            error={errors.confirmPassword}
            required
          />

          <Input
            label='닉네임'
            type='text'
            placeholder='이름을 입력해주세요'
            value={formData.nickname}
            onChange={(e) => handleInputChange('nickname', e.target.value)}
            required
          />

          {/* 성별 선택 */}
          <div className='w-full'>
            <div className='mb-2 block text-sm font-medium text-gray-700'>
              성별<span className='ml-1 text-red-500'>*</span>
            </div>
            <div className='flex space-x-6'>
              <label className='flex cursor-pointer items-center'>
                <input
                  type='radio'
                  name='gender'
                  value='M'
                  checked={formData.gender === 'N'}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  className='mr-3 h-4 w-4 text-green-500 focus:ring-green-500'
                  required
                />
                <span className='text-base text-gray-700'>남</span>
              </label>
              <label className='flex cursor-pointer items-center'>
                <input
                  type='radio'
                  name='gender'
                  value='F'
                  checked={formData.gender === 'F'}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  className='mr-3 h-4 w-4 text-green-500 focus:ring-green-500'
                  required
                />
                <span className='text-base text-gray-700'>여</span>
              </label>
              <label className='flex cursor-pointer items-center'>
                <input
                  type='radio'
                  name='gender'
                  value='N'
                  checked={formData.gender === 'N'}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  className='mr-3 h-4 w-4 text-green-500 focus:ring-green-500'
                  required
                />
                <span className='text-base text-gray-700'>선택안함</span>
              </label>
            </div>
          </div>
          <div className='pt-2'>
            <Button
              disabled={!isFormValid() || isLoading}
              onClick={handleSignUp}
            >
              {isLoading ? '처리중...' : '회원가입'}
            </Button>
            <p className='pb-10 pt-4 text-center text-sm text-gray-600'>
              이미 계정이 있으신가요?{' '}
              <a
                href='/login'
                className='font-medium text-green-500 hover:underline'
              >
                로그인
              </a>
            </p>
          </div>
        </div>

        {/* 하단 링크 */}
        {/* <div className='space-y-4 text-center'> */}
        {/* 약관 - 없으므로 주석처리 추후 필요하면 해제 */}
        {/* <p className='text-xs text-gray-500'>
            회원가입 시{' '}
            <a href='/terms' className='text-green-500 hover:underline'>
              서비스 이용약관
            </a>
            및{' '}
            <a href='/privacy' className='text-green-500 hover:underline'>
              개인정보처리방침
            </a>
            에 동의하게 됩니다.
          </p> */}
        {/* </div> */}
      </div>
    </CenterLayout>
  );
};

export default SignUp;
