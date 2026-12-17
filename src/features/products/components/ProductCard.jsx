import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import StarRating from '@/shared/components/StarRating';
import { finalPrice, formatCurrency, slugToTitle } from '@/shared/utils/format';
import { useCartActions } from '@/features/cart/hooks/useCartActions';
import { useWishlist } from '@/features/wishlist/hooks/useWishlist';

export default function ProductCard({ product }) {
  const { add } = useCartActions();
  const { isWishlisted, toggle } = useWishlist();
  const wished = isWishlisted(product.id);
  const price = finalPrice(product.price, product.discountPercentage);
  const hasDiscount = product.discountPercentage >= 1;
  const outOfStock = product.stock === 0;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <button
        type="button"
        onClick={() => toggle(product.id)}
        aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={wished}
        className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow transition hover:scale-110"
      >
        {wished ? <FaHeart className="text-rose-500" /> : <FiHeart className="text-slate-600" />}
      </button>
      {hasDiscount && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-rose-500 px-2.5 py-1 text-xs font-bold text-white">
          -{Math.round(product.discountPercentage)}%
        </span>
      )}
      <Link to={`/product/${product.id}`} className="block aspect-square overflow-hidden bg-slate-100">
        <img src={product.thumbnail} alt={product.title} loading="lazy" className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-110" />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-brand-600">{slugToTitle(product.category)}</p>
        <Link to={`/product/${product.id}`} className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold text-slate-900 hover:text-brand-700">
          {product.title}
        </Link>
        <div className="mt-2"><StarRating rating={product.rating} /></div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-extrabold text-slate-900">{formatCurrency(price)}</span>
          {hasDiscount && <span className="text-sm text-slate-400 line-through">{formatCurrency(product.price)}</span>}
        </div>
        <button
          type="button"
          onClick={() => add(product)}
          disabled={outOfStock}
          className="btn bg-[#85877F] text-white hover:bg-[#263B35] mt-4 w-full"
        >
          <FiShoppingCart /> {outOfStock ? 'Out of stock' : 'Add to cart'}
        </button>
      </div>
    </article>
  );
}
