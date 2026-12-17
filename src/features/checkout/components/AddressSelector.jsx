import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { FiMapPin, FiPlus } from 'react-icons/fi';
import Modal from '@/shared/components/Modal';
import AddressForm from '@/features/profile/components/AddressForm';
import { useAddresses } from '@/features/profile/hooks/useAddresses';
import { setAddress } from '../store/checkoutSlice';

export default function AddressSelector({ selectedId, error }) {
  const dispatch = useDispatch();
  const { addresses, add } = useAddresses();
  const [open, setOpen] = useState(false);

  const save = (values) => {
    add(values);
    setOpen(false);
  };

  return (
    <div>
      {addresses.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center">
          <FiMapPin className="mx-auto mb-2 h-6 w-6 text-slate-400" />
          <p className="text-sm text-slate-500">You have no saved shipping addresses.</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Shipping address">
          {addresses.map((a) => {
            const selected = a.id === selectedId;
            return (
              <label key={a.id} className={`cursor-pointer rounded-xl border-2 p-4 text-sm transition ${selected ? 'border-brand-600 bg-brand-50' : 'border-slate-200 hover:border-slate-300'}`}>
                <input type="radio" name="address" className="sr-only" checked={selected} onChange={() => dispatch(setAddress(a.id))} />
                <span className="flex items-center gap-2 font-semibold">{a.label}{a.isDefault && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] text-emerald-700">Default</span>}</span>
                <span className="mt-1 block text-slate-600">{a.fullName}</span>
                <span className="block text-slate-500">{a.line1}{a.line2 ? `, ${a.line2}` : ''}, {a.city}, {a.state} {a.postalCode}</span>
              </label>
            );
          })}
        </div>
      )}
      {error && <p role="alert" className="mt-2 text-sm font-medium text-rose-600">{error}</p>}
      <button type="button" onClick={() => setOpen(true)} className="btn btn-secondary mt-3 !py-2"><FiPlus /> Add new address</button>
      <Modal open={open} title="Add new address" onClose={() => setOpen(false)}>
        <AddressForm onSubmit={save} onCancel={() => setOpen(false)} />
      </Modal>
    </div>
  );
}
