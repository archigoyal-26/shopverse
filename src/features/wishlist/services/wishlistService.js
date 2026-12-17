import { STORAGE_KEYS } from '@/shared/constants';
import { storage } from '@/shared/utils/storage';

// The wishlist has no backend in DummyJSON, so persistence is localStorage-only (demo).
export const wishlistService = {
  load: () => storage.get(STORAGE_KEYS.WISHLIST, []),
};
