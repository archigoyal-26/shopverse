import { useQuery } from '@tanstack/react-query';
import { productKeys } from '@/config/queryKeys';
import { productService } from '../services/productService';

/** Small curated lists for the home page (e.g. top rated, biggest discounts). */
export function useFeaturedProducts({ sortBy, order, limit = 8, skip = 0 }) {
  const params = { sortBy, order, limit, skip };
  return useQuery({
    queryKey: productKeys.featured(params),
    queryFn: () => productService.getProducts(params),
    select: (data) => data.products,
  });
}
