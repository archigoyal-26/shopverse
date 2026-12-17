import { useQueries } from '@tanstack/react-query';
import { productKeys } from '@/config/queryKeys';
import { productService } from '../services/productService';

// Defined at module level so `combine` is referentially stable.
const combineProducts = (results) => ({
  products: results.map((r) => r.data),
  isLoading: results.some((r) => r.isLoading),
  isError: results.some((r) => r.isError),
});

/**
 * Resolves product details for a list of ids. Shares cache entries with useProduct(),
 * so cart/wishlist never duplicate server data in Redux (only ids live there).
 */
export function useProductsByIds(ids) {
  return useQueries({
    queries: ids.map((id) => ({
      queryKey: productKeys.detail(id),
      queryFn: () => productService.getProduct(id),
    })),
    combine: combineProducts,
  });
}
