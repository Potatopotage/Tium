import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isLoggedIn } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/welcome');
    }
  }, [isLoggedIn, navigate]);

  // 로그인되어 있지 않으면 null 반환 (리다이렉트)
  if (!isLoggedIn) {
    return null;
  }

  // 로그인되어 있으면 children 렌더링
  return <>{children}</>;
}

export default ProtectedRoute;
