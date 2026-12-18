# Instagram → site (Reels & Carousels of @gs.leslumiers)

Every Reel or Carousel the school publishes on Instagram becomes an article page:
`/actualites/<slug>/` (FR), `/ar/actualites/<slug>/`, `/en/actualites/<slug>/`.
Trigger: Nadir says the post is live and sends the link (+ the media files or a Drive folder,
because Instagram can't be read from the cloud and the school account isn't connected to any tool).

## Getting the media (automatic)
1. Apify connector (never an API key): `apify/instagram-scraper`, `directUrls: ["https://www.instagram.com/gs.leslumiers/"]`,
   `resultsType: "posts"`, `resultsLimit: 5-8` (≈ $0.003 per post on the free tier). Check `ownerUsername` = gs.leslumiers.
2. For each new Reel / Carousel, write `content/instagram-import/<shortCode>.json`:
   carousel → `images` = every `childPosts[].displayUrl` in order; reel → `video` = videoUrl, `poster` = displayUrl,
   `mute: true` when `musicInfo.uses_original_audio` is false (Instagram library music is licensed for Instagram only).
3. Push to a preview branch (never main). `.github/workflows/instagram-media.yml` downloads from Instagram's CDN
   (links expire in a few days), converts (WebP 1080/640, 720p MP4, metadata stripped), commits the files and
   `<shortCode>.media.json` (the `cover` / `images` / `video` fields) back to the branch.
4. Pull, look at the slides / a frame sheet of the reel, then fill `src/content/instagram-posts.ts`.
- Fallback: Nadir sends the post link + files (or a Drive folder); run `scripts/add-instagram-post.mjs` by hand.

## Understanding the post (before writing)
- Caption first. Reels: transcribe the audio (whisper) and look at a few key frames.
  Carousels: read every slide (OCR when a slide has text).
- Page text 300-700 words, only from the caption, the transcript/slides and real school facts.

## Steps (≈10 min per post)
1. Put the post's original files in a folder, in Instagram order (01.jpg, 02.jpg… or the reel .mp4).
2. `node scripts/add-instagram-post.mjs --slug <slug> --media <folder>` → WebP 1080/640, 720p MP4 + poster,
   EXIF/GPS stripped. Paste the printed `cover` / `images` / `video` into `src/content/instagram-posts.ts`.
3. Write `text.fr`, `text.ar`, `text.en` (rules below), alt texts, `related`, `instagramUrl`, `date`.
   Leave `draft: true`.
4. Branch from latest main, push, open the Vercel preview: drafts show there only.
5. Send Nadir the preview link. Only on his yes for that page: remove `draft`, merge to main.
6. After deploy: check the 3 URLs return 200, the page is in `/sitemap.xml`, then request indexing
   in Search Console (FR URL first).

## Display (self-hosted, no Instagram embed)
- Post page: Reel = poster + play button, the MP4 loads only on click; Carousel = all slides,
  swipeable (CSS scroll-snap), first slide eager, others lazy. "Voir sur Instagram" link kept.
- Home (after "La vie scolaire") and Actualités: grid of the latest posts, covers only (640w, lazy).
- Why not embeds: Instagram's embed.js is heavy, slows LCP, gives Google no indexable media,
  and breaks if the post is removed.

## School rules
- Use only the media already published on Instagram. No AI edits, no retouching, never on children.
- Faces: only media the school already published (permission per folder). If unsure, ask.
- Facts only from the caption, the site or Nadir. No invented numbers, names, results or dates.

## SEO rules per page
- `title` ≤ 60 chars (main keyword + "Tanger"), `description` ≤ 160, one `h1`, unique per language.
- Video or photos right under the H1 (the media is the main content).
- 3-4 H2 written as real parent questions, each followed by a direct 40-60 word answer.
  Cover the follow-up questions a parent would ask (who, where, which level, how to enrol).
- 2-4 FAQ items (become FAQPage schema). Total text ~400-700 words: substance, not filler.
- `related`: 2-3 internal links to money pages (cycle page that matches the age, inscription, activités).
- Each page must say something new about this event. No near-copies of other posts.
- Arabic: Modern Standard Arabic, natural, not a literal translation. Slug in French without accents.
- Schema is automatic: NewsArticle (+ VideoObject for reels), BreadcrumbList, FAQPage; hreflang FR/AR/EN.

## Featured activities (standing rule, Nadir, 18 Dec 2026)
- The home page (right after the intro) and /activites-parascolaires always show the 4 most-engaging posts
  (`FeaturedActivitiesSection`, ranking in `topPosts()` = likes + 2 × comments).
- Each time posts are pulled with Apify, update `engagement` (likes, comments, views, checkedAt) on every post in
  `src/content/instagram-posts.ts`, so the ranking stays current. New posts with high engagement enter automatically.
- Skip a post whose video is published rotated or without usable media; tell Nadir.
