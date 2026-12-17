const styles = {
  Processing: 'bg-amber-100 text-amber-800',
  Cancelled: 'bg-rose-100 text-rose-700',
  Delivered: 'bg-emerald-100 text-emerald-700',
};

export default function OrderStatusBadge({ status }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || 'bg-slate-100 text-slate-700'}`}>{status}</span>;
}
