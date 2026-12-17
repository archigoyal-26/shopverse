// SIMULATED: no real payment gateway is used and no card data is ever collected.
import { sleep } from '@/shared/utils/errors';

export const paymentService = {
  async process({ method, outcome }) {
    await sleep(1500);
    if (outcome === 'failure') {
      throw new Error('Payment declined (simulated). Please retry, or choose another payment method.');
    }
    return {
      transactionId: `SIM-${Date.now().toString(36).toUpperCase()}`,
      status: method === 'cod' ? 'Pay on delivery' : 'Paid (simulated)',
    };
  },
};
