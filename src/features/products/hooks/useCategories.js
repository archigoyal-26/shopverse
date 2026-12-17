import { useQuery } from '@tanstack/react-query';
import { productKeys } from '@/config/queryKeys';
import { productService } from '../services/productService';

export function useCategories() {
  return useQuery({
    queryKey: productKeys.categories(),
    queryFn: productService.getCategories,
    staleTime: 60 * 60 * 1000, // categories almost never change
  });
}
