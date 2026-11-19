// Submits every URL in the live sitemap to IndexNow. The key file is served from public/.
const SITE_URL = (process.env.SITE_URL ?? 'https://verdicthound.com').replace(/\/$/, '');
const KEY = 'c9caf9ea76854259a7b910b46cc3f6f3';

const sitemap = await fetch(`${SITE_URL}/sitemap.xml`).then((res) => {
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  return res.text();
});
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].replace(/^http:\/\//, 'https://'));
if (urls.length === 0) throw new Error('sitemap.xml contains no URLs');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(SITE_URL).host,
    key: KEY,
    keyLocation: `${SITE_URL}/${KEY}.txt`,
    urlList: urls,
  }),
});
console.log(`IndexNow: submitted ${urls.length} URLs, status ${res.status}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
