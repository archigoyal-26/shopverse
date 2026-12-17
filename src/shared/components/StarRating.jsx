import { FaRegStar, FaStar, FaStarHalfAlt } from 'react-icons/fa';

export default function StarRating({ rating = 0, count, size = 'text-sm' }) {
  const stars = [1, 2, 3, 4, 5].map((i) => {
    if (rating >= i - 0.25) return <FaStar key={i} />;
    if (rating >= i - 0.75) return <FaStarHalfAlt key={i} />;
    return <FaRegStar key={i} />;
  });
  return (
    <div className={`inline-flex items-center gap-1 ${size}`} aria-label={`Rated ${Number(rating).toFixed(1)} out of 5`}>
      <span className="flex gap-0.5 text-amber-400">{stars}</span>
      <span className="font-medium text-slate-600">{Number(rating).toFixed(1)}</span>
      {count !== undefined && <span className="text-slate-400">({count})</span>}
    </div>
  );
}
