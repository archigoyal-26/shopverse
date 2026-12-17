import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { FiCloud } from 'react-icons/fi';
import ConfirmDialog from '@/shared/components/ConfirmDialog';
import Spinner from '@/shared/components/Spinner';
import { formatCurrency } from '@/shared/utils/format';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { mergeItems } from '../store/cartSlice';
import { useCreateRemoteCart, useDeleteRemoteCart, useRemoteCarts, useUpdateRemoteCart } from '../hooks/useRemoteCart';

/**
 * Demonstrates the real DummyJSON cart endpoints for DummyJSON users.
 * DummyJSON answers write requests with realistic JSON but does NOT persist anything.
 */
export default function RemoteCartPanel() {
  const { user, isDemoUser } = useAuth();
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const { data: carts = [], isLoading, isError } = useRemoteCarts(user?.id, !isDemoUser);
  const create = useCreateRemoteCart(user?.id);
  const update = useUpdateRemoteCart(user?.id);
  const remove = useDeleteRemoteCart(user?.id);

  if (isDemoUser) return null;
  const remoteCart = carts[0];
  const products = items.map(({ id, quantity }) => ({ id, quantity }));
  const busy = create.isPending || update.isPending || remove.isPending;

  const importRemote = () => {
    dispatch(mergeItems(remoteCart.products.map((p) => ({ id: p.id, quantity: p.quantity }))));
    toast.success('Imported items from your DummyJSON cart');
  };

  const btn = 'btn btn-secondary !px-3 !py-1.5 !text-xs';
  return (
    <section className="card mt-6 p-5" aria-label="DummyJSON cart sync">
      <div className="flex items-center gap-2 font-semibold"><FiCloud className="text-brand-600" /> DummyJSON cart sync <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">Demo</span></div>
      <p className="mt-1 text-xs text-slate-500">These buttons call the real DummyJSON cart endpoints. The API simulates writes and does not save them, so your actual cart is kept locally.</p>

      {isLoading && <div className="mt-3 text-brand-600"><Spinner className="h-4 w-4" /></div>}
      {isError && <p className="mt-3 text-sm text-rose-600">Couldn’t load your DummyJSON cart.</p>}
      {!isLoading && !isError && (
        <p className="mt-3 text-sm text-slate-600">
          {remoteCart
            ? <>Remote cart #{remoteCart.id}: {remoteCart.totalQuantity} item(s), {formatCurrency(remoteCart.discountedTotal)}.</>
            : 'You have no cart on DummyJSON yet.'}
        </p>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        {remoteCart && <button type="button" className={btn} disabled={busy} onClick={importRemote}>Import remote cart (GET)</button>}
        {!remoteCart && <button type="button" className={btn} disabled={busy || products.length === 0} onClick={() => create.mutate({ userId: user.id, products })}>Create remote cart (POST)</button>}
        {remoteCart && <button type="button" className={btn} disabled={busy || products.length === 0} onClick={() => update.mutate({ id: remoteCart.id, products, merge: false, method: 'PUT' })}>Replace (PUT)</button>}
        {remoteCart && <button type="button" className={btn} disabled={busy || products.length === 0} onClick={() => update.mutate({ id: remoteCart.id, products, merge: true, method: 'PATCH' })}>Merge (PATCH)</button>}
        {remoteCart && <button type="button" className={`${btn} !text-rose-600`} disabled={busy} onClick={() => setConfirmDelete(true)}>Delete (DELETE)</button>}
      </div>

      <ConfirmDialog
        open={confirmDelete}
        danger
        title="Delete remote cart?"
        message="This sends DELETE /carts/:id to DummyJSON. The API only simulates it, and your local cart is not affected."
        confirmLabel="Delete"
        onCancel={() => setConfirmDelete(false)}
        onConfirm={() => { setConfirmDelete(false); remove.mutate(remoteCart.id); }}
      />
    </section>
  );
}
