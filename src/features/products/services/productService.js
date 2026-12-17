import { api } from '@/config/axios';

const unwrap = (res) => res.data;

export const productService = {
  /** GET /products | /products/search?q= | /products/category/:slug - with sorting + pagination */
  getProducts: ({ q, category, limit = 12, skip = 0, sortBy, order, select } = {}) => {
    let url = '/products';
    if (q) url = '/products/search';
    else if (category) url = `/products/category/${encodeURIComponent(category)}`;
    return api.get(url, { params: { q: q || undefined, limit, skip, sortBy, order, select } }).then(unwrap);
  },

  /** GET /products/:id */
  getProduct: (id) => api.get(`/products/${id}`).then(unwrap),

  /** GET /products/categories -> [{ slug, name, url }] */
  getCategories: () => api.get('/products/categories').then(unwrap),
};
