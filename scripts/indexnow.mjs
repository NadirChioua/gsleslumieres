// Tell Bing, Yandex, Seznam, Naver and the other IndexNow engines which URLs changed.
// Run after a production deploy is live:
//   node scripts/indexnow.mjs                 → submits every URL in the live sitemap
//   node scripts/indexnow.mjs /faq/ /ar/faq/  → submits only these paths
// The key below is public by design: engines check it against https://www.gsleslumieres.ma/<key>.txt
const KEY = '061d1c1f58ee88a324895b3c00db7c08';
const HOST = 'www.gsleslumieres.ma';
const ORIGIN = `https://${HOST}`;

const paths = process.argv.slice(2);
let urls;
if (paths.length) {
  urls = paths.map((p) => new URL(p, ORIGIN).href);
} else {
  const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
}
if (!urls.length) throw new Error('No URLs to submit');

const keyCheck = await fetch(`${ORIGIN}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) throw new Error('Key file is not live yet; deploy first');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
});
console.log(`IndexNow: HTTP ${res.status} for ${urls.length} URL(s)`);
if (res.status >= 400) process.exit(1);
