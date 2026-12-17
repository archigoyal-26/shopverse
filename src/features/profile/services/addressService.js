import { STORAGE_KEYS } from '@/shared/constants';
import { storage } from '@/shared/utils/storage';

// Addresses are demo data kept in localStorage (DummyJSON has no address endpoint).
export const addressService = {
  load: () => storage.get(STORAGE_KEYS.ADDRESSES, {}),
};
