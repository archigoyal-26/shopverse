// Reusable, consistent query-key factories for every feature.
export const productKeys = {
  all: ['products'],
  list: (filters) => ['products', 'list', filters],
  featured: (params) => ['products', 'featured', params],
  detail: (id) => ['products', 'detail', Number(id)],
  categories: () => ['products', 'categories'],
  suggestions: (term) => ['products', 'suggestions', term],
  related: (category, excludeId) => ['products', 'related', category, Number(excludeId)],
};

export const authKeys = {
  me: () => ['auth', 'me'],
  demoAccounts: () => ['users', 'demo-accounts'],
};

export const profileKeys = {
  detail: (userId) => ['profile', String(userId)],
};

export const cartKeys = {
  remote: (userId) => ['carts', 'user', String(userId)],
};

export const orderKeys = {
  all: ['orders'],
  list: (userId) => ['orders', 'list', String(userId)],
  detail: (orderId) => ['orders', 'detail', orderId],
};
