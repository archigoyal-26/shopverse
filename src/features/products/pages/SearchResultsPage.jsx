import { Link, useSearchParams } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import EmptyState from '@/shared/components/EmptyState';
import ProductListing from '../components/ProductListing';

export default function SearchResultsPage() {
  const [params] = useSearchParams();
  const q = (params.get('q') || '').trim();

  if (!q) {
    return (
      <div className="container-page py-12">
        <EmptyState icon={FiSearch} title="Search our catalogue" description="Type a product name in the search bar above." action={<Link to="/shop" className="btn btn-primary">Browse all products</Link>} />
      </div>
    );
  }
  return <ProductListing key={q} title={`Results for “${q}”`} subtitle="Search results" q={q} showCategories={false} />;
}
