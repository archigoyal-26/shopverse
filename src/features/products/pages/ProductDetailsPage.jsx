import { Link, useParams } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import EmptyState from '@/shared/components/EmptyState';
import ErrorState from '@/shared/components/ErrorState';
import Skeleton from '@/shared/components/Skeleton';
import { slugToTitle } from '@/shared/utils/format';
import { useProduct } from '../hooks/useProduct';
import ProductGallery from '../components/ProductGallery';
import ProductInfo from '../components/ProductInfo';
import ReviewList from '../components/ReviewList';
import RelatedProducts from '../components/RelatedProducts';

function DetailsSkeleton() {
  return (
    <div className="container-page grid gap-10 py-8 lg:grid-cols-2">
      <Skeleton className="aspect-square w-full rounded-2xl" />
      <div className="space-y-4">
        <Skeleton className="h-4 w-1/4" /><Skeleton className="h-9 w-3/4" /><Skeleton className="h-5 w-1/3" />
        <Skeleton className="h-10 w-1/3" /><Skeleton className="h-24 w-full" /><Skeleton className="h-12 w-2/3" />
      </div>
    </div>
  );
}

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { data: product, isLoading, isError, error, refetch } = useProduct(id);

  if (isLoading) return <DetailsSkeleton />;
  if (isError) {
    return (
      <div className="container-page py-12">
        {error?.response?.status === 404 ? (
          <EmptyState icon={FiSearch} title="Product not found" description="This product doesn’t exist or is no longer available." action={<Link to="/shop" className="btn btn-primary">Back to shop</Link>} />
        ) : (
          <ErrorState error={error} onRetry={refetch} />
        )}
      </div>
    );
  }

  return (
    <div className="container-page py-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-brand-700">Home</Link>/
        <Link to="/shop" className="hover:text-brand-700">Shop</Link>/
        <Link to={`/category/${product.category}`} className="hover:text-brand-700">{slugToTitle(product.category)}</Link>/
        <span className="truncate font-medium text-slate-800">{product.title}</span>
      </nav>
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery key={`g-${product.id}`} product={product} />
        <ProductInfo key={`i-${product.id}`} product={product} />
      </div>
      <ReviewList reviews={product.reviews} rating={product.rating} />
      <RelatedProducts category={product.category} excludeId={product.id} />
    </div>
  );
}
