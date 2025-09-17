import CenterLayout from '../../layout/CenterLayout';
import { useSignOut } from '../../hooks/auth/useSignOut';
import { useAuthStore } from '../../store/useAuthStore';

const MyPage = () => {
  const { isLoading, handleSignOut } = useSignOut();
  const { isLoggedIn } = useAuthStore();

  return (
    <CenterLayout>
      <div className='flex min-h-screen flex-col items-center justify-center'>
        <h1 className='mb-8 text-2xl font-bold'>마이페이지</h1>

        {isLoggedIn ? (
          <button
            onClick={handleSignOut}
            disabled={isLoading}
            className='rounded-lg bg-red-500 px-6 py-3 text-white transition-colors hover:bg-red-600 disabled:cursor-not-allowed disabled:bg-gray-400'
          >
            {isLoading ? '로그아웃 중...' : '로그아웃'}
          </button>
        ) : (
          <p className='text-gray-600'>로그인이 필요합니다.</p>
        )}
      </div>
    </CenterLayout>
  );
};

export default MyPage;
