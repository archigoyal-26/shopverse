import { useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { addAddress, removeAddress, setDefaultAddress, updateAddress } from '../store/addressesSlice';

const EMPTY = [];

export function useAddresses() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const userId = String(user?.id);
  const addresses = useSelector((s) => s.addresses.byUser[userId]) ?? EMPTY;

  const actions = useMemo(
    () => ({
      add: (address) => { dispatch(addAddress({ userId, address })); toast.success('Address added'); },
      update: (address) => { dispatch(updateAddress({ userId, address })); toast.success('Address updated'); },
      remove: (id) => { dispatch(removeAddress({ userId, id })); toast.success('Address removed'); },
      setDefault: (id) => { dispatch(setDefaultAddress({ userId, id })); toast.success('Default address updated'); },
    }),
    [dispatch, userId]
  );
  const defaultAddress = useMemo(() => addresses.find((a) => a.isDefault) ?? addresses[0], [addresses]);
  const getById = useCallback((id) => addresses.find((a) => a.id === id), [addresses]);

  return { addresses, defaultAddress, getById, ...actions };
}
