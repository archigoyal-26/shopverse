import { useQuery } from '@tanstack/react-query';
import { productKeys } from '@/config/queryKeys';
import { productService } from '../services/productService';

export function useProductSuggestions(term) {
  const clean = term.trim();
  return useQuery({
    queryKey: productKeys.suggestions(clean),
    queryFn: () => productService.getProducts({ q: clean, limit: 5, select: 'id,title,thumbnail,price,category' }),
    enabled: clean.length >= 2,
    select: (data) => data.products,
  });
}
