import { createSlice } from '@reduxjs/toolkit';
import { STORAGE_KEYS } from '@/shared/constants';
import { storage } from '@/shared/utils/storage';

// Only ids + quantities live in Redux; product details come from TanStack Query.
const initialState = { items: storage.get(STORAGE_KEYS.CART, []) };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, { payload: { id, quantity = 1 } }) {
      const existing = state.items.find((i) => i.id === id);
      if (existing) existing.quantity += quantity;
      else state.items.push({ id, quantity });
    },
    mergeItems(state, { payload }) {
      payload.forEach(({ id, quantity }) => {
        const existing = state.items.find((i) => i.id === id);
        if (existing) existing.quantity = Math.max(existing.quantity, quantity);
        else state.items.push({ id, quantity });
      });
    },
    setQuantity(state, { payload: { id, quantity } }) {
      const item = state.items.find((i) => i.id === id);
      if (item) item.quantity = Math.max(1, quantity);
    },
    removeItem(state, { payload }) {
      state.items = state.items.filter((i) => i.id !== payload);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addItem, mergeItems, setQuantity, removeItem, clearCart } = cartSlice.actions;
export const selectCartCount = (state) => state.cart.items.reduce((n, i) => n + i.quantity, 0);
export default cartSlice.reducer;
