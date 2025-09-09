import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import CenterLayout from '../../layout/CenterLayout';
import kongbuImage from '../../assets/kongbu/kongbu_basic.png';

const Login = () => {
  return (
    <CenterLayout>
      <div className='mx-auto w-full max-w-sm space-y-8'>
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
            required
          />

          <Input
            label='비밀번호'
            type='password'
            placeholder='비밀번호를 입력해주세요'
            required
          />

          <Button>로그인</Button>
        </div>

        {/* 회원가입 링크 */}
        <div className='text-center'>
          <p className='text-sm text-gray-600'>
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
    </CenterLayout>
  );
};

export default Login;
