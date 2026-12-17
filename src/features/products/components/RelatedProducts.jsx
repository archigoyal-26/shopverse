import { useRelatedProducts } from '../hooks/useRelatedProducts';
import ProductGrid, { gridClass } from './ProductGrid';

export default function RelatedProducts({ category, excludeId }) {
  const { data = [], isLoading, isError } = useRelatedProducts(category, excludeId);
  if (isError || (!isLoading && data.length === 0)) return null;
  return (
    <section className="mt-14">
      <h2 className="mb-5 text-xl font-bold">You may also like</h2>
      <ProductGrid products={data} loading={isLoading} skeletonCount={4} className={gridClass} />
    </section>
  );
}
