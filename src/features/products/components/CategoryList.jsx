import { Link } from 'react-router-dom';
import Skeleton from '@/shared/components/Skeleton';
import { useCategories } from '../hooks/useCategories';

export default function CategoryList({ activeSlug }) {
  const { data: categories, isLoading, isError } = useCategories();
  const item = (active) =>
    `block rounded-lg px-3 py-2 text-sm transition ${active ? 'bg-[#263B35] font-semibold text-white' : 'text-slate-600 hover:bg-slate-100'}`;

  return (
    <div>
      <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-500">Categories</h3>
      {isLoading && <div className="space-y-2">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-8 w-full" />)}</div>}
      {isError && <p className="text-sm text-rose-600">Couldn’t load categories.</p>}
      {categories && (
        <ul className="max-h-72 space-y-0.5 overflow-y-auto pr-1">
          <li><Link to="/shop" className={item(!activeSlug)}>All products</Link></li>
          {categories.map((c) => (
            <li key={c.slug}><Link to={`/category/${c.slug}`} className={item(activeSlug === c.slug)}>{c.name}</Link></li>
          ))}
        </ul>
      )}
    </div>
  );
}
