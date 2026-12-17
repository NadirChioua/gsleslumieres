// Prepare the media of one Instagram post for the site (no AI, no retouching: resize + compress only).
//
//   node scripts/add-instagram-post.mjs --slug <slug> --media <folder> [--poster <cover.jpg>] [--mute 1]
//
// <folder> holds the published post's files, in Instagram order (01.jpg, 02.jpg… or reel.mp4).
// Output:
//   public/images/posts/<slug>/NN.webp (1080w) + NN-640.webp (640w)    ← carousel images
//   public/video/optimized/post-<slug>.mp4 (720p H.264, faststart) + poster.webp  ← reel
// Metadata (EXIF, GPS) is stripped. The script prints the `cover` / `images` / `video`
// fields to paste into src/content/instagram-posts.ts (then fill alt texts and `text`).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, v, i, a) => (v.startsWith('--') ? [...acc, [v.slice(2), a[i + 1]]] : acc), [])
);
const { slug, media } = args;
// --poster <image>: use the Reel's own cover (Instagram thumbnail) instead of a frame at 1s.
// --mute 1: drop the audio track (Reels using Instagram's music library: that licence covers Instagram only).
const posterFile = args.poster;
const mute = args.mute === '1';
if (!slug || !media || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: node scripts/add-instagram-post.mjs --slug <a-z0-9-> --media <folder>');
  process.exit(1);
}

const imgDir = path.join('public/images/posts', slug);
const vidDir = 'public/video/optimized'; // only *.mp4 directly in this folder is tracked by git
fs.mkdirSync(imgDir, { recursive: true });

const files = fs.readdirSync(media).filter((f) => !f.startsWith('.')).sort();
const images = [];
let video = null;
const ALT = { fr: 'TODO', ar: 'TODO', en: 'TODO' };

async function webp(input, base) {
  const big = await sharp(input).rotate().resize({ width: 1080, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`${base}.webp`);
  await sharp(input).rotate().resize({ width: 640, withoutEnlargement: true }).webp({ quality: 72 }).toFile(`${base}-640.webp`);
  const pub = '/' + path.relative('public', base).replaceAll('\\', '/');
  return { src: `${pub}.webp`, src640: `${pub}-640.webp`, width: big.width, height: big.height, alt: ALT };
}

let n = 0;
for (const f of files) {
  const full = path.join(media, f);
  const ext = path.extname(f).toLowerCase();
  if (['.jpg', '.jpeg', '.png', '.webp', '.heic'].includes(ext)) {
    n += 1;
    images.push(await webp(full, path.join(imgDir, String(n).padStart(2, '0'))));
  } else if (['.mp4', '.mov', '.m4v'].includes(ext) && !video) {
    fs.mkdirSync(vidDir, { recursive: true });
    const out = path.join(vidDir, `post-${slug}.mp4`);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', full, '-map_metadata', '-1',
      '-vf', "scale='if(gt(iw,ih),-2,720)':'if(gt(iw,ih),720,-2)'",
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p',
      ...(mute ? ['-an'] : ['-c:a', 'aac', '-b:a', '128k']), '-movflags', '+faststart', out]);
    const probe = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0',
      '-show_entries', 'stream=width,height:format=duration', '-of', 'json', out]).toString());
    const frame = path.join(imgDir, 'poster-frame.png');
    if (!posterFile) execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', '1', '-i', out, '-frames:v', '1', frame]);
    const poster = await webp(posterFile || frame, path.join(imgDir, 'poster'));
    if (!posterFile) fs.rmSync(frame);
    video = {
      src: '/' + path.relative('public', out).replaceAll('\\', '/'),
      poster: poster.src,
      width: probe.streams[0].width,
      height: probe.streams[0].height,
      durationSec: Math.round(Number(probe.format.duration)),
    };
    images.unshift({ ...poster, alt: ALT }); // poster doubles as cover
  }
}

const out = { cover: images[0], ...(video ? { video } : { images }) };
console.log(JSON.stringify(out, null, 2));
const mb = (p) => (fs.statSync(p).size / 1e6).toFixed(2);
if (video) console.error(`video ${mb(path.join('public', video.src))} MB`);
