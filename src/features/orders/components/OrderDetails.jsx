import { PAYMENT_METHODS } from '@/shared/constants';
import { finalPrice, formatCurrency } from '@/shared/utils/format';

/** Read-only breakdown of a stored order (items, address, payment, totals). */
export default function OrderDetails({ order }) {
  const method = PAYMENT_METHODS.find((m) => m.id === order.paymentMethod)?.label ?? order.paymentMethod;
  const t = order.totals;
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <ul className="divide-y divide-slate-100">
        {order.items.map((item) => (
          <li key={item.id} className="flex items-center gap-4 py-3">
            <img src={item.thumbnail} alt="" className="h-14 w-14 rounded-lg bg-slate-100 object-contain" />
            <div className="min-w-0 flex-1">
              <p className="line-clamp-1 text-sm font-semibold">{item.title}</p>
              <p className="text-xs text-slate-500">Qty {item.quantity} × {formatCurrency(finalPrice(item.price, item.discountPercentage))}</p>
            </div>
            <p className="text-sm font-bold">{formatCurrency(finalPrice(item.price, item.discountPercentage) * item.quantity)}</p>
          </li>
        ))}
      </ul>
      <div className="space-y-4 text-sm">
        <div>
          <h4 className="font-semibold">Shipping to</h4>
          <p className="text-slate-600">{order.address.fullName}</p>
          <p className="text-slate-500">{order.address.line1}{order.address.line2 ? `, ${order.address.line2}` : ''}</p>
          <p className="text-slate-500">{order.address.city}, {order.address.state} {order.address.postalCode}</p>
        </div>
        <div>
          <h4 className="font-semibold">Payment</h4>
          <p className="text-slate-600">{method}</p>
          <p className="text-slate-500">{order.payment?.status} {order.payment?.transactionId && `· ${order.payment.transactionId}`}</p>
        </div>
        <dl className="space-y-1 border-t border-slate-100 pt-3 text-slate-600">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatCurrency(t.subtotal)}</dd></div>
          {t.couponDiscount > 0 && <div className="flex justify-between text-emerald-600"><dt>Coupon {order.coupon?.code}</dt><dd>-{formatCurrency(t.couponDiscount)}</dd></div>}
          <div className="flex justify-between"><dt>Shipping</dt><dd>{t.shipping === 0 ? 'Free' : formatCurrency(t.shipping)}</dd></div>
          <div className="flex justify-between"><dt>Tax</dt><dd>{formatCurrency(t.tax)}</dd></div>
          <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-slate-900"><dt>Total</dt><dd>{formatCurrency(t.total)}</dd></div>
        </dl>
      </div>
    </div>
  );
}
