import { SHIPPING, TAX_RATE } from '@/shared/constants';

const round = (n) => Math.round(n * 100) / 100;

/**
 * lines: [{ product, quantity }] (only lines whose product has loaded)
 * coupon: { type: 'percent' | 'shipping', value } | null
 */
export function calculateTotals(lines, coupon = null) {
  const itemCount = lines.reduce((n, l) => n + l.quantity, 0);
  const listTotal = round(lines.reduce((s, l) => s + l.product.price * l.quantity, 0));
  const productDiscount = round(
    lines.reduce((s, l) => s + l.product.price * l.quantity * ((l.product.discountPercentage || 0) / 100), 0)
  );
  const subtotal = round(listTotal - productDiscount);
  const couponDiscount = coupon?.type === 'percent' ? round((subtotal * coupon.value) / 100) : 0;
  const afterCoupon = round(subtotal - couponDiscount);
  let shipping = 0;
  if (lines.length > 0 && coupon?.type !== 'shipping' && afterCoupon < SHIPPING.freeThreshold) {
    shipping = SHIPPING.flatRate;
  }
  const tax = round(afterCoupon * TAX_RATE);
  const total = round(afterCoupon + shipping + tax);
  return { itemCount, listTotal, productDiscount, subtotal, couponDiscount, shipping, tax, total };
}
