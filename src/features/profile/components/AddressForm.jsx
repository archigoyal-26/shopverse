import { useForm } from 'react-hook-form';
import FormField from '@/shared/components/FormField';

const empty = { label: 'Home', fullName: '', phone: '', line1: '', line2: '', city: '', state: '', postalCode: '', country: 'United States', isDefault: false };

export default function AddressForm({ initial, onSubmit, onCancel }) {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { ...empty, ...initial } });
  const cls = (n) => `input ${errors[n] ? 'input-error' : ''}`;
  const req = (msg) => ({ required: msg });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Label" htmlFor="a-label">
          <select id="a-label" className="input" {...register('label')}><option>Home</option><option>Work</option><option>Other</option></select>
        </FormField>
        <FormField label="Full name" htmlFor="a-name" error={errors.fullName?.message}>
          <input id="a-name" className={cls('fullName')} {...register('fullName', req('Full name is required'))} />
        </FormField>
      </div>
      <FormField label="Phone" htmlFor="a-phone" error={errors.phone?.message}>
        <input id="a-phone" className={cls('phone')} {...register('phone', { required: 'Phone is required', pattern: { value: /^[+\d][\d\s().-]{5,}$/, message: 'Enter a valid phone number' } })} />
      </FormField>
      <FormField label="Address line 1" htmlFor="a-l1" error={errors.line1?.message}>
        <input id="a-l1" className={cls('line1')} {...register('line1', req('Address is required'))} />
      </FormField>
      <FormField label="Address line 2 (optional)" htmlFor="a-l2">
        <input id="a-l2" className="input" {...register('line2')} />
      </FormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="City" htmlFor="a-city" error={errors.city?.message}>
          <input id="a-city" className={cls('city')} {...register('city', req('City is required'))} />
        </FormField>
        <FormField label="State / Region" htmlFor="a-state" error={errors.state?.message}>
          <input id="a-state" className={cls('state')} {...register('state', req('State is required'))} />
        </FormField>
        <FormField label="Postal code" htmlFor="a-zip" error={errors.postalCode?.message}>
          <input id="a-zip" className={cls('postalCode')} {...register('postalCode', { required: 'Postal code is required', minLength: { value: 3, message: 'Too short' } })} />
        </FormField>
        <FormField label="Country" htmlFor="a-country" error={errors.country?.message}>
          <input id="a-country" className={cls('country')} {...register('country', req('Country is required'))} />
        </FormField>
      </div>
      <label className="flex items-center gap-2 text-sm text-slate-600">
        <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-brand-600" {...register('isDefault')} /> Set as default address
      </label>
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn-primary">Save address</button>
      </div>
    </form>
  );
}
