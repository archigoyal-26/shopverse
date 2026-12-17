import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import ConfirmDialog from '@/shared/components/ConfirmDialog';
import EmptyState from '@/shared/components/EmptyState';
import ErrorState from '@/shared/components/ErrorState';
import PageHeader from '@/shared/components/PageHeader';
import Skeleton from '@/shared/components/Skeleton';
import { useProductsByIds } from '@/features/products/hooks/useProductsByIds';
import { useCartActions } from '@/features/cart/hooks/useCartActions';
import { useWishlist } from '../hooks/useWishlist';
import WishlistCard from '../components/WishlistCard';

export default function WishlistPage() {
  const { ids, remove, clear } = useWishlist();
  const { products, isLoading, isError } = useProductsByIds(ids);
  const { add } = useCartActions();
  const [confirmClear, setConfirmClear] = useState(false);

  if (ids.length === 0) {
    return (
      <div className="container-page py-12">
        <EmptyState icon={FiHeart} title="Your wishlist is empty" description="Tap the heart on any product to save it for later." action={<Link to="/shop" className="btn btn-primary">Discover products</Link>} />
      </div>
    );
  }

  return (
    <div className="container-page py-8">
      <PageHeader
        title="My wishlist"
        subtitle={`${ids.length} saved item${ids.length === 1 ? '' : 's'}`}
        actions={<button type="button" className="btn btn-secondary !py-2" onClick={() => setConfirmClear(true)}>Clear wishlist</button>}
      />
      {isError && <ErrorState message="Some wishlist items couldn’t be loaded." />}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {ids.map((id, i) => {
          const p = products[i];
          if (!p) {
            return isLoading ? <Skeleton key={id} className="h-80 w-full rounded-2xl" /> : (
              <div key={id} className="card flex flex-col items-center justify-center gap-3 p-6 text-sm text-slate-500">
                Product #{id} is unavailable.
                <button type="button" className="btn btn-secondary !py-1.5" onClick={() => remove(id)}>Remove</button>
              </div>
            );
          }
          return <WishlistCard key={id} product={p} onRemove={remove} onAddToCart={add} />;
        })}
      </div>
      <ConfirmDialog open={confirmClear} danger title="Clear wishlist?" message="All saved items will be removed from your wishlist." confirmLabel="Clear" onCancel={() => setConfirmClear(false)} onConfirm={() => { clear(); setConfirmClear(false); }} />
    </div>
  );
}
