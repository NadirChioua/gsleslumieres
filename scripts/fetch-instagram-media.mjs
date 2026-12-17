// Download + prepare the media of Instagram posts listed in content/instagram-import/<shortCode>.json.
// Runs in GitHub Actions (.github/workflows/instagram-media.yml), because Instagram's CDN links
// (from the Apify instagram-scraper results) expire within days and can't be reached from every machine.
//
// Manifest (one per post), written from the Apify item of the school's own account:
// {
//   "shortCode": "Dg3LEnYgDDp", "slug": "nzaha-...", "type": "carousel" | "reel",
//   "images": ["https://…cdninstagram.com/….jpg", …],          // carousel: every slide, in order
//   "video": "https://…cdninstagram.com/….mp4", "poster": "https://…jpg", // reel
//   "mute": true                                                  // reel with Instagram library music
// }
// Output: public/images/posts/<slug>/…, public/video/optimized/post-<slug>.mp4 and
// content/instagram-import/<shortCode>.media.json (the cover/images/video fields for instagram-posts.ts).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const DIR = 'content/instagram-import';
const ALLOWED = /(^|\.)cdninstagram\.com$|(^|\.)fbcdn\.net$/;

function checkUrl(u) {
  const url = new URL(u);
  if (url.protocol !== 'https:' || !ALLOWED.test(url.hostname)) throw new Error(`Refused host: ${url.hostname}`);
  return url.href;
}

async function download(u, file) {
  const res = await fetch(checkUrl(u));
  if (!res.ok) throw new Error(`${res.status} for ${new URL(u).pathname}`);
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
}

const manifests = fs.existsSync(DIR)
  ? fs.readdirSync(DIR).filter((f) => /^[A-Za-z0-9_-]+\.json$/.test(f) && !f.endsWith('.media.json'))
  : [];

let done = 0;
for (const f of manifests) {
  const code = f.replace(/\.json$/, '');
  const outJson = path.join(DIR, `${code}.media.json`);
  if (fs.existsSync(outJson)) continue;
  const m = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
  if (!/^[a-z0-9-]+$/.test(m.slug || '')) throw new Error(`Bad slug in ${f}`);
  const tmp = path.join('/tmp/ig', code);
  const media = path.join(tmp, 'media');
  fs.mkdirSync(media, { recursive: true });
  const args = ['scripts/add-instagram-post.mjs', '--slug', m.slug, '--media', media];
  if (m.type === 'reel') {
    await download(m.video, path.join(media, 'reel.mp4'));
    if (m.poster) {
      const p = path.join(tmp, 'poster.jpg');
      await download(m.poster, p);
      args.push('--poster', p);
    }
    if (m.mute) args.push('--mute', '1');
  } else {
    for (const [i, u] of (m.images || []).entries()) {
      await download(u, path.join(media, `${String(i + 1).padStart(2, '0')}.jpg`));
    }
  }
  const out = execFileSync('node', args, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
  fs.writeFileSync(outJson, out);
  console.log(`✓ ${code} → ${m.slug}`);
  done += 1;
}
console.log(`${done} post(s) prepared.`);
