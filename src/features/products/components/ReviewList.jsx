import StarRating from '@/shared/components/StarRating';
import { formatDate } from '@/shared/utils/format';

export default function ReviewList({ reviews = [], rating = 0 }) {
  return (
    <section className="mt-14" aria-labelledby="reviews-title">
      <h2 id="reviews-title" className="mb-5 text-xl font-bold">Customer reviews</h2>
      {reviews.length === 0 ? (
        <p className="card p-6 text-sm text-slate-500">No reviews yet for this product.</p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
          <div className="card h-fit p-6 text-center">
            <p className="text-5xl font-extrabold">{Number(rating).toFixed(1)}</p>
            <div className="mt-2 flex justify-center"><StarRating rating={rating} size="text-lg" /></div>
            <p className="mt-2 text-sm text-slate-500">{reviews.length} review{reviews.length > 1 ? 's' : ''}</p>
          </div>
          <ul className="space-y-4">
            {reviews.map((r, i) => (
              <li key={`${r.reviewerEmail}-${i}`} className="card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 font-bold text-brand-700">{r.reviewerName?.[0]}</span>
                    <div>
                      <p className="text-sm font-semibold">{r.reviewerName}</p>
                      <p className="text-xs text-slate-400">{formatDate(r.date)}</p>
                    </div>
                  </div>
                  <StarRating rating={r.rating} />
                </div>
                <p className="mt-3 text-sm text-slate-600">{r.comment}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
