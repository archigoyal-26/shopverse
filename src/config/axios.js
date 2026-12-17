import axios from 'axios';
import { API_BASE_URL, STORAGE_KEYS } from '@/shared/constants';
import { storage } from '@/shared/utils/storage';

/** Centralised Axios instance used by every service file. */
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const session = storage.get(STORAGE_KEYS.AUTH);
  // Demo (locally registered) users have no real DummyJSON token.
  if (session?.accessToken && !session.isDemoUser && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${session.accessToken}`;
  }
  return config;
});

let refreshPromise = null;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const session = storage.get(STORAGE_KEYS.AUTH);
    const isAuthCall = original?.url?.includes('/auth/login') || original?.url?.includes('/auth/refresh');

    if (
      error.response?.status === 401 &&
      original &&
      !original._retry &&
      !isAuthCall &&
      session?.refreshToken &&
      !session.isDemoUser
    ) {
      original._retry = true;
      try {
        refreshPromise =
          refreshPromise ||
          axios
            .post(`${API_BASE_URL}/auth/refresh`, { refreshToken: session.refreshToken, expiresInMins: 60 })
            .finally(() => {
              refreshPromise = null;
            });
        const { data } = await refreshPromise;
        storage.set(STORAGE_KEYS.AUTH, { ...session, accessToken: data.accessToken, refreshToken: data.refreshToken });
        window.dispatchEvent(new CustomEvent('auth:token-refreshed', { detail: data }));
        original.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(original);
      } catch {
        window.dispatchEvent(new Event('auth:logout'));
      }
    }
    return Promise.reject(error);
  }
);
