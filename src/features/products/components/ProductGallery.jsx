import { useState } from 'react';

export default function ProductGallery({ product }) {
  const images = product.images?.length ? product.images : [product.thumbnail];
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <img src={images[active]} alt={product.title} className="h-full w-full object-contain p-6 transition duration-300" />
      </div>
      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === active}
              className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition ${i === active ? 'border-brand-600' : 'border-slate-200 hover:border-slate-400'}`}
            >
              <img src={src} alt="" className="h-full w-full object-contain p-1.5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
