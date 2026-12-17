import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { logout as logoutAction } from '../store/authSlice';

export function useAuth() {
  const session = useSelector((s) => s.auth.session);
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  const logout = useCallback(() => {
    dispatch(logoutAction());
    queryClient.clear(); // drop every user-specific cache entry
    toast.success('You have been logged out.');
  }, [dispatch, queryClient]);

  return {
    session,
    user: session?.user ?? null,
    isAuthenticated: Boolean(session?.accessToken),
    isDemoUser: Boolean(session?.isDemoUser),
    logout,
  };
}
