import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { cartKeys } from '@/config/queryKeys';
import { getErrorMessage } from '@/shared/utils/errors';
import { cartService } from '../services/cartService';

export function useRemoteCarts(userId, enabled = true) {
  return useQuery({
    queryKey: cartKeys.remote(userId),
    queryFn: () => cartService.getUserCarts(userId),
    enabled: Boolean(userId) && enabled,
    select: (data) => data.carts,
  });
}

function useRemoteMutation(userId, mutationFn, successMessage) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => {
      toast.success(successMessage);
      queryClient.invalidateQueries({ queryKey: cartKeys.remote(userId) });
    },
    onError: (e) => toast.error(getErrorMessage(e)),
  });
}

export const useCreateRemoteCart = (userId) =>
  useRemoteMutation(userId, cartService.addCart, 'POST /carts/add succeeded (simulated by DummyJSON)');
export const useUpdateRemoteCart = (userId) =>
  useRemoteMutation(userId, cartService.updateCart, 'Cart update succeeded (simulated by DummyJSON)');
export const useDeleteRemoteCart = (userId) =>
  useRemoteMutation(userId, cartService.deleteCart, 'DELETE /carts/:id succeeded (simulated by DummyJSON)');
