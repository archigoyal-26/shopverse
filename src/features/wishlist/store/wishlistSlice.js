import { createSlice } from '@reduxjs/toolkit';
import { wishlistService } from '../services/wishlistService';

const initialState = { ids: wishlistService.load() };

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist(state, { payload }) {
      state.ids = state.ids.includes(payload) ? state.ids.filter((id) => id !== payload) : [...state.ids, payload];
    },
    removeFromWishlist(state, { payload }) {
      state.ids = state.ids.filter((id) => id !== payload);
    },
    clearWishlist(state) {
      state.ids = [];
    },
  },
});

export const { toggleWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
