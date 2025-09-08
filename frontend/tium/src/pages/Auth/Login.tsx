import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import CenterLayout from '../../layout/CenterLayout';

const Login = () => {
  return (
    <CenterLayout>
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
    </CenterLayout>
  );
};

export default Login;
