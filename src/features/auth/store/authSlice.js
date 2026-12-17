import { createSlice } from '@reduxjs/toolkit';
import { STORAGE_KEYS } from '@/shared/constants';
import { storage } from '@/shared/utils/storage';

// session: { user, accessToken, refreshToken, isDemoUser } | null  (persisted in localStorage)
const initialState = { session: storage.get(STORAGE_KEYS.AUTH, null) };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession(state, { payload }) {
      state.session = payload;
    },
    tokensRefreshed(state, { payload }) {
      if (!state.session) return;
      state.session.accessToken = payload.accessToken;
      state.session.refreshToken = payload.refreshToken;
    },
    updateSessionUser(state, { payload }) {
      if (state.session) state.session.user = { ...state.session.user, ...payload };
    },
    logout(state) {
      state.session = null;
    },
  },
});

export const { setSession, tokensRefreshed, updateSessionUser, logout } = authSlice.actions;
export default authSlice.reducer;
