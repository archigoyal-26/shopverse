import { Link } from 'react-router-dom';
import { FiShoppingBag } from 'react-icons/fi';

export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="container-page grid min-h-[70vh] place-items-center py-12">
      <div className="card w-full max-w-md p-8">
        <Link to="/" className="mx-auto mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-brand-600 text-white"><FiShoppingBag className="h-6 w-6" /></Link>
        <h1 className="text-center text-2xl font-extrabold">{title}</h1>
        <p className="mb-6 mt-1 text-center text-sm text-slate-500">{subtitle}</p>
        {children}
        <div className="mt-6 text-center text-sm text-slate-500">{footer}</div>
      </div>
    </div>
  );
}
