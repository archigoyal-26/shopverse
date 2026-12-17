import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FiFilter, FiSearch } from 'react-icons/fi';
import EmptyState from '@/shared/components/EmptyState';
import ErrorState from '@/shared/components/ErrorState';
import Pagination from '@/shared/components/Pagination';
import PageHeader from '@/shared/components/PageHeader';
import { SORT_OPTIONS } from '@/shared/constants';
import { toNumberOrNull } from '@/shared/utils/format';
import { useProductList } from '../hooks/useProductList';
import ProductGrid, { gridClass } from './ProductGrid';
import CategoryList from './CategoryList';
import PriceFilter from './PriceFilter';

/**
 * Shared listing used by Shop, Category and Search pages.
 * Sort / price / page state lives in the URL so it is shareable and back-button friendly.
 */
export default function ProductListing({ title, subtitle, q, category, showCategories = true }) {
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const page = Math.max(1, Number(params.get('page')) || 1);
  const sort = params.get('sort') || '';
  const minPrice = toNumberOrNull(params.get('min'));
  const maxPrice = toNumberOrNull(params.get('max'));

  const { products, total, totalPages, isLoading, isFetching, isError, error, refetch } = useProductList({
    q, category, sort, minPrice, maxPrice, page,
  });

  const update = (patch) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v === '' || v === null || v === undefined ? next.delete(k) : next.set(k, String(v))));
    if (!('page' in patch)) next.delete('page');
    setParams(next);
  };

  const goToPage = (p) => {
    update({ page: p === 1 ? '' : p });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasFilters = minPrice !== null || maxPrice !== null || sort;
  const clearAll = () => {
    const next = new URLSearchParams();
    if (q) next.set('q', q);
    setParams(next);
  };

  return (
    <div className="container-page py-8">
      <PageHeader title={title} subtitle={subtitle} />
      <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
        <aside className={`${filtersOpen ? 'block' : 'hidden'} card h-fit space-y-6 p-5 lg:block`}>
          {showCategories && <CategoryList activeSlug={category} />}
          <PriceFilter min={minPrice} max={maxPrice} onApply={({ min, max }) => update({ min, max })} />
          {hasFilters && <button type="button" onClick={clearAll} className="btn btn-secondary w-full">Reset all filters</button>}
        </aside>

        <section aria-live="polite">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button type="button" className="btn btn-secondary !py-2 lg:hidden" onClick={() => setFiltersOpen((v) => !v)}>
                <FiFilter /> Filters
              </button>
              <p className="text-sm text-slate-500">
                {isLoading ? 'Loading products…' : `${total} product${total === 1 ? '' : 's'}`}
                {isFetching && !isLoading && <span className="ml-2 text-brand-600">Updating…</span>}
              </p>
            </div>
            <label className="flex items-center gap-2 text-sm text-slate-600">
              Sort by
              <select value={sort} onChange={(e) => update({ sort: e.target.value })} className="input !w-auto !py-2">
                {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
          </div>

          {isError ? (
            <ErrorState error={error} onRetry={refetch} />
          ) : isLoading ? (
            <ProductGrid loading skeletonCount={PAGE_SKELETONS} className={gridClass.replace('xl:grid-cols-4', 'xl:grid-cols-3')} />
          ) : products.length === 0 ? (
            <EmptyState
              icon={FiSearch}
              title="No products found"
              description={q ? `We couldn’t find anything for “${q}”. Try a different keyword or clear your filters.` : 'No products match your filters.'}
              action={
                <div className="flex gap-3">
                  {hasFilters && <button type="button" onClick={clearAll} className="btn btn-primary">Clear filters</button>}
                  <Link to="/shop" className="btn btn-secondary">Browse all</Link>
                </div>
              }
            />
          ) : (
            <>
              <div className={isFetching ? 'opacity-70 transition-opacity' : 'transition-opacity'}>
                <ProductGrid products={products} className={gridClass.replace('xl:grid-cols-4', 'xl:grid-cols-3')} />
              </div>
              <Pagination page={Math.min(page, totalPages)} totalPages={totalPages} onChange={goToPage} />
            </>
          )}
        </section>
      </div>
    </div>
  );
}

const PAGE_SKELETONS = 9;
