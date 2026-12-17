
import { Link } from 'react-router-dom';
import {
  FiShoppingBag,
  FiArrowUpRight,
  FiInstagram,
  FiFacebook,
  FiMail,
  FiArrowRight,
} from 'react-icons/fi';

export default function Footer() {
  const col = 'text-sm text-[#D0D4CC] transition-colors duration-300 hover:text-[#C58B62]';

  return (
    <footer className="mt-20 bg-[#263B35] text-[#F8F7F2]">

      {/* MAIN FOOTER */}
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-20">

        {/* BRAND COLUMN */}
        <div className="lg:pr-8">
          <Link to="/" className="group inline-flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-[#E1B58F] transition-all duration-300 group-hover:border-[#C58B62] group-hover:bg-[#C58B62] group-hover:text-white">
              <FiShoppingBag size={20} />
            </span>

            <span className="font-serif text-2xl font-semibold tracking-tight">
              Shop<span className="font-normal italic text-[#C58B62]">Verse</span>
            </span>
          </Link>

          <p className="mt-6 max-w-xs text-sm leading-7 text-[#B7C0B6]">
            A thoughtfully designed demo storefront powered by the DummyJSON
            API. Discover everyday essentials and enjoy a seamless shopping
            experience.
          </p>

          {/* SOCIAL LINKS */}
          <div className="mt-7 flex items-center gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#D0D4CC] transition-all hover:border-[#C58B62] hover:bg-[#C58B62] hover:text-white"
            >
              <FiInstagram size={17} />
            </a>

            <a
              href="#"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#D0D4CC] transition-all hover:border-[#C58B62] hover:bg-[#C58B62] hover:text-white"
            >
              <FiFacebook size={17} />
            </a>

            <a
              href="mailto:hello@shopverse.com"
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#D0D4CC] transition-all hover:border-[#C58B62] hover:bg-[#C58B62] hover:text-white"
            >
              <FiMail size={17} />
            </a>
          </div>
        </div>

        {/* SHOP LINKS */}
        <div>
          <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#C58B62]">
            Explore
          </h3>

          <ul className="space-y-4">
            <li>
              <Link className={col} to="/shop">All products</Link>
            </li>
            <li>
              <Link className={col} to="/category/smartphones">Smartphones</Link>
            </li>
            <li>
              <Link className={col} to="/category/laptops">Laptops</Link>
            </li>
            <li>
              <Link className={col} to="/category/beauty">Beauty</Link>
            </li>
          </ul>
        </div>

        {/* ACCOUNT LINKS */}
        <div>
          <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#C58B62]">
            Your account
          </h3>

          <ul className="space-y-4">
            <li>
              <Link className={col} to="/account/profile">My profile</Link>
            </li>
            <li>
              <Link className={col} to="/account/orders">My orders</Link>
            </li>
            <li>
              <Link className={col} to="/wishlist">Wishlist</Link>
            </li>
            <li>
              <Link className={col} to="/cart">Shopping cart</Link>
            </li>
          </ul>
        </div>

        {/* DEMO INFORMATION */}
        <div>
          <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#C58B62]">
            Behind the store
          </h3>

          <ul className="space-y-4 text-sm leading-6 text-[#B7C0B6]">
            <li>
              <span className="block text-[#F8F7F2]">Product & authentication</span>
              DummyJSON API
            </li>

            <li>
              <span className="block text-[#F8F7F2]">Orders & payments</span>
              Simulated locally
            </li>

            <li>
              <span className="block text-[#F8F7F2]">Available coupons</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {['SAVE10', 'WELCOME20', 'FREESHIP'].map((coupon) => (
                  <span
                    key={coupon}
                    className="border border-white/15 px-2.5 py-1 text-[10px] tracking-wide text-[#E1B58F]"
                  >
                    {coupon}
                  </span>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-[#AEB8AD]">
            © {new Date().getFullYear()} ShopVerse. Demo store. All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-xs text-[#AEB8AD]">
            Crafted with care
            <span className="h-1 w-1 rounded-full bg-[#C58B62]" />
            Built with React, Redux Toolkit &amp; TanStack Query
          </p>

          <Link
            to="/"
            className="group flex items-center gap-2 text-xs font-semibold text-[#E1B58F] transition-colors hover:text-white"
          >
            Back to top
            <FiArrowRight className="-rotate-45 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </Link>

        </div>
      </div>

      {/* DEMO DISCLAIMER */}
      <div className="border-t border-white/5 bg-[#1E302A] py-3">
        <p className="container-page text-center text-[10px] leading-5 text-[#9DA99E]">
          This is a demo storefront. No real payments are processed and no real orders are placed.
        </p>
      </div>

    </footer>
  );
}
