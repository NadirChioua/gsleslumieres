import Link from 'next/link';
import { Images, PlayCircle } from 'lucide-react';
import type { InstagramPost } from '@/content/instagram-posts';
import { LOCALE } from '@/lib/locale';
import { postHref, postText } from '@/lib/posts';

const DATE_LOCALE = LOCALE === 'ar' ? 'ar-MA' : LOCALE === 'en' ? 'en-GB' : 'fr-MA';
const fmt = (d: string) => {
  const [y, m, day] = d.split('-').map(Number);
  return new Intl.DateTimeFormat(DATE_LOCALE, { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(y, m - 1, day));
};

/** Lightweight card: poster/cover only (lazy, fixed ratio, no video download). */
export default function PostCard({ post }: { post: InstagramPost }) {
  const t = postText(post);
  const img = post.cover;
  return (
    <article className="group h-full overflow-hidden rounded-lg border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={postHref(post.slug)} className="block h-full">
        <div className="relative aspect-[4/5] overflow-hidden bg-cream">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img.src640 ?? img.src}
            width={img.width}
            height={img.height}
            alt={img.alt[LOCALE]}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 text-xs font-bold text-white">
            {post.type === 'reel' ? <PlayCircle className="h-4 w-4" aria-hidden="true" /> : <Images className="h-4 w-4" aria-hidden="true" />}
            {post.type === 'carousel' && post.images ? post.images.length : null}
          </span>
        </div>
        <div className="p-4">
          <time dateTime={post.date} className="text-xs font-bold uppercase tracking-wider text-gold-700">
            {fmt(post.date)}
          </time>
          <h3 className="mt-2 font-heading text-xl font-normal leading-snug text-primary-800">{t.h1}</h3>
        </div>
      </Link>
    </article>
  );
}
