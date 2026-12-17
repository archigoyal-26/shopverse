import { formatCurrency } from '@/shared/utils/format';
import { SHIPPING } from '@/shared/constants';
import CouponBox from './CouponBox';

function Row({ label, value, tone }) {
  return (
    <div className={`flex justify-between text-sm ${tone === 'green' ? 'text-emerald-600' : 'text-slate-600'}`}>
      <dt>{label}</dt><dd className="font-medium">{value}</dd>
    </div>
  );
}

/** Totals card shared by the cart and checkout pages. `children` is the call-to-action area. */
export default function OrderSummary({ totals, children, lines }) {
  const hasLines = totals.itemCount > 0;
  return (
    <aside className="card h-fit p-6 lg:sticky lg:top-28">
      <h2 className="mb-4 text-lg font-bold">Order summary</h2>
      {lines && (
        <ul className="mb-4 max-h-48 space-y-3 overflow-y-auto border-b border-slate-100 pb-4">
          {lines.filter((l) => l.product).map((l) => (
            <li key={l.id} className="flex items-center gap-3 text-sm">
              <img src={l.product.thumbnail} alt="" className="h-12 w-12 rounded-lg bg-slate-100 object-contain" />
              <span className="line-clamp-2 flex-1">{l.product.title} <span className="text-slate-400">× {l.quantity}</span></span>
            </li>
          ))}
        </ul>
      )}
      <div className="mb-4"><CouponBox /></div>
      <dl className="space-y-2.5">
        <Row label={`Items (${totals.itemCount})`} value={formatCurrency(totals.listTotal)} />
        {totals.productDiscount > 0 && <Row label="Product discounts" value={`-${formatCurrency(totals.productDiscount)}`} tone="green" />}
        {totals.couponDiscount > 0 && <Row label="Coupon" value={`-${formatCurrency(totals.couponDiscount)}`} tone="green" />}
        <Row label="Shipping" value={hasLines ? (totals.shipping === 0 ? 'Free' : formatCurrency(totals.shipping)) : '—'} />
        <Row label="Estimated tax (8%)" value={formatCurrency(totals.tax)} />
      </dl>
      <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 text-lg font-extrabold">
        <span>Total</span><span>{formatCurrency(totals.total)}</span>
      </div>
      {hasLines && totals.shipping > 0 && <p className="mt-2 text-xs text-slate-400">Add {formatCurrency(SHIPPING.freeThreshold - (totals.subtotal - totals.couponDiscount))} more for free shipping.</p>}
      {children && <div className="mt-5">{children}</div>}
    </aside>
  );
}
