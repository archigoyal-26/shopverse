import ProductCard from './ProductCard';
import ProductCardSkeleton from './ProductCardSkeleton';

export const gridClass = 'grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

export default function ProductGrid({ products = [], loading = false, skeletonCount = 8, className = gridClass }) {
  if (loading) {
    return (
      <div className={className}>
        {Array.from({ length: skeletonCount }, (_, i) => <ProductCardSkeleton key={i} />)}
      </div>
    );
  }
  return (
    <div className={className}>
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
