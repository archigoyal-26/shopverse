// SIMULATED: DummyJSON has no coupon endpoint, so codes are validated locally with a short delay.
import { COUPONS } from '@/shared/constants';
import { sleep } from '@/shared/utils/errors';

export const couponService = {
  async validate(rawCode) {
    await sleep(400);
    const code = rawCode.trim().toUpperCase();
    const coupon = COUPONS[code];
    if (!coupon) throw new Error('Invalid or expired coupon code.');
    return { code, ...coupon };
  },
};
