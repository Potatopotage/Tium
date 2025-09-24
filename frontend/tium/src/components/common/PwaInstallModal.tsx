import { useInstallPrompt } from '../../hooks/common/useInstallPrompt';
import { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import appIcon from '/icons/icon-192x192.png';

const PwaInstallModal = () => {
  const { canInstall, promptInstall } = useInstallPrompt();
  const [isHidden, setIsHidden] = useState(false);
  const { isLoggedIn } = useAuthStore();

  const handleInstallClick = () => {
    promptInstall();
    setIsHidden(true);
  };

  if (!canInstall || !isLoggedIn || isHidden) {
    return null;
  }

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4'
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setIsHidden(true);
        }
      }}
    >
      <div
        className='w-full max-w-md rounded-lg bg-white p-6 shadow-lg'
        role='dialog'
        aria-modal='true'
        aria-labelledby='pwa-modal-title'
      >
        <div className='text-center'>
          <h2
            id='pwa-modal-title'
            className='mb-2 text-lg font-bold text-gray-800'
          >
            앱으로 설치하기
          </h2>
          <p className='mb-6 text-sm text-gray-500'>
            틔움 앱을 홈 화면에 추가하고
            <br />더 빠르고 편리하게 이용하세요.
          </p>

          {/* 앱 아이콘 이미지 */}
          <div className='mb-6 flex justify-center'>
            <img
              src={appIcon}
              alt='틔움 앱 아이콘'
              className='h-24 w-24 rounded-2xl shadow-md'
            />
          </div>

          <div className='flex gap-3'>
            <button
              type='button'
              onClick={() => setIsHidden(true)}
              className='flex-1 rounded-md border border-gray-300 bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500'
            >
              나중에
            </button>
            <button
              type='button'
              onClick={handleInstallClick}
              className='flex-1 rounded-md bg-[#8ECC2C] px-4 py-2 text-sm font-medium text-white hover:bg-[#7CBF2A] focus:outline-none focus:ring-2 focus:ring-[#8ECC2C]'
            >
              설치
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PwaInstallModal;
