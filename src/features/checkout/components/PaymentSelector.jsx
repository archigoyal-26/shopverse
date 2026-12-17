import { useDispatch, useSelector } from 'react-redux';
import { FiCreditCard, FiDollarSign } from 'react-icons/fi';
import { FaPaypal } from 'react-icons/fa';
import { PAYMENT_METHODS } from '@/shared/constants';
import { setPaymentMethod, setPaymentOutcome } from '../store/checkoutSlice';

const icons = { card: FiCreditCard, paypal: FaPaypal, cod: FiDollarSign };

export default function PaymentSelector() {
  const dispatch = useDispatch();
  const { paymentMethod, paymentOutcome } = useSelector((s) => s.checkout);

  return (
    <div>
      <div className="space-y-3" role="radiogroup" aria-label="Payment method">
        {PAYMENT_METHODS.map((m) => {
          const Icon = icons[m.id];
          const selected = paymentMethod === m.id;
          return (
            <label key={m.id} className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition ${selected ? 'border-brand-600 bg-brand-50' : 'border-slate-200 hover:border-slate-300'}`}>
              <input type="radio" name="payment" className="sr-only" checked={selected} onChange={() => dispatch(setPaymentMethod(m.id))} />
              <span className={`grid h-10 w-10 place-items-center rounded-lg ${selected ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'}`}><Icon /></span>
              <span><span className="block text-sm font-semibold">{m.label}</span><span className="block text-xs text-slate-500">{m.description}</span></span>
            </label>
          );
        })}
      </div>

      <fieldset className="mt-5 rounded-xl border border-dashed border-amber-300 bg-amber-50 p-4">
        <legend className="px-2 text-xs font-bold uppercase tracking-wide text-amber-800">Demo payment simulator</legend>
        <p className="mb-3 text-xs text-amber-800">No real payment happens. Choose what the simulated payment gateway should return:</p>
        <div className="flex gap-3">
          {[['success', 'Payment succeeds'], ['failure', 'Payment fails']].map(([value, label]) => (
            <label key={value} className={`flex-1 cursor-pointer rounded-lg border px-3 py-2 text-center text-sm font-medium ${paymentOutcome === value ? 'border-amber-600 bg-white text-amber-900 shadow-sm' : 'border-amber-200 text-amber-700'}`}>
              <input type="radio" name="outcome" className="sr-only" checked={paymentOutcome === value} onChange={() => dispatch(setPaymentOutcome(value))} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
