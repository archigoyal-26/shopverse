import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiHeart, FiRefreshCw, FiShield, FiShoppingCart, FiTruck } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import StarRating from '@/shared/components/StarRating';
import QuantityStepper from '@/shared/components/QuantityStepper';
import { finalPrice, formatCurrency, slugToTitle } from '@/shared/utils/format';
import { useCartActions } from '@/features/cart/hooks/useCartActions';
import { useWishlist } from '@/features/wishlist/hooks/useWishlist';

export default function ProductInfo({ product }) {
  const navigate = useNavigate();
  const { add } = useCartActions();
  const { isWishlisted, toggle } = useWishlist();
  const [qty, setQty] = useState(1);
  const wished = isWishlisted(product.id);
  const price = finalPrice(product.price, product.discountPercentage);
  const outOfStock = product.stock === 0;
  const maxQty = Math.max(1, product.stock || 1);

  const stockLabel = outOfStock ? 'Out of stock' : product.stock <= 10 ? `Only ${product.stock} left` : 'In stock';
  const stockColor = outOfStock ? 'text-rose-600' : product.stock <= 10 ? 'text-amber-600' : 'text-emerald-600';

  return (
    <div>
      <Link to={`/category/${product.category}`} className="text-xs font-semibold uppercase tracking-wide text-brand-600 hover:underline">
        {slugToTitle(product.category)}
      </Link>
      <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{product.title}</h1>
      {product.brand && <p className="mt-1 text-sm text-slate-500">by {product.brand}</p>}
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <StarRating rating={product.rating} count={product.reviews?.length} size="text-base" />
        <span className={`text-sm font-semibold ${stockColor}`}>{stockLabel}</span>
      </div>

      <div className="mt-5 flex items-baseline gap-3">
        <span className="text-3xl font-extrabold">{formatCurrency(price)}</span>
        {product.discountPercentage >= 1 && (
          <>
            <span className="text-lg text-slate-400 line-through">{formatCurrency(product.price)}</span>
            <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-600">Save {Math.round(product.discountPercentage)}%</span>
          </>
        )}
      </div>

      <p className="mt-5 leading-relaxed text-slate-600">{product.description}</p>

      {product.tags?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.tags.map((t) => <span key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">#{t}</span>)}
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <QuantityStepper value={qty} onChange={setQty} max={maxQty} />
        <button type="button" disabled={outOfStock} onClick={() => add(product, qty)} className="btn btn-primary flex-1 !py-3 sm:flex-none sm:px-8">
          <FiShoppingCart /> Add to cart
        </button>
        <button type="button" disabled={outOfStock} onClick={() => { add(product, qty); navigate('/checkout'); }} className="btn btn-secondary !py-3">
          Buy now
        </button>
        <button type="button" onClick={() => toggle(product.id)} aria-pressed={wished} aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'} className="btn btn-secondary !px-3.5 !py-3">
          {wished ? <FaHeart className="text-rose-500" /> : <FiHeart />}
        </button>
      </div>

      <dl className="mt-8 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-sm sm:grid-cols-3">
        <div className="flex items-start gap-3"><FiTruck className="mt-0.5 text-brand-600" /><div><dt className="font-semibold">Shipping</dt><dd className="text-slate-500">{product.shippingInformation || 'Ships soon'}</dd></div></div>
        <div className="flex items-start gap-3"><FiShield className="mt-0.5 text-brand-600" /><div><dt className="font-semibold">Warranty</dt><dd className="text-slate-500">{product.warrantyInformation || 'Standard warranty'}</dd></div></div>
        <div className="flex items-start gap-3"><FiRefreshCw className="mt-0.5 text-brand-600" /><div><dt className="font-semibold">Returns</dt><dd className="text-slate-500">{product.returnPolicy || '30 days return policy'}</dd></div></div>
      </dl>
      {product.sku && <p className="mt-4 text-xs text-slate-400">SKU: {product.sku}</p>}
    </div>
  );
}
