import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { orderKeys } from '@/config/queryKeys';
import { getErrorMessage } from '@/shared/utils/errors';
import { clearCart } from '@/features/cart/store/cartSlice';
import { orderService } from '@/features/orders/services/orderService';
import { paymentService } from '../services/paymentService';
import { resetCheckout } from '../store/checkoutSlice';

/** Simulated payment -> simulated order creation -> cache invalidation -> redirect. */
export function usePlaceOrder() {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (payload) => {
      const payment = await paymentService.process({ method: payload.paymentMethod, outcome: payload.paymentOutcome });
      return orderService.createOrder({ ...payload, payment });
    },
    onSuccess: (order) => {
      navigate(`/order-success/${order.id}`, { replace: true });
      dispatch(clearCart());
      dispatch(resetCheckout());
      queryClient.setQueryData(orderKeys.detail(order.id), order);
      queryClient.invalidateQueries({ queryKey: orderKeys.all });
      toast.success('Order placed successfully!');
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
