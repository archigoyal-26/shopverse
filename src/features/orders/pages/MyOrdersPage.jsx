import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { FiPackage } from 'react-icons/fi';
import ConfirmDialog from '@/shared/components/ConfirmDialog';
import EmptyState from '@/shared/components/EmptyState';
import ErrorState from '@/shared/components/ErrorState';
import Skeleton from '@/shared/components/Skeleton';
import { mergeItems } from '@/features/cart/store/cartSlice';
import { useCancelOrder, useOrders } from '../hooks/useOrders';
import OrderCard from '../components/OrderCard';

export default function MyOrdersPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { data: orders, isLoading, isError, error, refetch } = useOrders();
  const cancel = useCancelOrder();
  const [toCancel, setToCancel] = useState(null);

  const reorder = (order) => {
    dispatch(mergeItems(order.items.map((i) => ({ id: i.id, quantity: i.quantity }))));
    toast.success('Items added to your cart');
    navigate('/cart');
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold">My orders</h1>
        <p className="text-sm text-slate-500">Demo orders are stored in this browser’s localStorage.</p>
      </div>

      {isLoading && <div className="space-y-4">{[0, 1].map((i) => <Skeleton key={i} className="h-36 w-full rounded-2xl" />)}</div>}
      {isError && <ErrorState error={error} onRetry={refetch} />}
      {orders?.length === 0 && (
        <div className="card">
          <EmptyState icon={FiPackage} title="No orders yet" description="When you place an order it will show up here." action={<Link to="/shop" className="btn btn-primary">Start shopping</Link>} />
        </div>
      )}
      <div className="space-y-4">
        {orders?.map((o) => <OrderCard key={o.id} order={o} onCancel={setToCancel} onReorder={reorder} />)}
      </div>

      <ConfirmDialog
        open={Boolean(toCancel)}
        danger
        loading={cancel.isPending}
        title="Cancel this order?"
        message={`Order ${toCancel?.id ?? ''} will be marked as cancelled.`}
        confirmLabel="Cancel order"
        cancelLabel="Keep order"
        onCancel={() => setToCancel(null)}
        onConfirm={() => cancel.mutate(toCancel.id, { onSettled: () => setToCancel(null) })}
      />
    </div>
  );
}
