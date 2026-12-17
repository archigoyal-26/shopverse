import { api } from '@/config/axios';

// NOTE: DummyJSON *simulates* POST / PUT / PATCH / DELETE - responses look real but nothing is persisted.
export const cartService = {
  getCarts: () => api.get('/carts').then((r) => r.data),
  getUserCarts: (userId) => api.get(`/carts/user/${userId}`).then((r) => r.data),
  addCart: ({ userId, products }) => api.post('/carts/add', { userId, products }).then((r) => r.data),
  updateCart: ({ id, products, merge = false, method = 'PUT' }) =>
    api.request({ url: `/carts/${id}`, method, data: { merge, products } }).then((r) => r.data),
  deleteCart: (id) => api.delete(`/carts/${id}`).then((r) => r.data),
};
