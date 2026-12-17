import { Link } from 'react-router-dom';
import { FiTrash2 } from 'react-icons/fi';
import QuantityStepper from '@/shared/components/QuantityStepper';
import Skeleton from '@/shared/components/Skeleton';
import { finalPrice, formatCurrency } from '@/shared/utils/format';

export default function CartItem({ line, onQuantityChange, onRemove }) {
  const { product, quantity } = line;

  if (!product) {
    return (
      <li className="flex gap-4 p-4">
        <Skeleton className="h-24 w-24" />
        <div className="flex-1 space-y-2"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-4 w-1/3" /><Skeleton className="h-8 w-28" /></div>
      </li>
    );
  }

  const unit = finalPrice(product.price, product.discountPercentage);
  return (
    <li className="flex gap-4 p-4 sm:gap-6">
      <Link to={`/product/${product.id}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-28 sm:w-28">
        <img src={product.thumbnail} alt={product.title} className="h-full w-full object-contain p-2" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <Link to={`/product/${product.id}`} className="line-clamp-2 font-semibold hover:text-brand-700">{product.title}</Link>
          <p className="mt-0.5 text-sm text-slate-500">{formatCurrency(unit)} each{product.stock <= 10 && product.stock > 0 && <span className="ml-2 text-amber-600">Only {product.stock} left</span>}</p>
          <button type="button" onClick={() => onRemove(line)} className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-rose-600 hover:underline">
            <FiTrash2 /> Remove
          </button>
        </div>
        <div className="flex items-center justify-between gap-6 sm:justify-end">
          <QuantityStepper size="sm" value={quantity} max={Math.max(1, product.stock || 99)} onChange={(q) => onQuantityChange(product.id, q)} />
          <p className="w-24 text-right text-base font-bold">{formatCurrency(unit * quantity)}</p>
        </div>
      </div>
    </li>
  );
}
