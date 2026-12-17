import { createSlice } from '@reduxjs/toolkit';
import { logout } from '@/features/auth/store/authSlice';

// Checkout UI state (not persisted): chosen address, payment method, simulated outcome, coupon.
const initialState = {
  addressId: null,
  paymentMethod: 'card',
  paymentOutcome: 'success', // 'success' | 'failure' (simulation switch)
  coupon: null, // { code, type, value, label }
};

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    setAddress(state, { payload }) { state.addressId = payload; },
    setPaymentMethod(state, { payload }) { state.paymentMethod = payload; },
    setPaymentOutcome(state, { payload }) { state.paymentOutcome = payload; },
    applyCoupon(state, { payload }) { state.coupon = payload; },
    removeCoupon(state) { state.coupon = null; },
    resetCheckout: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(logout, () => initialState);
  },
});

export const { setAddress, setPaymentMethod, setPaymentOutcome, applyCoupon, removeCoupon, resetCheckout } = checkoutSlice.actions;
export default checkoutSlice.reducer;
