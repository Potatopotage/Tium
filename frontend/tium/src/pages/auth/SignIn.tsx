import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import CenterLayout from '../../layout/CenterLayout';
import kongbuImage from '../../../public/assets/kongbu/kongbu_basic.png';
import { useSignIn } from '../../hooks/auth/useSignIn';

const SignIn = () => {
  const {
    formData,
    errors,
    isLoading,
    handleInputChange,
    handleSignIn,
    isFormValid,
  } = useSignIn();
  return (
    <CenterLayout>
      <div className='mx-auto w-full max-w-sm space-y-8 pt-10'>
        {/* 콩부 캐릭터 이미지 */}
        <div className='flex justify-center'>
          <img
            src={kongbuImage}
            alt='콩부 캐릭터'
            className='h-48 w-48 object-contain'
          />
        </div>

        {/* 환영 메시지 */}
        <div className='space-y-2 text-center'>
          <h1 className='text-2xl font-bold'>
            <span className='text-green-500'>틔움</span>에 오신 걸 환영합니다
          </h1>
          <p className='text-sm text-gray-600'>
            나만의 농장에서 건강한 작물을 키워보세요
          </p>
        </div>

        {/* 입력 폼 */}
        <div className='space-y-6'>
          <Input
            label='이메일'
            type='email'
            placeholder='이메일을 입력해주세요'
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            error={errors.email}
            required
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
          <div>
            <Button
              onClick={handleSignIn}
              disabled={!isFormValid() || isLoading}
            >
              {isLoading ? '로그인 중...' : '로그인'}
            </Button>

            {/* 회원가입 링크 */}
            <p className='pb-10 pt-4 text-center text-sm text-gray-600'>
              계정이 없으신가요?{' '}
              <a
                href='/signup'
                className='font-medium text-green-500 hover:underline'
              >
                회원가입
              </a>
            </p>
          </div>
        </div>
      </div>
    </CenterLayout>
  );
};

export default SignIn;
