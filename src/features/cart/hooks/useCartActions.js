import { useMemo } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { truncate } from '@/shared/utils/format';
import { addItem, clearCart, removeItem, setQuantity } from '../store/cartSlice';

export function useCartActions() {
  const dispatch = useDispatch();
  return useMemo(
    () => ({
      add(product, quantity = 1) {
        if (product.stock === 0) {
          toast.error('This product is out of stock.');
          return;
        }
        dispatch(addItem({ id: product.id, quantity }));
        toast.success(`${truncate(product.title, 32)} added to cart`);
      },
      setQuantity: (id, quantity) => dispatch(setQuantity({ id, quantity })),
      remove(id) {
        dispatch(removeItem(id));
        toast.success('Item removed from cart');
      },
      clear() {
        dispatch(clearCart());
        toast.success('Cart cleared');
      },
    }),
    [dispatch]
  );
}
