'use client';

import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Lang, PostImage } from '@/content/instagram-posts';

/** Swipeable Carousel (CSS scroll-snap, no library). First slide eager, others lazy. */
export default function CarouselGallery({ images, lang, labels }: { images: PostImage[]; lang: Lang; labels: { prev: string; next: string } }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const first = images[0];

  const go = (dir: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: el.clientWidth * Math.min(images.length - 1, Math.max(0, index + dir)), behavior: 'smooth' });
  };

  return (
    <div className="relative mx-auto max-w-xl">
      <div
        ref={track}
        dir="ltr"
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-lg [scrollbar-width:none]"
        style={{ aspectRatio: `${first.width} / ${first.height}` }}
      >
        {images.map((img, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={img.src}
            src={img.src}
            srcSet={img.src640 ? `${img.src640} 640w, ${img.src} ${img.width}w` : undefined}
            sizes={img.src640 ? '(max-width:640px) 100vw, 576px' : undefined}
            width={img.width}
            height={img.height}
            alt={img.alt[lang]}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : undefined}
            decoding="async"
            className="h-full w-full flex-none snap-center object-cover"
          />
        ))}
      </div>
      {images.length > 1 ? (
        <div dir="ltr" className="mt-3 flex items-center justify-center gap-4">
          <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label={labels.prev} className="rounded-full bg-cream p-2 text-primary-800 disabled:opacity-40">
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="text-sm font-bold text-primary-800" aria-live="polite">
            {index + 1} / {images.length}
          </span>
          <button type="button" onClick={() => go(1)} disabled={index === images.length - 1} aria-label={labels.next} className="rounded-full bg-cream p-2 text-primary-800 disabled:opacity-40">
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
