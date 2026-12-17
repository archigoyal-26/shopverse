import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { clearWishlist, removeFromWishlist, toggleWishlist } from '../store/wishlistSlice';

export function useWishlist() {
  const dispatch = useDispatch();
  const ids = useSelector((s) => s.wishlist.ids);

  const isWishlisted = useCallback((id) => ids.includes(id), [ids]);
  const toggle = useCallback(
    (id) => {
      toast.success(ids.includes(id) ? 'Removed from wishlist' : 'Added to wishlist');
      dispatch(toggleWishlist(id));
    },
    [dispatch, ids]
  );
  const remove = useCallback((id) => dispatch(removeFromWishlist(id)), [dispatch]);
  const clear = useCallback(() => {
    dispatch(clearWishlist());
    toast.success('Wishlist cleared');
  }, [dispatch]);

  return { ids, count: ids.length, isWishlisted, toggle, remove, clear };
}
