import { useState } from 'react';
import { FiMapPin, FiPlus } from 'react-icons/fi';
import ConfirmDialog from '@/shared/components/ConfirmDialog';
import EmptyState from '@/shared/components/EmptyState';
import Modal from '@/shared/components/Modal';
import { useAddresses } from '../hooks/useAddresses';
import { useProfile } from '../hooks/useProfile';
import AddressCard from './AddressCard';
import AddressForm from './AddressForm';

export default function AddressManager() {
  const { addresses, add, update, remove, setDefault } = useAddresses();
  const { data: profile } = useProfile();
  const [formState, setFormState] = useState({ open: false, address: null });
  const [toDelete, setToDelete] = useState(null);

  const close = () => setFormState({ open: false, address: null });
  const save = (values) => {
    if (formState.address) update({ ...values, id: formState.address.id });
    else add(values);
    close();
  };

  // DummyJSON users come with an address on their profile - offer it as a one-click import.
  const apiAddress = profile?.address;
  const importable = apiAddress && addresses.length === 0;
  const importFromAccount = () =>
    add({
      label: 'Home',
      fullName: `${profile.firstName} ${profile.lastName}`,
      phone: profile.phone || '',
      line1: apiAddress.address,
      line2: '',
      city: apiAddress.city,
      state: apiAddress.state,
      postalCode: apiAddress.postalCode,
      country: apiAddress.country,
      isDefault: true,
    });

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Address book</h1>
          <p className="text-sm text-slate-500">Manage your shipping addresses (saved in this browser).</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setFormState({ open: true, address: null })}><FiPlus /> Add address</button>
      </div>

      {addresses.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={FiMapPin}
            title="No saved addresses"
            description="Add an address to speed up checkout."
            action={
              <div className="flex flex-wrap justify-center gap-3">
                <button type="button" className="btn btn-primary" onClick={() => setFormState({ open: true, address: null })}>Add address</button>
                {importable && <button type="button" className="btn btn-secondary" onClick={importFromAccount}>Import from my account</button>}
              </div>
            }
          />
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {addresses.map((a) => (
            <AddressCard key={a.id} address={a} onEdit={(addr) => setFormState({ open: true, address: addr })} onDelete={setToDelete} onMakeDefault={setDefault} />
          ))}
        </div>
      )}

      <Modal open={formState.open} title={formState.address ? 'Edit address' : 'Add new address'} onClose={close}>
        <AddressForm key={formState.address?.id ?? 'new'} initial={formState.address} onSubmit={save} onCancel={close} />
      </Modal>
      <ConfirmDialog
        open={Boolean(toDelete)}
        danger
        title="Delete address?"
        message={toDelete ? `Remove the ${toDelete.label.toLowerCase()} address for ${toDelete.fullName}?` : ''}
        confirmLabel="Delete"
        onCancel={() => setToDelete(null)}
        onConfirm={() => { remove(toDelete.id); setToDelete(null); }}
      />
    </div>
  );
}
