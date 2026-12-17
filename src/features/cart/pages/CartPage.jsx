import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiShoppingCart } from 'react-icons/fi';
import ConfirmDialog from '@/shared/components/ConfirmDialog';
import EmptyState from '@/shared/components/EmptyState';
import ErrorState from '@/shared/components/ErrorState';
import PageHeader from '@/shared/components/PageHeader';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useCartActions } from '../hooks/useCartActions';
import { useCartDetails } from '../hooks/useCartDetails';
import CartItem from '../components/CartItem';
import OrderSummary from '../components/OrderSummary';
import RemoteCartPanel from '../components/RemoteCartPanel';

export default function CartPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { lines, totals, isEmpty, isError, retry } = useCartDetails();
  const { setQuantity, remove, clear } = useCartActions();
  const [toRemove, setToRemove] = useState(null);
  const [confirmClear, setConfirmClear] = useState(false);

  if (isEmpty) {
    return (
      <div className="container-page py-12">
        <EmptyState icon={FiShoppingCart} title="Your cart is empty" description="Looks like you haven’t added anything yet." action={<Link to="/shop" className="btn btn-primary">Start shopping</Link>} />
      </div>
    );
  }

  return (
    <div className="container-page py-8">
      <PageHeader
        title="Shopping cart"
        subtitle={`${totals.itemCount} item${totals.itemCount === 1 ? '' : 's'}`}
        actions={<button type="button" onClick={() => setConfirmClear(true)} className="btn btn-secondary !py-2">Clear cart</button>}
      />
      {isError && <ErrorState message="Some cart items couldn’t be loaded." onRetry={retry} />}
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div>
          <ul className="card divide-y divide-slate-100">
            {lines.map((line) => (
              <CartItem key={line.id} line={line} onQuantityChange={setQuantity} onRemove={setToRemove} />
            ))}
          </ul>
          {isAuthenticated && <RemoteCartPanel />}
        </div>
        <OrderSummary totals={totals}>
          <button type="button" className="btn btn-primary w-full !py-3" disabled={totals.itemCount === 0} onClick={() => navigate(isAuthenticated ? '/checkout' : '/login', { state: { from: { pathname: '/checkout' } } })}>
            {isAuthenticated ? 'Proceed to checkout' : 'Log in to checkout'} <FiArrowRight />
          </button>
          <Link to="/shop" className="mt-3 block text-center text-sm font-medium text-brand-700 hover:underline">Continue shopping</Link>
        </OrderSummary>
      </div>

      <ConfirmDialog
        open={Boolean(toRemove)}
        danger
        title="Remove item?"
        message={`Remove “${toRemove?.product?.title ?? 'this item'}” from your cart?`}
        confirmLabel="Remove"
        onCancel={() => setToRemove(null)}
        onConfirm={() => { remove(toRemove.id); setToRemove(null); }}
      />
      <ConfirmDialog
        open={confirmClear}
        danger
        title="Clear cart?"
        message="All items will be removed from your cart."
        confirmLabel="Clear cart"
        onCancel={() => setConfirmClear(false)}
        onConfirm={() => { clear(); setConfirmClear(false); }}
      />
    </div>
  );
}
