import { useState } from 'react';
import { useForm } from 'react-hook-form';
import FormField from '@/shared/components/FormField';
import Spinner from '@/shared/components/Spinner';
import { useUpdateProfile } from '../hooks/useProfile';

export default function ProfileForm({ profile }) {
  const [editing, setEditing] = useState(false);
  const update = useUpdateProfile();
  const values = {
    firstName: profile?.firstName ?? '',
    lastName: profile?.lastName ?? '',
    email: profile?.email ?? '',
    phone: profile?.phone ?? '',
  };
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ values });

  const onSubmit = (data) => update.mutate(data, { onSuccess: () => setEditing(false) });
  const cancel = () => { reset(values); setEditing(false); };
  const cls = (n) => `input ${errors[n] ? 'input-error' : ''}`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="First name" htmlFor="p-first" error={errors.firstName?.message}>
          <input id="p-first" disabled={!editing} className={cls('firstName')} {...register('firstName', { required: 'First name is required' })} />
        </FormField>
        <FormField label="Last name" htmlFor="p-last" error={errors.lastName?.message}>
          <input id="p-last" disabled={!editing} className={cls('lastName')} {...register('lastName', { required: 'Last name is required' })} />
        </FormField>
        <FormField label="Email" htmlFor="p-email" error={errors.email?.message}>
          <input id="p-email" type="email" disabled={!editing} className={cls('email')} {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} />
        </FormField>
        <FormField label="Phone" htmlFor="p-phone" error={errors.phone?.message}>
          <input id="p-phone" disabled={!editing} className={cls('phone')} {...register('phone', { pattern: { value: /^[+\d][\d\s().-]{5,}$/, message: 'Enter a valid phone number' } })} />
        </FormField>
      </div>
      <div className="flex gap-3 pt-2">
        {editing ? (
          <>
            <button type="submit" disabled={update.isPending} className="btn btn-primary">{update.isPending ? <Spinner className="h-4 w-4" /> : 'Save changes'}</button>
            <button type="button" onClick={cancel} className="btn btn-secondary">Cancel</button>
          </>
        ) : (
          <button type="button" onClick={() => setEditing(true)} className="btn btn-primary">Edit profile</button>
        )}
      </div>
    </form>
  );
}
