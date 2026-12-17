import { Link } from 'react-router-dom';

export default function PromoBanner() {
  return (
    <section className="container-page mt-16">
      <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-slate-900 px-8 py-10 text-center text-white md:flex-row md:text-left">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-300">Limited-time demo offer</p>
          <h2 className="mt-2 text-3xl font-extrabold !text-white">Take 20% off your first order</h2>
          <p className="mt-2 text-slate-300">Apply code <span className="rounded bg-white/10 px-2 py-0.5 font-mono font-bold">WELCOME20</span> in your cart.</p>
        </div>
        <Link to="/shop" className="btn bg-white !px-8 !py-3 text-slate-900 hover:bg-slate-100">Start saving</Link>
      </div>
    </section>
  );
}
