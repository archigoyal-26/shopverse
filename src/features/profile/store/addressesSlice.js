import { createSlice, nanoid } from '@reduxjs/toolkit';
import { addressService } from '../services/addressService';

// byUser: { [userId]: Address[] } - client state persisted in localStorage (no DummyJSON endpoint exists).
const initialState = { byUser: addressService.load() };

const listFor = (state, userId) => state.byUser[userId] ?? (state.byUser[userId] = []);
const ensureDefault = (list) => {
  if (list.length > 0 && !list.some((a) => a.isDefault)) list[0].isDefault = true;
};

const addressesSlice = createSlice({
  name: 'addresses',
  initialState,
  reducers: {
    addAddress(state, { payload: { userId, address } }) {
      const list = listFor(state, userId);
      const makeDefault = Boolean(address.isDefault) || list.length === 0;
      if (makeDefault) list.forEach((a) => { a.isDefault = false; });
      list.push({ ...address, id: address.id ?? nanoid(), isDefault: makeDefault });
    },
    updateAddress(state, { payload: { userId, address } }) {
      const list = listFor(state, userId);
      const index = list.findIndex((a) => a.id === address.id);
      if (index === -1) return;
      if (address.isDefault) list.forEach((a) => { a.isDefault = false; });
      list[index] = { ...list[index], ...address };
      ensureDefault(list);
    },
    removeAddress(state, { payload: { userId, id } }) {
      state.byUser[userId] = listFor(state, userId).filter((a) => a.id !== id);
      ensureDefault(state.byUser[userId]);
    },
    setDefaultAddress(state, { payload: { userId, id } }) {
      listFor(state, userId).forEach((a) => { a.isDefault = a.id === id; });
    },
  },
});

export const { addAddress, updateAddress, removeAddress, setDefaultAddress } = addressesSlice.actions;
export default addressesSlice.reducer;
