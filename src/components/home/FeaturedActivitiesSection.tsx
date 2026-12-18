import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PostCard from '@/components/posts/PostCard';
import { LOCALE, localizedPath } from '@/lib/locale';
import { topPosts } from '@/lib/posts';

const UI = {
  fr: {
    eyebrow: 'Activités à la une',
    title: 'Les moments préférés de nos familles',
    subtitle: 'Les activités qui ont le plus touché les parents et les élèves sur notre Instagram, en photos et en vidéo.',
    all: 'Toutes les activités',
  },
  ar: {
    eyebrow: 'أبرز الأنشطة',
    title: 'اللحظات التي أحبّتها عائلاتنا أكثر',
    subtitle: 'الأنشطة التي تفاعل معها الآباء والتلاميذ أكثر على إنستغرام المدرسة، بالصور والفيديو.',
    all: 'كل الأنشطة',
  },
  en: {
    eyebrow: 'Featured activities',
    title: 'Our families’ favourite moments',
    subtitle: 'The activities parents and pupils engaged with most on our Instagram, in photos and video.',
    all: 'All activities',
  },
}[LOCALE];

/**
 * Standing rule (Nadir, Dec 18 2026): the home page always shows the school's most-engaging
 * activities (4 on desktop). Ranked by `engagement` in src/content/instagram-posts.ts.
 * Covers only (640w, lazy): no video is downloaded here.
 */
export default function FeaturedActivitiesSection({ count = 4, tone = 'cream' }: { count?: number; tone?: 'cream' | 'white' }) {
  const posts = topPosts(count);
  if (!posts.length) return null;
  return (
    <section className={`section-padding ${tone === 'cream' ? 'bg-cream' : ''}`} aria-labelledby="featured-activities">
      <div className="container-page">
        <p className="text-sm font-bold uppercase tracking-wider text-gold-700">{UI.eyebrow}</p>
        <h2 id="featured-activities" className="mt-2 font-heading text-3xl font-normal text-primary-800 md:text-4xl">
          {UI.title}
        </h2>
        <p className="mt-3 max-w-2xl text-base text-ink/70">{UI.subtitle}</p>
        <div className="mt-6 grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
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
