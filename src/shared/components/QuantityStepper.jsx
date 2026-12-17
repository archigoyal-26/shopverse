import { FiMinus, FiPlus } from 'react-icons/fi';

export default function QuantityStepper({ value, onChange, min = 1, max = 99, size = 'md' }) {
  const dims = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  return (
    <div className="inline-flex items-center rounded-lg border border-slate-300 bg-white">
      <button type="button" aria-label="Decrease quantity" className={`${dims} grid place-items-center text-slate-600 hover:bg-slate-50 disabled:opacity-40`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        <FiMinus />
      </button>
      <span className="min-w-8 px-2 text-center text-sm font-semibold" aria-live="polite">{value}</span>
      <button type="button" aria-label="Increase quantity" className={`${dims} grid place-items-center text-slate-600 hover:bg-slate-50 disabled:opacity-40`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        <FiPlus />
      </button>
    </div>
  );
}
