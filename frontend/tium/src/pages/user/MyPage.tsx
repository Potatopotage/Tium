import CenterLayout from '../../layout/CenterLayout';
import { useSignOut } from '../../hooks/auth/useSignOut';
import { useAuthStore } from '../../store/useAuthStore';
import { useEffect, useMemo, useState } from 'react';
import { getMyProfile } from '../../api/userService';
import ProfileEditModal from '../../components/user/ProfileEditModal';
import type { MyProfileContent } from '../../types/user';
import HarvestedCropsSection from '../../components/user/HarvestedCropsSection';

const MyPage = () => {
  const { isLoading, handleSignOut } = useSignOut();
  const { isLoggedIn } = useAuthStore();

  const [profile, setProfile] = useState<MyProfileContent | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditOpen, setIsEditOpen] = useState<boolean>(false);

  const toDisplay = useMemo(
    () => ({
      text: (value?: string | null): string => {
        if (!value) return '없음';
        const trimmed = value.trim();
        if (trimmed.length === 0) return '없음';
        return trimmed;
      },
      number: (value?: number | null) => {
        if (value === null || value === undefined) return '없음';
        return String(value);
      },
      gender: (value?: string | null) => {
        if (value === null || value === undefined || value.trim().length === 0)
          return '없음';
        if (value === 'M') return '남';
        if (value === 'F') return '여';
        return value;
      },
    }),
    []
  );

  useEffect(() => {
    if (!isLoggedIn) return;
    let mounted = true;
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await getMyProfile();
        if (res.success && mounted) {
          setProfile(res.content);
        }
        if (!res.success && mounted) {
          setError(res.message || '프로필을 불러오지 못했습니다.');
        }
      } catch {
        if (mounted) setError('프로필을 불러오지 못했습니다.');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchProfile();
    return () => {
      mounted = false;
    };
  }, [isLoggedIn]);

  const refetchProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getMyProfile();
      if (res.success) {
        setProfile(res.content);
      } else {
        setError(res.message || '프로필을 불러오지 못했습니다.');
      }
    } catch {
      setError('프로필을 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <CenterLayout>
      <div className='mt-3 flex flex-col'>
        {!isLoggedIn ? (
          <p className='text-gray-600'>로그인이 필요합니다.</p>
        ) : (
          <>
            <div className='w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm'>
              <div className='mb-4 flex items-center justify-between'>
                <h2 className='text-lg font-semibold'>내 프로필</h2>
                <button
                  className='bg-white p-2 text-gray-400 hover:text-gray-600'
                  onClick={() => setIsEditOpen(true)}
                  aria-label='프로필 수정'
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='20'
                    height='20'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    className='lucide lucide-pencil-line-icon lucide-pencil-line'
                  >
                    <path d='M13 21h8' />
                    <path d='m15 5 4 4' />
                    <path d='M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z' />
                  </svg>
                </button>
              </div>
              {loading && <p className='text-gray-500'>불러오는 중...</p>}
              {error && !loading && <p className='text-red-500'>{error}</p>}
              {!loading && !error && (
                <dl className='space-y-3'>
                  <div className='flex items-center justify-between'>
                    <dt className='text-gray-500'>이메일</dt>
                    <dd className='font-medium'>
                      {toDisplay.text(profile?.email)}
                    </dd>
                  </div>
                  <div className='flex items-center justify-between'>
                    <dt className='text-gray-500'>닉네임</dt>
                    <dd className='font-medium'>
                      {toDisplay.text(profile?.nickname)}
                    </dd>
                  </div>
                  <div className='flex items-center justify-between'>
                    <dt className='text-gray-500'>나이</dt>
                    <dd className='font-medium'>
                      {toDisplay.number(profile?.age)}
                    </dd>
                  </div>
                  <div className='flex items-center justify-between'>
                    <dt className='text-gray-500'>성별</dt>
                    <dd className='font-medium'>
                      {toDisplay.gender(profile?.gender)}
                    </dd>
                  </div>
                  <div className='flex items-center justify-between'>
                    <dt className='text-gray-500'>주소</dt>
                    <dd className='font-medium'>
                      {toDisplay.text(profile?.address)}
                    </dd>
                  </div>
                </dl>
              )}
            </div>

            <HarvestedCropsSection />

            <button
              onClick={handleSignOut}
              disabled={isLoading}
              className='mb-6 mt-6 bg-transparent p-0 text-base font-bold text-gray-300 underline underline-offset-4 transition-colors hover:text-gray-400 disabled:cursor-not-allowed'
            >
              {isLoading ? '로그아웃 중...' : '로그아웃'}
            </button>
            <ProfileEditModal
              isOpen={isEditOpen}
              onClose={() => setIsEditOpen(false)}
              profile={profile}
              onSuccess={refetchProfile}
            />
          </>
        )}
      </div>
    </CenterLayout>
  );
};

export default MyPage;
