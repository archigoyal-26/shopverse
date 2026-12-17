import { useMutation } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { couponService } from '../services/couponService';
import { applyCoupon } from '../store/checkoutSlice';

export function useApplyCoupon() {
  const dispatch = useDispatch();
  return useMutation({
    mutationFn: couponService.validate,
    onSuccess: (coupon) => {
      dispatch(applyCoupon(coupon));
      toast.success(`Coupon ${coupon.code} applied`);
    },
  });
}
