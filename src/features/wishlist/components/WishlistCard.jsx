import { Link } from 'react-router-dom';
import { FiShoppingCart, FiX } from 'react-icons/fi';
import StarRating from '@/shared/components/StarRating';
import { finalPrice, formatCurrency } from '@/shared/utils/format';

export default function WishlistCard({ product: p, onRemove, onAddToCart }) {
  return (
    <article className="card relative flex flex-col overflow-hidden transition hover:shadow-lg">
      <button type="button" aria-label="Remove from wishlist" onClick={() => onRemove(p.id)} className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 shadow hover:bg-rose-50 hover:text-rose-600"><FiX /></button>
      <Link to={`/product/${p.id}`} className="aspect-square bg-slate-100"><img src={p.thumbnail} alt={p.title} className="h-full w-full object-contain p-4" /></Link>
      <div className="flex flex-1 flex-col p-4">
        <Link to={`/product/${p.id}`} className="line-clamp-2 min-h-10 text-sm font-semibold hover:text-brand-700">{p.title}</Link>
        <div className="mt-2"><StarRating rating={p.rating} /></div>
        <p className="mt-2 text-lg font-extrabold">{formatCurrency(finalPrice(p.price, p.discountPercentage))}</p>
        <button type="button" disabled={p.stock === 0} onClick={() => onAddToCart(p)} className="btn btn-primary mt-4 w-full"><FiShoppingCart /> {p.stock === 0 ? 'Out of stock' : 'Move to cart'}</button>
      </div>
    </article>
  );
}
