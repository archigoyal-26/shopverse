import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { orderKeys } from '@/config/queryKeys';
import { getErrorMessage } from '@/shared/utils/errors';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { orderService } from '../services/orderService';

export function useOrders() {
  const { user } = useAuth();
  return useQuery({
    queryKey: orderKeys.list(user?.id),
    queryFn: () => orderService.getOrders(user.id),
    enabled: Boolean(user),
  });
}

export function useOrder(orderId) {
  return useQuery({
    queryKey: orderKeys.detail(orderId),
    queryFn: () => orderService.getOrder(orderId),
    enabled: Boolean(orderId),
    retry: false,
  });
}

export function useCancelOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: orderService.cancelOrder,
    onSuccess: (order) => {
      queryClient.setQueryData(orderKeys.detail(order.id), order);
      queryClient.invalidateQueries({ queryKey: orderKeys.all });
      toast.success(`Order ${order.id} cancelled`);
    },
    onError: (e) => toast.error(getErrorMessage(e)),
  });
}
