import { Link } from "react-router-dom";
import Skeleton from "@/shared/components/Skeleton";
import ErrorState from "@/shared/components/ErrorState";
import { useCategories } from "@/features/products/hooks/useCategories";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";

export default function CategoryShowcase() {
  const {
    data: categories,
    isLoading,
    isError,
    error,
    refetch,
  } = useCategories();

  return (
    <section className="container-page mt-20 mb-20">
      {/* SECTION HEADER */}
      <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
        <div>
          <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C58B62]">
            <span className="h-px w-7 bg-[#C58B62]" />
            Explore collections
          </span>

          <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#263B35] sm:text-4xl">
            Shop by category<span className="text-[#C58B62]">.</span>
          </h2>

          <p className="mt-3 max-w-md text-sm leading-6 text-[#85877F]">
            Discover something you'll love. Browse our carefully selected
            collections.
          </p>
        </div>

        <Link
          to="/shop"
          className="group inline-flex items-center gap-2 border-b border-[#263B35]/30 pb-2 text-sm font-semibold text-[#263B35] transition-colors hover:border-[#C58B62] hover:text-[#C58B62]"
        >
          View all collections
          <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>

      {/* ERROR STATE */}
      {isError ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : (
        /* CATEGORY GRID */
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 8 }, (_, i) => (
                <Skeleton key={i} className="h-40 rounded-sm" />
              ))
            : categories.slice(0, 8).map((c, i) => (
                <Link
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  className="group relative flex min-h-[155px] flex-col justify-between overflow-hidden border border-[#263B35]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C58B62]/50 hover:shadow-xl hover:shadow-[#263B35]/[0.06] sm:min-h-[180px] sm:p-7"
                >
                  {/* TOP CONTENT */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium tracking-[0.16em] text-[#A0A096]">
                      COLLECTION / 0{i + 1}
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#263B35]/10 text-[#C58B62] transition-all duration-300 group-hover:border-[#263B35] group-hover:bg-[#263B35] group-hover:text-white">
                      <FiArrowUpRight size={16} />
                    </span>
                  </div>

                  {/* BOTTOM CONTENT */}
                  <div className="relative mt-8">
                    <div className="mb-3 h-px w-8 bg-[#C58B62] transition-all duration-300 group-hover:w-14" />

                    <h3 className="font-serif text-xl font-medium capitalize leading-snug text-[#263B35] transition-colors group-hover:text-[#A87550] sm:text-2xl">
                      {c.name}
                    </h3>

                    <div className="mt-3 flex items-center gap-2 text-xs text-[#92948B]">
                      <span>Explore category</span>
                      <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>

                  {/* DECORATIVE BACKGROUND */}
                  <div className="pointer-events-none absolute -bottom-12 -right-10 h-32 w-32 rounded-full border border-[#263B35]/[0.04] transition-transform duration-500 group-hover:scale-125" />
                </Link>
              ))}
        </div>
      )}

      {/* BOTTOM DECORATIVE LINE */}
      {!isLoading && !isError && (
        <div className="mt-10 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#263B35]/10" />
          <span className="font-serif text-sm italic text-[#A0A096]">
            Find your favorites
          </span>
          <div className="h-px flex-1 bg-[#263B35]/10" />
        </div>
      )}
    </section>
  );
}
