import { useNavigate, useLocation } from 'react-router-dom';

function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      id: 'schedule',
      label: '추천',
      icon: (
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='24'
          height='24'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
          className='lucide lucide-sparkles-icon lucide-sparkles'
        >
          <path d='M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z' />
          <path d='M20 2v4' />
          <path d='M22 4h-4' />
          <circle cx='4' cy='20' r='2' />
        </svg>
      ),
      // 추후 경로 입력
      path: '#',
    },
    {
      id: 'home',
      label: '홈',
      icon: (
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='24'
          height='24'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
          className='lucide lucide-house-icon lucide-house'
        >
          <path d='M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8' />
          <path d='M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' />
        </svg>
      ),
      path: '/',
    },
    {
      id: 'mypage',
      label: '마이',
      icon: (
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='24'
          height='24'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
          className='lucide lucide-circle-user-icon lucide-circle-user'
        >
          <circle cx='12' cy='12' r='10' />
          <circle cx='12' cy='10' r='3' />
          <path d='M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662' />
        </svg>
      ),
      // 추후 경로 입력
      path: '/mypage',
    },
  ];

  const handleNavClick = (path: string) => {
    navigate(path);
  };

  // 현재 경로 탐색
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <footer className='border-t border-gray-200'>
      <div
        className='flex items-center justify-around'
        style={{ paddingTop: '5px', paddingBottom: '5px' }}
      >
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.path)}
              className='flex flex-col items-center bg-white px-4'
              style={{ paddingTop: '5px', paddingBottom: '5px' }}
            >
              <div
                className={`mb-1 ${active ? 'text-green-500' : 'text-gray-500'}`}
              >
                {item.icon}
              </div>
              <span
                className={`text-xs ${active ? 'text-green-500' : 'text-gray-500'}`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </footer>
  );
}

export default Footer;
