import { useQuery } from '@tanstack/react-query';
import { authKeys } from '@/config/queryKeys';
import { authService } from '../services/authService';
import { useAuth } from './useAuth';

/** Validates a DummyJSON session with GET /auth/me (the Axios interceptor refreshes expired tokens). */
export function useSessionValidation() {
  const { isAuthenticated, isDemoUser } = useAuth();
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: authService.getMe,
    enabled: isAuthenticated && !isDemoUser,
    staleTime: 10 * 60 * 1000,
    retry: false,
  });
}
