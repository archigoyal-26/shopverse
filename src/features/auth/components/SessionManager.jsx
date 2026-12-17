import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { logout, tokensRefreshed } from '../store/authSlice';
import { useSessionValidation } from '../hooks/useSessionValidation';

/** Renders nothing. Wires Axios auth events into Redux and validates the stored session. */
export default function SessionManager() {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  useEffect(() => {
    const onExpired = () => {
      dispatch(logout());
      queryClient.clear();
      toast.error('Your session expired. Please log in again.');
    };
    const onRefreshed = (e) => dispatch(tokensRefreshed(e.detail));
    window.addEventListener('auth:logout', onExpired);
    window.addEventListener('auth:token-refreshed', onRefreshed);
    return () => {
      window.removeEventListener('auth:logout', onExpired);
      window.removeEventListener('auth:token-refreshed', onRefreshed);
    };
  }, [dispatch, queryClient]);

  useSessionValidation();
  return null;
}
