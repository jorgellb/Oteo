/**
 * Notifies Bing (and the other IndexNow engines: Yandex, Seznam, Naver…) of
 * every URL in the published sitemap, so new and updated pages are crawled in
 * hours instead of weeks. ChatGPT and Copilot search on Bing's index.
 *
 * Run after each deploy:  npm run indexnow
 * The key is public by design; its file is public/e8b10036a130c9e8c38dead491e5b4ca.txt.
 */
const HOST = 'www.oteodental.com';
const KEY = 'e8b10036a130c9e8c38dead491e5b4ca';

const sitemapIndex = await (await fetch(`https://${HOST}/sitemap-index.xml`)).text();
const sitemaps = [...sitemapIndex.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const urls = [];
for (const s of sitemaps) urls.push(...[...(await (await fetch(s)).text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]));
if (!urls.length) throw new Error('No URLs found in the sitemap');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} URLs → HTTP ${res.status}`);
if (!res.ok && res.status !== 202) process.exit(1);
