export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com';

export const STORAGE_KEYS = {
  AUTH: 'shopverse.auth',
  CART: 'shopverse.cart',
  WISHLIST: 'shopverse.wishlist',
  ADDRESSES: 'shopverse.addresses',
  ORDERS: 'shopverse.orders',
  DEMO_USERS: 'shopverse.demoUsers',
  PROFILE_OVERRIDES: 'shopverse.profileOverrides',
};

export const PAGE_SIZE = 12;

export const SORT_OPTIONS = [
  { value: '', label: 'Featured', sortBy: undefined, order: undefined },
  { value: 'price-asc', label: 'Price: Low to High', sortBy: 'price', order: 'asc' },
  { value: 'price-desc', label: 'Price: High to Low', sortBy: 'price', order: 'desc' },
  { value: 'rating-desc', label: 'Top Rated', sortBy: 'rating', order: 'desc' },
  { value: 'rating-asc', label: 'Lowest Rated', sortBy: 'rating', order: 'asc' },
];

// SIMULATED: DummyJSON has no coupon endpoint, so coupons are validated locally.
export const COUPONS = {
  SAVE10: { type: 'percent', value: 10, label: '10% off your items' },
  WELCOME20: { type: 'percent', value: 20, label: '20% off your items' },
  FREESHIP: { type: 'shipping', value: 0, label: 'Free shipping' },
};

export const SHIPPING = { flatRate: 5.99, freeThreshold: 100 };
export const TAX_RATE = 0.08;

export const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card', description: 'Simulated - no card details are collected.' },
  { id: 'paypal', label: 'PayPal', description: 'Simulated wallet payment.' },
  { id: 'cod', label: 'Cash on Delivery', description: 'Pay when your order arrives.' },
];

export const DEMO_CREDENTIALS = { username: 'emilys', password: 'emilyspass' };
