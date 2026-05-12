'use client';
import { useState, useEffect, useCallback } from 'react';

export default function Lightbox({ images, alt }) {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  const close = useCallback(() => setOpen(false), []);
  const next = useCallback(() => setIdx((i) => (i + 1) % images.length), [images.length]);
  const prev = useCallback(() => setIdx((i) => (i - 1 + images.length) % images.length), [images.length]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, close, next, prev]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => { setIdx(i); setOpen(true); }}
            className="img-hover aspect-[4/3] relative group bg-stone-100"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`${alt} — ${i + 1}`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
            <span className="absolute top-2 right-2 bg-white/90 px-2 py-1 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              ขยาย
            </span>
          </button>
        ))}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center animate-fade-in"
          onClick={close}
        >
          <button
            onClick={(e) => { e.stopPropagation(); close(); }}
            aria-label="close"
            className="absolute top-4 right-4 text-white/80 hover:text-white text-3xl leading-none w-10 h-10 flex items-center justify-center"
          >×</button>

          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="previous"
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl font-light w-12 h-12 flex items-center justify-center"
          >‹</button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[idx]}
            alt={`${alt} — ${idx + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] object-contain"
          />

          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="next"
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl font-light w-12 h-12 flex items-center justify-center"
          >›</button>

          <div className="absolute bottom-4 left-0 right-0 text-center text-sm text-white/80">
            <span className="font-medium">{alt}</span>
            <span className="mx-2 text-white/40">·</span>
            <span className="tabular-nums text-white/60">
              {String(idx + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
