import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import FormField from '@/shared/components/FormField';
import Spinner from '@/shared/components/Spinner';
import { useRegister } from '../hooks/useRegister';

export default function RegisterForm() {
  const navigate = useNavigate();
  const registerUser = useRegister();
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: { firstName: '', lastName: '', username: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = ({ confirmPassword, ...values }) => // eslint-disable-line no-unused-vars
    registerUser.mutate(values, { onSuccess: () => navigate('/', { replace: true }) });

  const cls = (name) => `input ${errors[name] ? 'input-error' : ''}`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
        Frontend-only demo: your account is stored in this browser’s localStorage and is <strong>not</strong> sent to DummyJSON. Don’t use a real password.
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="First name" htmlFor="firstName" error={errors.firstName?.message}>
          <input id="firstName" className={cls('firstName')} {...register('firstName', { required: 'First name is required', minLength: { value: 2, message: 'At least 2 characters' } })} />
        </FormField>
        <FormField label="Last name" htmlFor="lastName" error={errors.lastName?.message}>
          <input id="lastName" className={cls('lastName')} {...register('lastName', { required: 'Last name is required' })} />
        </FormField>
      </div>
      <FormField label="Username" htmlFor="reg-username" error={errors.username?.message}>
        <input id="reg-username" autoComplete="username" className={cls('username')} {...register('username', { required: 'Username is required', minLength: { value: 3, message: 'At least 3 characters' }, pattern: { value: /^[a-zA-Z0-9_.-]+$/, message: 'Letters, numbers, . _ - only' } })} />
      </FormField>
      <FormField label="Email" htmlFor="email" error={errors.email?.message}>
        <input id="email" type="email" autoComplete="email" className={cls('email')} {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} />
      </FormField>
      <FormField label="Password" htmlFor="reg-password" error={errors.password?.message} hint="At least 8 characters">
        <input id="reg-password" type="password" autoComplete="new-password" className={cls('password')} {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'At least 8 characters' } })} />
      </FormField>
      <FormField label="Confirm password" htmlFor="confirmPassword" error={errors.confirmPassword?.message}>
        <input id="confirmPassword" type="password" autoComplete="new-password" className={cls('confirmPassword')} {...register('confirmPassword', { required: 'Please confirm your password', validate: (v) => v === watch('password') || 'Passwords do not match' })} />
      </FormField>
      <button type="submit" disabled={registerUser.isPending} className="btn btn-primary w-full !py-3">
        {registerUser.isPending ? <Spinner className="h-4 w-4" /> : 'Create account'}
      </button>
    </form>
  );
}
