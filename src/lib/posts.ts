import { INSTAGRAM_POSTS, type InstagramPost } from '@/content/instagram-posts';
import { LOCALE, localizedPath } from './locale';
import { SITE_URL, SCHOOL } from './constants';

// Drafts show on previews (and local builds) but stay unlisted + noindex in production.
export const IS_PRODUCTION = process.env.VERCEL_ENV === 'production';

export const isPublished = (p: InstagramPost) => !p.draft || !IS_PRODUCTION;

export const listedPosts = () =>
  INSTAGRAM_POSTS.filter(isPublished).sort((a, b) => b.date.localeCompare(a.date));

/** Engagement score: likes + 2 × comments (views are left out so Reels and Carousels compare fairly). */
export const engagementScore = (p: InstagramPost) => (p.engagement ? p.engagement.likes + 2 * p.engagement.comments : 0);

/** Most-engaging published posts, best first (ties: newest first). */
export const topPosts = (n = 4) =>
  [...listedPosts()].sort((a, b) => engagementScore(b) - engagementScore(a) || b.date.localeCompare(a.date)).slice(0, n);

export const postPath = (slug: string) => `/actualites/${slug}`;
export const postHref = (slug: string) => `${localizedPath(postPath(slug))}/`;
export const postText = (p: InstagramPost) => p.text[LOCALE];

const ORG_ID = `${SITE_URL}/#organization`;
const IN_LANGUAGE = LOCALE === 'ar' ? 'ar-MA' : LOCALE === 'en' ? 'en' : 'fr-MA';
const abs = (src: string) => (src.startsWith('http') ? src : `${SITE_URL}${src}`);

/** Article (+ VideoObject for Reels) JSON-LD for one post page. */
export function postSchema(p: InstagramPost) {
  const t = postText(p);
  const url = `${SITE_URL}${postHref(p.slug)}`;
  const images = [p.cover, ...(p.images ?? [])].map((i) => abs(i.src));
  const published = `${p.date}T09:00:00+01:00`;
  const article: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    '@id': `${url}#article`,
    headline: t.h1.slice(0, 110),
    description: t.description,
    image: images,
    datePublished: published,
    dateModified: published,
    inLanguage: IN_LANGUAGE,
    mainEntityOfPage: url,
    author: { '@type': 'Organization', '@id': ORG_ID, name: SCHOOL.name },
    publisher: { '@id': ORG_ID },
    ...(p.instagramUrl ? { sameAs: p.instagramUrl } : {}),
  };
  if (p.type === 'reel' && p.video) {
    const s = p.video.durationSec;
    article.video = {
      '@type': 'VideoObject',
      name: t.h1,
      description: t.description,
      thumbnailUrl: abs(p.video.poster),
      contentUrl: abs(p.video.src),
      uploadDate: published,
      duration: `PT${Math.floor(s / 60)}M${s % 60}S`,
      inLanguage: IN_LANGUAGE,
    };
  }
  return article;
}
