import { NavLink, Outlet } from 'react-router-dom';
import { FiHeart, FiMapPin, FiPackage, FiUser } from 'react-icons/fi';
import { useAuth } from '@/features/auth/hooks/useAuth';

const item = ({ isActive }) =>
  `flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition ${isActive ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`;

export default function AccountLayout() {
  const { user } = useAuth();
  return (
    <div className="container-page py-8">
      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="card h-fit p-5">
          <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-5">
            {user?.image ? (
              <img src={user.image} alt="" className="h-12 w-12 rounded-full bg-brand-100 object-cover" />
            ) : (
              <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-600 font-bold text-white">{user?.firstName?.[0]}</span>
            )}
            <div className="min-w-0">
              <p className="truncate font-semibold">{user?.firstName} {user?.lastName}</p>
              <p className="truncate text-xs text-slate-500">@{user?.username}</p>
            </div>
          </div>
          <nav className="flex gap-2 overflow-x-auto lg:flex-col" aria-label="Account">
            <NavLink to="/account/profile" className={item}><FiUser /> Profile</NavLink>
            <NavLink to="/account/orders" className={item}><FiPackage /> My orders</NavLink>
            <NavLink to="/account/addresses" className={item}><FiMapPin /> Addresses</NavLink>
            <NavLink to="/wishlist" className={item}><FiHeart /> Wishlist</NavLink>
          </nav>
        </aside>
        <section className="min-w-0">
          <Outlet />
        </section>
      </div>
    </div>
  );
}
