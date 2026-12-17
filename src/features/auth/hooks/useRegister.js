import { useMutation } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { getErrorMessage } from '@/shared/utils/errors';
import { authService } from '../services/authService';
import { setSession } from '../store/authSlice';

export function useRegister() {
  const dispatch = useDispatch();
  return useMutation({
    mutationFn: authService.register,
    onSuccess: (session) => {
      dispatch(setSession(session));
      toast.success(`Account created. Welcome, ${session.user.firstName}!`);
    },
    onError: (error) => toast.error(getErrorMessage(error, 'Registration failed.')),
  });
}
