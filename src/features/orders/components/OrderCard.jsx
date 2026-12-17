import { useState } from 'react';
import { FiChevronDown, FiRefreshCw, FiXCircle } from 'react-icons/fi';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import OrderDetails from './OrderDetails';
import OrderStatusBadge from './OrderStatusBadge';

export default function OrderCard({ order, onCancel, onReorder }) {
  const [open, setOpen] = useState(false);
  const itemCount = order.items.reduce((n, i) => n + i.quantity, 0);
  return (
    <article className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 px-5 py-4">
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
          <div><p className="text-xs text-slate-400">Order</p><p className="font-semibold">{order.id}</p></div>
          <div><p className="text-xs text-slate-400">Placed</p><p className="font-medium">{formatDate(order.createdAt)}</p></div>
          <div><p className="text-xs text-slate-400">Total</p><p className="font-medium">{formatCurrency(order.totals.total)}</p></div>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
        <div className="flex items-center -space-x-3">
          {order.items.slice(0, 4).map((i) => <img key={i.id} src={i.thumbnail} alt={i.title} title={i.title} className="h-12 w-12 rounded-full border-2 border-white bg-slate-100 object-contain" />)}
          {order.items.length > 4 && <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-white bg-slate-200 text-xs font-semibold">+{order.items.length - 4}</span>}
          <span className="pl-5 text-sm text-slate-500">{itemCount} item{itemCount > 1 ? 's' : ''}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => onReorder(order)} className="btn btn-secondary !px-3 !py-1.5 !text-xs"><FiRefreshCw /> Reorder</button>
          {order.status === 'Processing' && <button type="button" onClick={() => onCancel(order)} className="btn btn-secondary !px-3 !py-1.5 !text-xs !text-rose-600"><FiXCircle /> Cancel</button>}
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="btn btn-primary !px-3 !py-1.5 !text-xs">
            {open ? 'Hide details' : 'View details'} <FiChevronDown className={`transition ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
      {open && <div className="border-t border-slate-100 px-5 py-5"><OrderDetails order={order} /></div>}
    </article>
  );
}
