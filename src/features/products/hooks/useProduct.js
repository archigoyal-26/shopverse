import { useQuery } from '@tanstack/react-query';
import { productKeys } from '@/config/queryKeys';
import { productService } from '../services/productService';

export function useProduct(id) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productService.getProduct(id),
    enabled: Boolean(id),
  });
}
