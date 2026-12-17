import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiSearch, FiX } from 'react-icons/fi';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useClickOutside } from '@/shared/hooks/useClickOutside';
import { formatCurrency } from '@/shared/utils/format';
import { useProductSuggestions } from '../hooks/useProductSuggestions';

export default function SearchBox() {
  const navigate = useNavigate();
  const location = useLocation();
  const [term, setTerm] = useState('');
  const [open, setOpen] = useState(false);
  const debounced = useDebounce(term, 400); // debounce: only query after the user pauses typing
  const wrapRef = useRef(null);
  const { data: suggestions = [], isFetching } = useProductSuggestions(debounced);

  // Keep the box in sync when landing on /search?q=...
  useEffect(() => {
    if (location.pathname === '/search') {
      setTerm(new URLSearchParams(location.search).get('q') || '');
    }
  }, [location.pathname, location.search]);

  const close = useCallback(() => setOpen(false), []);
  useClickOutside(wrapRef, close, open);

  const submit = (e) => {
    e.preventDefault();
    const q = term.trim();
    if (!q) return;
    setOpen(false);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const showDropdown = open && debounced.trim().length >= 2;

  return (
    <div ref={wrapRef} className="relative w-full max-w-xl">
      <form onSubmit={submit} role="search" className="relative">
        <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={term}
          onChange={(e) => { setTerm(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Search products…"
          aria-label="Search products"
          className="input !rounded-full !bg-slate-100 !py-2 !pl-10 !pr-9 focus:!bg-white"
        />
        {term && (
          <button type="button" aria-label="Clear search" onClick={() => setTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
            <FiX />
          </button>
        )}
      </form>

      {showDropdown && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          {isFetching && suggestions.length === 0 && <p className="px-4 py-3 text-sm text-slate-400">Searching…</p>}
          {!isFetching && suggestions.length === 0 && <p className="px-4 py-3 text-sm text-slate-500">No products match “{debounced.trim()}”.</p>}
          {suggestions.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => { setOpen(false); navigate(`/product/${p.id}`); }}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-slate-50"
            >
              <img src={p.thumbnail} alt="" className="h-10 w-10 rounded-md bg-slate-100 object-contain" />
              <span className="min-w-0 flex-1 truncate text-sm font-medium">{p.title}</span>
              <span className="text-sm font-semibold text-brand-700">{formatCurrency(p.price)}</span>
            </button>
          ))}
          {suggestions.length > 0 && (
            <button type="button" onClick={submit} className="w-full border-t border-slate-100 px-4 py-2.5 text-center text-sm font-semibold text-brand-700 hover:bg-brand-50">
              See all results for “{debounced.trim()}”
            </button>
          )}
        </div>
      )}
    </div>
  );
}
