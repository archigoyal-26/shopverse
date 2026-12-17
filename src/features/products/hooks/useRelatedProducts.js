import { useQuery } from '@tanstack/react-query';
import { productKeys } from '@/config/queryKeys';
import { productService } from '../services/productService';

export function useRelatedProducts(category, excludeId) {
  return useQuery({
    queryKey: productKeys.related(category, excludeId),
    queryFn: () => productService.getProducts({ category, limit: 5 }),
    enabled: Boolean(category),
    select: (data) => data.products.filter((p) => p.id !== Number(excludeId)).slice(0, 4),
  });
}
