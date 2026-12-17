import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PostCard from '@/components/posts/PostCard';
import { LOCALE, localizedPath } from '@/lib/locale';
import { listedPosts } from '@/lib/posts';

const UI = {
  fr: { eyebrow: 'Sur Instagram', title: 'Nos dernières publications', all: 'Toutes les actualités' },
  ar: { eyebrow: 'على إنستغرام', title: 'آخر منشوراتنا', all: 'كل المستجدات' },
  en: { eyebrow: 'On Instagram', title: 'Our latest posts', all: 'All news' },
}[LOCALE];

/** Latest 3 Instagram posts (covers only, lazy). Renders nothing while no post is published. */
export default function LatestPostsSection() {
  const posts = listedPosts().slice(0, 3);
  if (!posts.length) return null;
  return (
    <section className="section-padding" aria-labelledby="latest-posts">
      <div className="container-page">
        <p className="text-sm font-bold uppercase tracking-wider text-gold-700">{UI.eyebrow}</p>
        <h2 id="latest-posts" className="mt-2 font-heading text-3xl font-normal text-primary-800 md:text-4xl">
          {UI.title}
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
        <Link href={`${localizedPath('/actualites')}/`} className="btn-outline mt-6 inline-flex text-sm">
          {UI.all} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
