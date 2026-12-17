import { useMemo } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { productKeys } from '@/config/queryKeys';
import { PAGE_SIZE, SORT_OPTIONS } from '@/shared/constants';
import { productService } from '../services/productService';

/**
 * Product listing with server-side search / category / sort / pagination.
 * DummyJSON has no price filter, so when a price range is active the full (cached) list is
 * fetched once and filtered + paginated on the client.
 */
export function useProductList({ q, category, sort, minPrice, maxPrice, page = 1 }) {
  const sortOption = SORT_OPTIONS.find((o) => o.value === sort);
  const hasPriceFilter = minPrice !== null || maxPrice !== null;
  const base = { q: q || undefined, category: category || undefined, sortBy: sortOption?.sortBy, order: sortOption?.order };

  const query = useQuery({
    queryKey: productKeys.list(hasPriceFilter ? { ...base, all: true } : { ...base, page }),
    queryFn: () =>
      productService.getProducts(
        hasPriceFilter ? { ...base, limit: 0, skip: 0 } : { ...base, limit: PAGE_SIZE, skip: (page - 1) * PAGE_SIZE }
      ),
    placeholderData: keepPreviousData,
  });

  const { products, total } = useMemo(() => {
    const data = query.data;
    if (!data) return { products: [], total: 0 };
    if (!hasPriceFilter) return { products: data.products, total: data.total };
    const filtered = data.products.filter(
      (p) => (minPrice === null || p.price >= minPrice) && (maxPrice === null || p.price <= maxPrice)
    );
    return { products: filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), total: filtered.length };
  }, [query.data, hasPriceFilter, minPrice, maxPrice, page]);

  return {
    products,
    total,
    totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
