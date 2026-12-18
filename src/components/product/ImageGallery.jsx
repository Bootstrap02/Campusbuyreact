import { useState } from 'react';
import Icon from '../ui/Icon.jsx';

export default function ImageGallery({ images, title }) {
  const [index, setIndex] = useState(0);
  if (!images.length) {
    return <div className="grid aspect-square w-full place-items-center rounded-2xl bg-ink-100/60 text-ink-300"><Icon name="image" className="h-16 w-16" /></div>;
  }
  const go = (d) => setIndex((i) => (i + d + images.length) % images.length);
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-ink-100/60">
        <img src={images[index]} alt={`${title} – photo ${index + 1}`} className="h-full w-full object-contain" />
        {images.length > 1 && (
          <>
            <button onClick={() => go(-1)} className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow" aria-label="Previous photo"><Icon name="left" /></button>
            <button onClick={() => go(1)} className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow" aria-label="Next photo"><Icon name="right" /></button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button key={src} onClick={() => setIndex(i)} className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${i === index ? 'border-brand-deep' : 'border-transparent'}`} aria-label={`Show photo ${i + 1}`}>
              <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
