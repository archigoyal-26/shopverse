
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FiChevronDown,
  FiHeart,
  FiLogOut,
  FiMapPin,
  FiMenu,
  FiPackage,
  FiShoppingBag,
  FiShoppingCart,
  FiUser,
  FiX,
} from "react-icons/fi";
import SearchBox from "@/features/products/components/SearchBox";
import { useCategories } from "@/features/products/hooks/useCategories";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { selectCartCount } from "@/features/cart/store/cartSlice";
import ConfirmDialog from "@/shared/components/ConfirmDialog";
import { useClickOutside } from "@/shared/hooks/useClickOutside";

const linkClass = ({ isActive }) =>
  `relative px-3 py-2 text-sm font-medium transition-all duration-300 ${
    isActive
      ? "text-[#C58B62] after:absolute after:bottom-0 after:left-3 after:right-3 after:h-[2px] after:bg-[#C58B62]"
      : "text-[#646B63] hover:text-[#263B35]"
  }`;

function IconLink({ to, label, count, children }) {
  return (
    <Link
      to={to}
      aria-label={label}
      className="group relative grid h-10 w-10 place-items-center rounded-full text-[#263B35] transition-all duration-300 hover:bg-[#F0EFE8]"
    >
      <span className="transition-transform duration-300 group-hover:scale-110">
        {children}
      </span>

      {count > 0 && (
        <span className="absolute right-0 top-0 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-[#C58B62] px-1 text-[10px] font-bold text-white ring-2 ring-[#F8F7F2]">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector((s) => s.wishlist.ids.length);
  const { data: categories = [] } = useCategories();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const [catMenu, setCatMenu] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const userRef = useRef(null);
  const catRef = useRef(null);

  const closeUser = useCallback(() => setUserMenu(false), []);
  const closeCat = useCallback(() => setCatMenu(false), []);
  useClickOutside(userRef, closeUser, userMenu);
  useClickOutside(catRef, closeCat, catMenu);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenu(false);
    setCatMenu(false);
  }, [location.pathname]);

  const handleLogout = () => {
    setConfirmLogout(false);
    logout();
    navigate("/");
  };

  const menuItem =
    "flex items-center gap-3 px-4 py-3 text-sm text-[#555F56] transition-colors hover:bg-[#F8F7F2] hover:text-[#C58B62]";

  return (
    <header className="sticky top-0 z-40 border-b border-[#263B35]/10 bg-[#F8F7F2]/95 backdrop-blur-md">

      {/* ANNOUNCEMENT BAR */}
      <div className="bg-[#263B35] px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.13em] text-white sm:text-xs">
        Enjoy free shipping on orders over $100
        <span className="mx-2 text-[#C58B62]">|</span>
        Use code <strong className="text-[#E1B58F]">SAVE10</strong> at checkout
      </div>

      {/* MAIN NAVBAR */}
      <div className="container-page flex h-[76px] items-center gap-3 sm:gap-5">

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[#263B35] transition hover:bg-[#EFEEE8] lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <FiX className="h-5 w-5" />
          ) : (
            <FiMenu className="h-5 w-5" />
          )}
        </button>

        {/* LOGO */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#263B35] text-white transition-all duration-300 group-hover:bg-[#C58B62]">
            <FiShoppingBag size={19} strokeWidth={1.6} />
          </span>

          <span className="hidden font-serif text-2xl font-bold tracking-tight text-[#263B35] sm:inline">
            Shop<span className="font-normal italic text-[#C58B62]">Verse</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          className="ml-5 hidden items-center gap-2 lg:flex"
          aria-label="Main"
        >
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/shop" className={linkClass}>
            Shop
          </NavLink>

          {/* CATEGORY DROPDOWN */}
          <div className="relative" ref={catRef}>
            <button
              type="button"
              className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors ${
                catMenu
                  ? "text-[#C58B62]"
                  : "text-[#646B63] hover:text-[#263B35]"
              }`}
              onClick={() => setCatMenu((v) => !v)}
              aria-expanded={catMenu}
            >
              Categories
              <FiChevronDown
                className={`transition-transform duration-300 ${
                  catMenu ? "rotate-180" : ""
                }`}
              />
            </button>

            {catMenu && (
              <div className="absolute left-0 top-full mt-4 max-h-80 w-64 overflow-y-auto border border-[#263B35]/10 bg-white py-3 shadow-xl shadow-[#263B35]/[0.08]">
                <p className="mb-2 px-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C58B62]">
                  Explore collections
                </p>

                {categories.length === 0 && (
                  <p className="px-5 py-3 text-sm text-[#92948B]">
                    Loading...
                  </p>
                )}

                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/category/${c.slug}`}
                    className="group flex items-center justify-between px-5 py-2.5 text-sm text-[#555F56] transition-colors hover:bg-[#F8F7F2] hover:text-[#C58B62]"
                  >
                    {c.name}
                    <span className="text-[#C58B62] opacity-0 transition-opacity group-hover:opacity-100">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* SEARCH */}
        <div className="mx-3 hidden flex-1 md:block">
          <SearchBox />
        </div>

        <div className="flex-1 md:hidden" />

        {/* RIGHT ACTIONS */}
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">

          <IconLink to="/wishlist" label="Wishlist" count={wishlistCount}>
            <FiHeart className="h-[19px] w-[19px]" strokeWidth={1.6} />
          </IconLink>

          <IconLink to="/cart" label="Cart" count={cartCount}>
            <FiShoppingCart className="h-[19px] w-[19px]" strokeWidth={1.6} />
          </IconLink>

          {/* AUTHENTICATED USER */}
          {isAuthenticated ? (
            <div className="relative ml-1" ref={userRef}>
              <button
                type="button"
                onClick={() => setUserMenu((v) => !v)}
                aria-expanded={userMenu}
                aria-label="Account menu"
                className="flex items-center gap-2 rounded-full border border-transparent p-1 transition hover:border-[#263B35]/10 hover:bg-white"
              >
                {user?.image ? (
                  <img
                    src={user.image}
                    alt=""
                    className="h-9 w-9 rounded-full border border-[#C58B62]/30 bg-[#EDECE4] object-cover"
                  />
                ) : (
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-[#263B35] text-sm font-semibold text-white">
                    {user?.firstName?.[0] || "U"}
                  </span>
                )}

                <span className="hidden text-sm font-semibold text-[#263B35] xl:inline">
                  {user?.firstName}
                </span>

                <FiChevronDown
                  className={`hidden text-[#85877F] transition-transform duration-300 xl:block ${
                    userMenu ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* USER DROPDOWN */}
              {userMenu && (
                <div className="absolute right-0 top-full mt-3 w-60 overflow-hidden border border-[#263B35]/10 bg-white shadow-xl shadow-[#263B35]/[0.08]">

                  <div className="border-b border-[#263B35]/10 bg-[#F8F7F2] px-5 py-4">
                    <p className="font-serif text-lg font-semibold text-[#263B35]">
                      {user?.firstName} {user?.lastName}
                    </p>

                    <p className="mt-1 truncate text-xs text-[#85877F]">
                      {user?.email}
                    </p>
                  </div>

                  <div className="py-2">
                    <Link to="/account/profile" className={menuItem}>
                      <FiUser size={17} />
                      My profile
                    </Link>

                    <Link to="/account/orders" className={menuItem}>
                      <FiPackage size={17} />
                      My orders
                    </Link>

                    <Link to="/account/addresses" className={menuItem}>
                      <FiMapPin size={17} />
                      Addresses
                    </Link>

                    <div className="mx-4 my-1 border-t border-[#263B35]/10" />

                    <button
                      type="button"
                      onClick={() => setConfirmLogout(true)}
                      className={`${menuItem} w-full text-rose-600 hover:bg-rose-50 hover:text-rose-700`}
                    >
                      <FiLogOut size={17} />
                      Log out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="ml-2 inline-flex items-center justify-center bg-[#263B35] px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-all duration-300 hover:bg-[#C58B62] sm:text-sm"
            >
              Log in
            </Link>
          )}
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <div className="border-t border-[#263B35]/10 bg-[#F8F7F2] px-5 pb-6 pt-5 lg:hidden">

          <div className="mb-5 md:hidden">
            <SearchBox />
          </div>

          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C58B62]">
            Navigation
          </p>

          <nav className="flex flex-col gap-1" aria-label="Mobile">
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>

            <NavLink to="/shop" className={linkClass}>
              Shop
            </NavLink>

            <NavLink to="/wishlist" className={linkClass}>
              Wishlist
            </NavLink>

            <NavLink to="/cart" className={linkClass}>
              Cart
            </NavLink>

            {isAuthenticated && (
              <NavLink to="/account/orders" className={linkClass}>
                My orders
              </NavLink>
            )}
          </nav>

          {/* MOBILE CATEGORIES */}
          <div className="mt-7 border-t border-[#263B35]/10 pt-5">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C58B62]">
              Explore collections
            </p>

            <div className="flex max-h-48 flex-wrap gap-2 overflow-y-auto">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  className="border border-[#263B35]/15 bg-white px-4 py-2 text-xs font-medium text-[#555F56] transition-colors hover:border-[#C58B62] hover:text-[#C58B62]"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* LOGOUT CONFIRMATION */}
      <ConfirmDialog
        open={confirmLogout}
        title="Log out?"
        message="You will need to log in again to access your orders and checkout."
        confirmLabel="Log out"
        danger
        onConfirm={handleLogout}
        onCancel={() => setConfirmLogout(false)}
      />
    </header>
  );
}
