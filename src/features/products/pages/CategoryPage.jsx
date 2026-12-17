import { useParams } from 'react-router-dom';
import ProductListing from '../components/ProductListing';
import { slugToTitle } from '@/shared/utils/format';

export default function CategoryPage() {
  const { slug } = useParams();
  return <ProductListing key={slug} title={slugToTitle(slug)} subtitle="Products in this category" category={slug} />;
}
