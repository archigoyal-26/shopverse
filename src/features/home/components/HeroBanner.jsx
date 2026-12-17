
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiShoppingBag,
  FiArrowUpRight,
} from "react-icons/fi";

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-[#F8F7F2] text-[#263B35]">

      {/* Subtle Background Decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full border border-[#263B35]/[0.06]" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-[#263B35]/[0.06]" />

      <div className="container-page relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">

        {/* LEFT CONTENT */}
        <div className="max-w-xl">

          <div className="inline-flex items-center gap-2 border-b border-[#C58B62] pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A87550]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C58B62]" />
            New season collection
          </div>

          <h1 className="mt-8 text-5xl font-semibold leading-[1.12] tracking-tight text-[#263B35] sm:text-6xl lg:text-[4.5rem]">
            Find your
            <span className="block font-serif italic font-normal text-[#C58B62]">
              everyday
            </span>
            essentials.
          </h1>

          <p className="mt-7 max-w-md text-base leading-8 text-[#6F756F] sm:text-lg">
            Discover thoughtfully selected products for your
            lifestyle. From everyday essentials to something
            special, find everything you love in one place.
          </p>

          {/* OFFER */}
          <div className="mt-7 inline-flex items-center gap-3 rounded-md bg-[#EDECE4] px-4 py-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#263B35] text-white">
              <FiShoppingBag size={16} />
            </span>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#263B35]">
                A little something for you
              </p>
              <p className="mt-1 text-sm text-[#777B72]">
                Use <strong className="text-[#C58B62]">SAVE10</strong> and get 10% off.
              </p>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/shop"
              className="group inline-flex items-center gap-4 rounded-sm bg-[#263B35] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1B2D28]"
            >
              Explore collection
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/category/smartphones"
              className="group inline-flex items-center gap-2 border-b border-[#263B35]/30 py-3 text-sm font-semibold text-[#263B35] transition-colors hover:border-[#C58B62] hover:text-[#C58B62]"
            >
              Explore smartphones
              <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>

          {/* BOTTOM INFO */}
          <div className="mt-14 flex items-center gap-8 border-t border-[#263B35]/10 pt-7">
            <div>
              <p className="font-serif text-2xl text-[#263B35]">01</p>
              <p className="mt-1 text-[11px] uppercase tracking-widest text-[#85877F]">
                Quality first
              </p>
            </div>

            <div className="h-10 w-px bg-[#263B35]/15" />

            <div>
              <p className="font-serif text-2xl text-[#263B35]">02</p>
              <p className="mt-1 text-[11px] uppercase tracking-widest text-[#85877F]">
                Curated finds
              </p>
            </div>

            <div className="h-10 w-px bg-[#263B35]/15" />

            <div>
              <p className="font-serif text-2xl text-[#263B35]">03</p>
              <p className="mt-1 text-[11px] uppercase tracking-widest text-[#85877F]">
                Easy shopping
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT CATEGORY SHOWCASE */}
        <div className="relative hidden lg:block">

          <div className="grid grid-cols-2 gap-4">

            {[
              ["Smartphones", "smartphones"],
              ["Laptops", "laptops"],
              ["Fragrances", "fragrances"],
              ["Furniture", "furniture"],
            ].map(([label, slug], i) => (
              <Link
                key={slug}
                to={`/category/${slug}`}
                className={`group relative flex min-h-[210px] flex-col justify-between overflow-hidden border border-[#263B35]/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C58B62]/60 hover:shadow-xl hover:shadow-[#263B35]/[0.06] ${
                  i % 2 ? "mt-10" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="text-xs tracking-[0.15em] text-[#A0A096]">
                    COLLECTION / 0{i + 1}
                  </span>

                  <FiArrowUpRight
                    size={19}
                    className="text-[#C58B62] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

                <div>
                  <div className="mb-4 h-px w-10 bg-[#C58B62] transition-all duration-300 group-hover:w-16" />

                  <h3 className="font-serif text-2xl font-medium text-[#263B35]">
                    {label}
                  </h3>

                  <p className="mt-2 text-xs tracking-wide text-[#92948B]">
                    Discover collection
                  </p>
                </div>
              </Link>
            ))}

          </div>

          {/* DECORATIVE LABEL */}
          <div className="absolute -bottom-8 -left-8 bg-[#C58B62] px-6 py-5 text-white shadow-lg">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/75">
              Curated for you
            </p>
            <p className="mt-1 font-serif text-xl italic">
              Shop beautifully.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
