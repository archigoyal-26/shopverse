import { Link } from "react-router-dom";
import ErrorState from "@/shared/components/ErrorState";
import { useFeaturedProducts } from "@/features/products/hooks/useFeaturedProducts";
import ProductGrid from "@/features/products/components/ProductGrid";

export default function ProductSection({ title, subtitle, to, query }) {
  const { data, isLoading, isError, error, refetch } =
    useFeaturedProducts(query);
  return (
    <section className="container-page mt-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">{title}</h2>
          {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
        </div>
        {to && (
          <Link
            to={to}
            className="text-sm font-semibold text-brand-700 hover:underline"
          >
            See more
          </Link>
        )}
      </div>
      {isError ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : (
        <ProductGrid
          products={data}
          loading={isLoading}
          skeletonCount={query.limit || 8}
        />
      )}
    </section>
  );
}
