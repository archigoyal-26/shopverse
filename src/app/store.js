import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@/features/auth/store/authSlice';
import cartReducer from '@/features/cart/store/cartSlice';
import wishlistReducer from '@/features/wishlist/store/wishlistSlice';
import addressesReducer from '@/features/profile/store/addressesSlice';
import checkoutReducer from '@/features/checkout/store/checkoutSlice';
import { STORAGE_KEYS } from '@/shared/constants';
import { storage } from '@/shared/utils/storage';

/**
 * Redux holds CLIENT state only (session, cart ids, wishlist ids, addresses, checkout UI).
 * Server data (products, categories, users, carts...) lives in the TanStack Query cache.
 */
export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    addresses: addressesReducer,
    checkout: checkoutReducer,
  },
});

// Persist the slices that must survive a refresh (demo persistence via localStorage).
const persisted = [
  ['auth', STORAGE_KEYS.AUTH, (s) => s.auth.session],
  ['cart', STORAGE_KEYS.CART, (s) => s.cart.items],
  ['wishlist', STORAGE_KEYS.WISHLIST, (s) => s.wishlist.ids],
  ['addresses', STORAGE_KEYS.ADDRESSES, (s) => s.addresses.byUser],
];
const previous = {};

store.subscribe(() => {
  const state = store.getState();
  persisted.forEach(([name, key, pick]) => {
    const value = pick(state);
    if (previous[name] !== value) {
      previous[name] = value;
      storage.set(key, value);
    }
  });
});
