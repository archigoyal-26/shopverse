import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiTag, FiX } from 'react-icons/fi';
import Spinner from '@/shared/components/Spinner';
import { COUPONS } from '@/shared/constants';
import { removeCoupon } from '@/features/checkout/store/checkoutSlice';
import { useApplyCoupon } from '@/features/checkout/hooks/useApplyCoupon';

export default function CouponBox() {
  const dispatch = useDispatch();
  const coupon = useSelector((s) => s.checkout.coupon);
  const [code, setCode] = useState('');
  const apply = useApplyCoupon();

  const submit = () => {
    if (!code.trim()) return;
    apply.mutate(code, { onSuccess: () => setCode('') });
  };
  // Not a <form>: the coupon box is rendered inside the checkout <form> and forms cannot nest.
  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submit();
    }
  };

  if (coupon) {
    return (
      <div className="flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2.5 text-sm text-emerald-800">
        <span className="flex items-center gap-2"><FiTag /> <strong>{coupon.code}</strong> · {coupon.label}</span>
        <button type="button" onClick={() => dispatch(removeCoupon())} aria-label="Remove coupon" className="rounded p-1 hover:bg-emerald-100"><FiX /></button>
      </div>
    );
  }

  return (
    <div role="group" aria-label="Coupon code">
      <div className="flex gap-2">
        <input value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={onKeyDown} placeholder="Coupon code" aria-label="Coupon code" className="input !py-2 uppercase" />
        <button type="button" onClick={submit} disabled={apply.isPending} className="btn btn-secondary !py-2">{apply.isPending ? <Spinner className="h-4 w-4" /> : 'Apply'}</button>
      </div>
      {apply.isError && <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">{apply.error.message}</p>}
      <p className="mt-1.5 text-xs text-slate-400">Try {Object.keys(COUPONS).join(', ')}</p>
    </div>
  );
}
