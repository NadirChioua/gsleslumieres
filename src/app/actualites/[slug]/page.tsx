import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Instagram } from 'lucide-react';
import { buildMetadata } from '@/lib/metadata';
import BreadCrumb from '@/components/shared/BreadCrumb';
import CTASection from '@/components/shared/CTASection';
import JsonLd from '@/components/seo/JsonLd';
import { faqSchema } from '@/lib/schema';
import { LOCALE, localizedPath } from '@/lib/locale';
import { INSTAGRAM_POSTS } from '@/content/instagram-posts';
import ReelPlayer from '@/components/posts/ReelPlayer';
import CarouselGallery from '@/components/posts/CarouselGallery';
import { IS_PRODUCTION, listedPosts, postHref, postPath, postSchema, postText } from '@/lib/posts';

export const dynamicParams = false;

export function generateStaticParams() {
  return INSTAGRAM_POSTS.map((p) => ({ slug: p.slug }));
}

const UI = {
  fr: { news: 'Actualités', onIg: 'Voir la publication sur Instagram', related: 'À découvrir aussi', faq: 'Questions fréquentes', more: 'Autres actualités', video: 'Vidéo', prev: 'Image précédente', next: 'Image suivante' },
  ar: { news: 'المستجدات', onIg: 'شاهد المنشور على إنستغرام', related: 'اكتشف أيضاً', faq: 'أسئلة شائعة', more: 'مستجدات أخرى', video: 'فيديو', prev: 'الصورة السابقة', next: 'الصورة التالية' },
  en: { news: 'News', onIg: 'See the post on Instagram', related: 'Discover more', faq: 'Frequently asked questions', more: 'More news', video: 'Video', prev: 'Previous image', next: 'Next image' },
}[LOCALE];

const DATE_LOCALE = LOCALE === 'ar' ? 'ar-MA' : LOCALE === 'en' ? 'en-GB' : 'fr-MA';
const longDate = (d: string) => {
  const [y, m, day] = d.split('-').map(Number);
  return new Intl.DateTimeFormat(DATE_LOCALE, { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(y, m - 1, day));
};

const findPost = (slug: string) => INSTAGRAM_POSTS.find((p) => p.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) return {};
  const t = postText(post);
  const base = buildMetadata({ title: t.title, description: t.description, path: postPath(post.slug), ogImage: post.cover.src, keywords: post.keywords });
  return {
    ...base,
    openGraph: { ...base.openGraph, type: 'article', publishedTime: post.date },
    ...(post.draft && IS_PRODUCTION ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  const t = postText(post);
  const others = listedPosts().filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={postSchema(post)} />
      {t.faq?.length ? <JsonLd data={faqSchema(t.faq)} /> : null}
      <BreadCrumb
        items={[
          { name: UI.news, path: '/actualites' },
          { name: t.h1, path: postPath(post.slug) },
        ]}
      />

      <article className="section-y">
        <div className="container-page max-w-3xl">
          <time dateTime={post.date} className="text-sm font-bold uppercase tracking-wider text-gold-700">
            {longDate(post.date)}
          </time>
          <h1 className="mt-3 font-heading text-4xl font-normal leading-tight text-primary-800 md:text-5xl">{t.h1}</h1>
          {post.type === 'reel' && post.video ? (
            <div className="mt-6">
              <ReelPlayer video={post.video} label={`${UI.video} : ${t.h1}`} />
            </div>
          ) : null}
        </div>
        {post.type !== 'reel' || !post.video ? (
          <div className="container-page mt-8 max-w-6xl">
            <CarouselGallery images={post.images?.length ? post.images : [post.cover]} lang={LOCALE} labels={{ prev: UI.prev, next: UI.next }} />
          </div>
        ) : null}
        <div className="container-page max-w-3xl">
          <p className="mt-8 text-lg leading-relaxed text-ink/80">{t.intro}</p>

          <div className="mt-10 space-y-8">
            {t.sections.map((s) => (
              <section key={s.h2}>
                <h2 className="font-heading text-2xl font-normal text-primary-800 md:text-3xl">{s.h2}</h2>
                {s.body.map((para) => (
                  <p key={para.slice(0, 40)} className="mt-3 leading-relaxed text-ink/80">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {t.faq?.length ? (
            <section className="mt-10">
              <h2 className="font-heading text-2xl font-normal text-primary-800 md:text-3xl">{UI.faq}</h2>
              <dl className="mt-4 space-y-4">
                {t.faq.map((f) => (
                  <div key={f.question} className="rounded-lg bg-cream p-4">
                    <dt className="font-bold text-primary-800">{f.question}</dt>
                    <dd className="mt-1 text-ink/80">{f.answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          <section className="mt-10 rounded-lg border border-black/5 bg-white p-5 shadow-sm">
            <h2 className="font-bold text-primary-800">{UI.related}</h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              {post.related.map((r) => (
                <li key={r.path}>
                  <Link href={`${localizedPath(r.path)}/`.replace(/\/\/$/, '/')} className="btn-outline text-sm">
                    {r.label[LOCALE]} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            {post.instagramUrl ? (
              <a href={post.instagramUrl} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary-800 hover:underline">
                <Instagram className="h-4 w-4" aria-hidden="true" /> {UI.onIg}
              </a>
            ) : null}
          </section>

          {others.length ? (
            <section className="mt-10">
              <h2 className="font-heading text-2xl font-normal text-primary-800">{UI.more}</h2>
              <ul className="mt-4 space-y-2">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={postHref(o.slug)} className="text-primary-800 hover:underline">
                      {postText(o).h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </article>

      <CTASection />
    </>
  );
}
