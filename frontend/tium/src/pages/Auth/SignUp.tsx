import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import CenterLayout from '../../layout/CenterLayout';

const SignUp = () => {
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
          <Input
            label='닉네임'
            type='text'
            placeholder='이름을 입력해주세요'
            required
          />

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

          <Input
            label='비밀번호 확인'
            type='password'
            placeholder='비밀번호를 다시 입력해주세요'
            required
          />
          <div className='pt-2'>
            <Button>회원가입</Button>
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
