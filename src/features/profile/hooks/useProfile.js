import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { profileKeys } from '@/config/queryKeys';
import { getErrorMessage } from '@/shared/utils/errors';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { updateSessionUser } from '@/features/auth/store/authSlice';
import { profileService } from '../services/profileService';

export function useProfile() {
  const { user, isDemoUser } = useAuth();
  return useQuery({
    queryKey: profileKeys.detail(user?.id),
    queryFn: () => profileService.getProfile({ id: user.id, isDemoUser, user }),
    enabled: Boolean(user),
    placeholderData: user ?? undefined, // show session data immediately while the API call resolves
  });
}

export function useUpdateProfile() {
  const { user, isDemoUser } = useAuth();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values) => profileService.updateProfile({ id: user.id, isDemoUser, values }),
    onSuccess: (values) => {
      dispatch(updateSessionUser(values)); // keep navbar name in sync
      queryClient.setQueryData(profileKeys.detail(user.id), (old) => ({ ...old, ...values }));
      toast.success('Profile updated');
    },
    onError: (e) => toast.error(getErrorMessage(e)),
  });
}
