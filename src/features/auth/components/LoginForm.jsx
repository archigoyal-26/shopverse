import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import FormField from '@/shared/components/FormField';
import Spinner from '@/shared/components/Spinner';
import { DEMO_CREDENTIALS } from '@/shared/constants';
import { useLogin } from '../hooks/useLogin';
import { useDemoAccounts } from '../hooks/useDemoAccounts';

export default function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from ? `${location.state.from.pathname}${location.state.from.search || ''}` : '/';
  const [showPassword, setShowPassword] = useState(false);
  const login = useLogin();
  const { data: accounts = [] } = useDemoAccounts();
  const { register, handleSubmit, setValue, formState: { errors } } = useForm({ defaultValues: { username: '', password: '' } });

  const onSubmit = (values) => login.mutate(values, { onSuccess: () => navigate(from, { replace: true }) });
  const fill = (username, password) => {
    setValue('username', username, { shouldValidate: true });
    setValue('password', password, { shouldValidate: true });
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <FormField label="Username or email" htmlFor="username" error={errors.username?.message}>
          <input id="username" autoComplete="username" className={`input ${errors.username ? 'input-error' : ''}`} {...register('username', { required: 'Username is required' })} />
        </FormField>
        <FormField label="Password" htmlFor="password" error={errors.password?.message}>
          <div className="relative">
            <input id="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" className={`input pr-10 ${errors.password ? 'input-error' : ''}`} {...register('password', { required: 'Password is required' })} />
            <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </FormField>
        {login.isError && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{login.error?.response?.data?.message || login.error?.message}</p>}
        <button type="submit" disabled={login.isPending} className="btn btn-primary w-full !py-3">
          {login.isPending ? <Spinner className="h-4 w-4" /> : 'Log in'}
        </button>
      </form>

      <div className="mt-6 rounded-xl border border-dashed border-brand-300 bg-brand-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Demo accounts (DummyJSON users)</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => fill(DEMO_CREDENTIALS.username, DEMO_CREDENTIALS.password)} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-brand-700 shadow-sm hover:bg-brand-100">
            {DEMO_CREDENTIALS.username}
          </button>
          {accounts.filter((a) => a.username !== DEMO_CREDENTIALS.username).map((a) => (
            <button key={a.id} type="button" onClick={() => fill(a.username, a.password)} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-brand-700 shadow-sm hover:bg-brand-100">
              {a.username}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500">Click a name to fill the form, then press Log in.</p>
      </div>
    </>
  );
}
