import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

/** Keeps logged-in users away from /login and /register. */
export default function GuestRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) return <Outlet />;
  const from = location.state?.from;
  return <Navigate to={from ? `${from.pathname}${from.search || ''}` : '/'} replace />;
}
