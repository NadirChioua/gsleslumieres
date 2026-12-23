'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { Lang, PostImage } from '@/content/instagram-posts';

const UI: Record<Lang, { photos: string; open: string; close: string }> = {
  fr: { photos: 'photos', open: 'Agrandir la photo', close: 'Fermer' },
  ar: { photos: 'صور', open: 'تكبير الصورة', close: 'إغلاق' },
  en: { photos: 'photos', open: 'Enlarge photo', close: 'Close' },
};

const srcSet = (img: PostImage) => (img.src640 ? `${img.src640} 640w, ${img.src} ${img.width}w` : undefined);

/**
 * Photo story: every Carousel photo shown whole (no cropping, nothing to swipe).
 * First photo large and eager (LCP), the others in a lazy masonry of framed prints.
 * A tap opens the photo full screen (native <dialog>, arrows + keyboard).
 */
export default function CarouselGallery({ images, lang, labels }: { images: PostImage[]; lang: Lang; labels: { prev: string; next: string } }) {
  const ui = UI[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [first, ...rest] = images;
  const total = String(images.length).padStart(2, '0');

  const show = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };
  const move = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') move(lang === 'ar' ? -1 : 1);
      if (e.key === 'ArrowLeft') move(lang === 'ar' ? 1 : -1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, move, lang]);

  const print = (img: PostImage, i: number, eager = false) => (
    <figure key={img.src} className="group relative mb-5 break-inside-avoid rounded-2xl bg-white p-2 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)] ring-1 ring-gold-500/25 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-14px_rgba(0,0,0,0.35)]">
      <button type="button" onClick={() => show(i)} aria-label={`${ui.open} ${i + 1}`} className="block w-full overflow-hidden rounded-xl bg-cream">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img.src}
          srcSet={srcSet(img)}
          sizes={eager ? '(max-width:1024px) 100vw, 960px' : '(max-width:640px) 100vw, (max-width:1024px) 50vw, 360px'}
          width={img.width}
          height={img.height}
          alt={img.alt[lang]}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          decoding="async"
          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </button>
      <figcaption className="flex items-center justify-between gap-3 px-2 pb-1 pt-3 text-xs text-ink/60">
        <span className="line-clamp-1">{img.alt[lang]}</span>
        <span className="shrink-0 font-heading text-sm text-gold-700">
          {String(i + 1).padStart(2, '0')} <span className="text-ink/30">/ {total}</span>
        </span>
      </figcaption>
      <Expand className="pointer-events-none absolute end-5 top-5 h-8 w-8 rounded-full bg-black/45 p-2 text-white opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
    </figure>
  );

  const current = open === null ? null : images[open];

  return (
    <div>
      <div className="rounded-[28px] bg-gradient-to-b from-cream via-white to-cream p-3 ring-1 ring-gold-500/20 sm:p-6">
        <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-gold-700">
          {images.length} {ui.photos}
        </p>
        <div className="mx-auto max-w-4xl">
          {print(first, 0, true)}
        </div>
        {rest.length ? (
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {rest.map((img, j) => print(img, j + 1))}
          </div>
        ) : null}
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-0 h-full max-h-none w-full max-w-none bg-black/90 p-0 backdrop:bg-black/80"
      >
        {current ? (
          <div className="flex h-full w-full items-center justify-center p-4" dir="ltr">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} width={current.width} height={current.height} alt={current.alt[lang]} className="max-h-[88vh] w-auto max-w-full rounded-lg object-contain" />
            <button type="button" onClick={() => dialog.current?.close()} aria-label={ui.close} className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25">
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
            {images.length > 1 ? (
              <>
                <button type="button" onClick={() => move(-1)} aria-label={labels.prev} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-white/25">
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => move(1)} aria-label={labels.next} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-white/25">
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </>
            ) : null}
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm font-bold text-white/80">
              {open! + 1} / {images.length}
            </p>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
