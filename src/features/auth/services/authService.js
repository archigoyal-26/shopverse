import { api } from '@/config/axios';
import { demoUserService } from './demoUserService';

export const authService = {
  /**
   * Locally registered demo users are checked first; everything else goes to
   * POST https://dummyjson.com/auth/login (real API call).
   */
  async login({ username, password }) {
    const demoUser = await demoUserService.authenticate(username, password);
    if (demoUser) {
      return { user: demoUser, accessToken: `demo-token-${demoUser.id}`, refreshToken: null, isDemoUser: true };
    }
    const { data } = await api.post('/auth/login', { username, password, expiresInMins: 60 });
    const { accessToken, refreshToken, ...user } = data;
    return { user, accessToken, refreshToken, isDemoUser: false };
  },

  /** GET /auth/me - validates the current access token. */
  getMe: () => api.get('/auth/me').then((r) => r.data),

  /** POST /auth/refresh (also used automatically by the Axios interceptor). */
  refresh: (refreshToken) =>
    api.post('/auth/refresh', { refreshToken, expiresInMins: 60 }).then((r) => r.data),

  /** FRONTEND-ONLY demo registration (DummyJSON cannot persist new users). */
  async register(values) {
    const user = await demoUserService.register(values);
    return { user, accessToken: `demo-token-${user.id}`, refreshToken: null, isDemoUser: true };
  },

  /** GET /users - used to show real demo credentials on the login page. */
  getDemoAccounts: () =>
    api.get('/users', { params: { limit: 4, select: 'id,firstName,lastName,username,password,image' } }).then((r) => r.data.users),
};
