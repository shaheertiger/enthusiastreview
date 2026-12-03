// Submits every URL in the sitemap to IndexNow (Bing, Yandex, Seznam, Naver…) so new and
// updated pages are crawled within hours. Bing powers nearly all of this site's search
// traffic (DuckDuckGo, Yahoo, Ecosia and Copilot draw on its index), and IndexNow is how
// Bing asks sites to tell it about changes.
//
//   npm run indexnow                 submit the URLs in the LIVE sitemap (run after a deploy)
//   node scripts/indexnow-submit.mjs --postbuild
//                                    the last step of `npm run build`: on a Vercel production
//                                    build, submit the URLs in the freshly built dist/sitemap.xml;
//                                    anywhere else (previews, local builds) do nothing. Never
//                                    fails the build.
//   INDEXNOW_KEY=<key> SITE_URL=https://www.enthusiastreview.com npm run indexnow
//   node scripts/indexnow-submit.mjs --urls-file docs/indexnow-removed-2026-12-03.txt
//                                    submit only the paths/URLs listed in a file (one per line),
//                                    e.g. a one-off list of removed URLs
//   --dry-run                        list what would be submitted, submit nothing
//
// Removed URLs (Dec 3, 2026: Bing Webmaster asked to "Notify IndexNow of dead links"): Bing keeps
// recrawling URLs that now 301/308/404/410 until it is told, and they are never in the sitemap.
// So the --postbuild run also submits, on top of the new sitemap, (a) every URL in the LIVE
// sitemap (still the previous deployment while this build runs) that the new dist/sitemap.xml
// dropped, and (b) every vercel.json redirect source that still answers 200 on the live site,
// i.e. a redirect this deploy adds. The middleware's 410 pages are covered by (a).
//
// IndexNow verifies ownership by fetching https://<host>/<key>.txt, which lives in /public.
import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = (process.env.SITE_URL || 'https://www.enthusiastreview.com').replace(/\/$/, '');
const KEY = process.env.INDEXNOW_KEY || '7536e59e5b7e4ddbaea97af125d04122';
const host = new URL(SITE_URL).host;
const postbuild = process.argv.includes('--postbuild');
const dry = process.argv.includes('--dry-run');
const fileIdx = process.argv.indexOf('--urls-file');
const abs = (p) => (p.startsWith('http') ? p : SITE_URL + p);

if (postbuild && process.env.VERCEL_ENV !== 'production') {
  console.log(`IndexNow: skipped (not a Vercel production build; VERCEL_ENV=${process.env.VERCEL_ENV ?? 'unset'})`);
  process.exit(0);
}

const fail = (msg) => {
  console.error(msg);
  // A failed ping must never block a deploy; Bing still recrawls from the sitemap.
  process.exit(postbuild ? 0 : 1);
};

let urlList;
if (fileIdx > -1) {
  urlList = [...new Set(fs.readFileSync(process.argv[fileIdx + 1], 'utf8').split('\n').map((l) => l.trim()).filter((l) => l.startsWith('/') || l.startsWith(SITE_URL)).map(abs))];
  console.log(`IndexNow: ${urlList.length} URLs from ${process.argv[fileIdx + 1]}`);
} else {
  let xml;
  try {
    xml = postbuild
      ? fs.readFileSync(path.resolve(import.meta.dirname, '..', 'dist', 'sitemap.xml'), 'utf8')
      : await (await fetch(`${SITE_URL}/sitemap.xml`)).text();
  } catch (e) {
    fail(`IndexNow: could not read the sitemap (${e.message})`);
  }
  const locs = (x) => [...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => !/\.(png|jpe?g|webp|avif|gif)$/i.test(u));
  urlList = locs(xml);
  if (!urlList.length) fail('IndexNow: no URLs found in sitemap.xml — is the site built/deployed?');
  if (postbuild) {
    // URLs this deploy removes: in the live (previous) sitemap but not the new one, plus new redirect sources.
    const removed = new Set();
    try {
      const fresh = new Set(urlList);
      for (const u of locs(await (await fetch(`${SITE_URL}/sitemap.xml`)).text())) if (!fresh.has(u)) removed.add(u);
      const vercel = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, '..', 'vercel.json'), 'utf8'));
      const sources = (vercel.redirects ?? []).filter((r) => !r.has && /^\/[^:*()]*$/.test(r.source)).map((r) => abs(r.source));
      await Promise.all(sources.map(async (u) => {
        const r = await fetch(u, { method: 'HEAD', redirect: 'manual' }).catch(() => null);
        if (r?.status === 200 && !fresh.has(u)) removed.add(u);
      }));
    } catch (e) {
      console.log(`IndexNow: could not work out removed URLs (${e.message}); submitting the sitemap only`);
    }
    if (removed.size) console.log(`IndexNow: + ${removed.size} URL(s) removed by this deploy`);
    urlList = [...urlList, ...removed];
  }
}
if (dry) {
  urlList.forEach((u) => console.log('  ' + u));
  process.exit(0);
}

try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${SITE_URL}/${KEY}.txt`, urlList }),
  });
  console.log(`IndexNow: ${res.status} ${res.statusText} — submitted ${urlList.length} URLs`);
  if (!res.ok) fail(await res.text().catch(() => ''));
} catch (e) {
  fail(`IndexNow: request failed (${e.message})`);
}
