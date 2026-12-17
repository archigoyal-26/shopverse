import { Link, useParams } from 'react-router-dom';
import { FiCheckCircle, FiSearch } from 'react-icons/fi';
import EmptyState from '@/shared/components/EmptyState';
import PageLoader from '@/shared/components/PageLoader';
import { formatDate } from '@/shared/utils/format';
import { useOrder } from '../hooks/useOrders';
import OrderDetails from '../components/OrderDetails';

export default function OrderSuccessPage() {
  const { orderId } = useParams();
  const { data: order, isLoading, isError } = useOrder(orderId);

  if (isLoading) return <PageLoader />;
  if (isError || !order) {
    return (
      <div className="container-page py-12">
        <EmptyState icon={FiSearch} title="Order not found" description="We couldn’t find that order on this device." action={<Link to="/account/orders" className="btn btn-primary">View my orders</Link>} />
      </div>
    );
  }

  return (
    <div className="container-page max-w-4xl py-10">
      <div className="card p-8 text-center">
        <div className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-full bg-emerald-100 text-emerald-600"><FiCheckCircle className="h-10 w-10" /></div>
        <h1 className="text-3xl font-extrabold">Thank you for your order!</h1>
        <p className="mt-2 text-slate-500">Order <strong className="text-slate-800">{order.id}</strong> was placed on {formatDate(order.createdAt, { dateStyle: 'long', timeStyle: 'short' })}.</p>
        <p className="mt-1 text-sm text-slate-500">A confirmation would be sent to <strong>{order.contact.email}</strong> (demo - no email is sent).</p>
      </div>
      <div className="card mt-6 p-6"><OrderDetails order={order} /></div>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/account/orders" className="btn btn-primary">View my orders</Link>
        <Link to="/shop" className="btn btn-secondary">Continue shopping</Link>
      </div>
    </div>
  );
}
