// SIMULATED: DummyJSON has no order endpoints, so demo orders are stored in localStorage.
// The functions are async to behave like a real API (and to work seamlessly with TanStack Query).
import { STORAGE_KEYS } from '@/shared/constants';
import { sleep } from '@/shared/utils/errors';
import { storage } from '@/shared/utils/storage';

const readAll = () => storage.get(STORAGE_KEYS.ORDERS, []);
const writeAll = (orders) => storage.set(STORAGE_KEYS.ORDERS, orders);

export const orderService = {
  async getOrders(userId) {
    await sleep(250);
    return readAll()
      .filter((o) => String(o.userId) === String(userId))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  async getOrder(orderId) {
    await sleep(150);
    const order = readAll().find((o) => o.id === orderId);
    if (!order) throw new Error('Order not found.');
    return order;
  },

  async createOrder(payload) {
    const order = {
      ...payload,
      id: `ORD-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      status: 'Processing',
    };
    writeAll([order, ...readAll()]);
    return order;
  },

  async cancelOrder(orderId) {
    await sleep(300);
    const orders = readAll();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) throw new Error('Order not found.');
    if (orders[index].status !== 'Processing') throw new Error('Only processing orders can be cancelled.');
    orders[index] = { ...orders[index], status: 'Cancelled', cancelledAt: new Date().toISOString() };
    writeAll(orders);
    return orders[index];
  },
};
