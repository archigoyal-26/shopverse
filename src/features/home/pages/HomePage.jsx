import HeroBanner from '../components/HeroBanner';
import PerksBar from '../components/PerksBar';
import CategoryShowcase from '../components/CategoryShowcase';
import ProductSection from '../components/ProductSection';
import PromoBanner from '../components/PromoBanner';

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <PerksBar />
      <CategoryShowcase />
      <ProductSection title="Top rated" subtitle="Loved by our customers" to="/shop?sort=rating-desc" query={{ sortBy: 'rating', order: 'desc', limit: 8 }} />
      <PromoBanner />
      <ProductSection title="Biggest deals" subtitle="Highest discounts right now" to="/shop" query={{ sortBy: 'discountPercentage', order: 'desc', limit: 4 }} />
      <ProductSection title="Fresh arrivals" subtitle="Just landed in the store" to="/shop" query={{ sortBy: 'title', order: 'asc', limit: 4, skip: 20 }} />
    </>
  );
}
