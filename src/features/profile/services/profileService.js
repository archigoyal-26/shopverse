import { api } from '@/config/axios';
import { STORAGE_KEYS } from '@/shared/constants';
import { storage } from '@/shared/utils/storage';

const readOverrides = () => storage.get(STORAGE_KEYS.PROFILE_OVERRIDES, {});

export const profileService = {
  /** GET /users/:id for DummyJSON users, merged with the user's locally saved edits. */
  async getProfile({ id, isDemoUser, user }) {
    const overrides = readOverrides()[String(id)] || {};
    if (isDemoUser) return { ...user, ...overrides };
    const { data } = await api.get(`/users/${id}`);
    return { ...data, ...overrides };
  },

  /**
   * PUT /users/:id is called for DummyJSON users (the API simulates it), and the edit is
   * saved to localStorage so it survives a refresh.
   */
  async updateProfile({ id, isDemoUser, values }) {
    if (!isDemoUser) await api.put(`/users/${id}`, values);
    const all = readOverrides();
    all[String(id)] = { ...(all[String(id)] || {}), ...values };
    storage.set(STORAGE_KEYS.PROFILE_OVERRIDES, all);
    return values;
  },
};
