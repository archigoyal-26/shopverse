import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useQueryClient } from '@tanstack/react-query';
import { productKeys } from '@/config/queryKeys';
import { calculateTotals } from '@/shared/utils/calc';
import { useProductsByIds } from '@/features/products/hooks/useProductsByIds';

/** Joins cart ids/quantities (Redux) with product details (TanStack Query) and computes totals. */
export function useCartDetails() {
  const items = useSelector((s) => s.cart.items);
  const coupon = useSelector((s) => s.checkout.coupon);
  const queryClient = useQueryClient();
  const ids = useMemo(() => items.map((i) => i.id), [items]);
  const { products, isLoading, isError } = useProductsByIds(ids);

  const lines = useMemo(
    () => items.map((item, index) => ({ id: item.id, quantity: item.quantity, product: products[index] })),
    [items, products]
  );
  const loadedLines = useMemo(() => lines.filter((l) => l.product), [lines]);
  const totals = useMemo(() => calculateTotals(loadedLines, coupon), [loadedLines, coupon]);

  const retry = () => ids.forEach((id) => queryClient.invalidateQueries({ queryKey: productKeys.detail(id) }));

  return { items, lines, loadedLines, totals, coupon, isEmpty: items.length === 0, isLoading, isError, retry };
}
