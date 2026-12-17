import { useEffect, useState } from 'react';

export default function PriceFilter({ min, max, onApply }) {
  const [lo, setLo] = useState(min ?? '');
  const [hi, setHi] = useState(max ?? '');
  const [error, setError] = useState('');

  useEffect(() => {
    setLo(min ?? '');
    setHi(max ?? '');
  }, [min, max]);

  const apply = (e) => {
    e.preventDefault();
    const a = lo === '' ? null : Number(lo);
    const b = hi === '' ? null : Number(hi);
    if ((a !== null && a < 0) || (b !== null && b < 0)) return setError('Prices cannot be negative.');
    if (a !== null && b !== null && a > b) return setError('Minimum must not exceed maximum.');
    setError('');
    onApply({ min: a, max: b });
  };

  const clear = () => {
    setLo('');
    setHi('');
    setError('');
    onApply({ min: null, max: null });
  };

  return (
    <form onSubmit={apply}>
      <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-500">Price range</h3>
      <div className="flex items-center gap-2">
        <input type="number" min="0" inputMode="decimal" placeholder="Min" aria-label="Minimum price" value={lo} onChange={(e) => setLo(e.target.value)} className="input !px-3 !py-2" />
        <span className="text-slate-400">–</span>
        <input type="number" min="0" inputMode="decimal" placeholder="Max" aria-label="Maximum price" value={hi} onChange={(e) => setHi(e.target.value)} className="input !px-3 !py-2" />
      </div>
      {error && <p role="alert" className="mt-1 text-xs font-medium text-rose-600">{error}</p>}
      <div className="mt-3 flex gap-2">
        <button type="submit" className="btn btn-primary flex-1 !py-2">Apply</button>
        <button type="button" onClick={clear} className="btn btn-secondary !py-2">Clear</button>
      </div>
    </form>
  );
}
