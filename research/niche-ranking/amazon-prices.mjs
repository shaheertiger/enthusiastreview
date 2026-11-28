// Amazon price + fit per candidate niche, through the Creators API (official SDK vendored in
// vendor/creatorsapi-nodejs-sdk, same credentials as scripts/fetch-product-images.mjs). No scraping.
//
//   node research/niche-ranking/amazon-prices.mjs            # every niche not yet saved
//   node research/niche-ranking/amazon-prices.mjs --refresh
//   node research/niche-ranking/amazon-prices.mjs --only espresso
//
// Per niche: 3 main queries x top 10 relevant items (title must match the query's product noun).
// Records median / p25 / p75 buy-box price, % sold by Amazon (buy-box merchant "Amazon"), a Prime
// estimate (share of the 10 items that also come back when the same search is filtered with
// deliveryFlags=["Prime"]; a lower bound, since the API exposes no per-item Prime flag), and the
// browse-node chains the items sit in. Writes research/niche-ranking/amazon/{niche}.json.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { ApiClient, DefaultApi, SearchItemsRequestContent } = require('@amzn/creatorsapi-nodejs-sdk');

const DIR = import.meta.dirname;
const OUT = path.join(DIR, 'amazon');
const args = process.argv.slice(2);
const REFRESH = args.includes('--refresh');
const ONLY = args.includes('--only') ? args[args.indexOf('--only') + 1] : undefined;

for (const k of Object.keys(process.env).filter((k) => k.startsWith('AMAZON_CREATORS_')))
  process.env[k] = process.env[k].trim().replace(/^<(.*)>$/, '$1').trim();
process.env.AMAZON_CREATORS_CREDENTIAL_ID ||= process.env.AMAZON_CREATORS_CLIENT_ID;
process.env.AMAZON_CREATORS_CREDENTIAL_SECRET ||= process.env.AMAZON_CREATORS_CLIENT_SECRET;
const SECRETS = ['AMAZON_CREATORS_CREDENTIAL_ID', 'AMAZON_CREATORS_CREDENTIAL_SECRET'].map((k) => process.env[k]).filter(Boolean);
const redact = (s) => SECRETS.reduce((t, k) => t.split(k).join('<REDACTED>'), String(s));

const apiClient = new ApiClient();
apiClient.credentialId = process.env.AMAZON_CREATORS_CREDENTIAL_ID;
apiClient.credentialSecret = process.env.AMAZON_CREATORS_CREDENTIAL_SECRET;
apiClient.version = process.env.AMAZON_CREATORS_VERSION || '3.1';
const api = new DefaultApi(apiClient);
const MARKETPLACE = process.env.AMAZON_CREATORS_MARKETPLACE || 'www.amazon.com';
const TAG = process.env.AMAZON_CREATORS_PARTNER_TAG;
const RESOURCES = [
  'itemInfo.title',
  'itemInfo.byLineInfo',
  'offersV2.listings.price',
  'offersV2.listings.merchantInfo',
  'offersV2.listings.isBuyBoxWinner',
  'offersV2.listings.availability',
  'browseNodeInfo.browseNodes',
  'browseNodeInfo.browseNodes.ancestor',
  'customerReviews.count',
];

// [query, regex the title must match to count as relevant]
export const QUERIES = {
  'water-filters': [['whole house water filter', /filter|filtration/i], ['reverse osmosis system', /reverse osmosis|\bRO\b/i], ['water filter pitcher', /pitcher|dispenser/i]],
  dehumidifiers: [['dehumidifier for basement', /dehumidifier/i], ['crawl space dehumidifier', /dehumidifier/i], ['dehumidifier with pump', /dehumidifier/i]],
  'power-stations': [['portable power station', /power station|solar generator|generator/i], ['solar generator', /solar generator|power station/i], ['home battery backup', /power station|battery|backup/i]],
  'water-heaters': [['tankless water heater', /water heater/i], ['electric water heater', /water heater/i], ['heat pump water heater', /water heater/i]],
  'mini-splits': [['mini split air conditioner heat pump', /mini split|ductless|heat pump/i], ['diy mini split', /mini split|ductless/i], ['ductless mini split 24000 btu', /mini split|ductless/i]],
  'air-purifiers': [['hepa air purifier', /purifier/i], ['air purifier for allergies', /purifier/i], ['large room air purifier', /purifier/i]],
  'robot-vacuums': [['robot vacuum and mop', /robot|robotic/i], ['self emptying robot vacuum', /robot|robotic/i], ['robot vacuum for pet hair', /robot|robotic/i]],
  mowers: [['robot lawn mower', /robot|robotic/i], ['zero turn mower', /zero.?turn|mower/i], ['riding lawn mower', /riding|tractor|mower/i]],
  'pressure-washers': [['electric pressure washer', /pressure washer/i], ['gas pressure washer', /pressure washer/i], ['pressure washer surface cleaner', /surface cleaner/i]],
  'battery-outdoor': [['cordless leaf blower', /blower/i], ['battery lawn mower', /mower/i], ['cordless snow blower', /snow/i]],
  'smart-security': [['video doorbell', /doorbell/i], ['smart lock', /lock/i], ['outdoor security camera', /camera/i]],
  'home-gym': [['rowing machine', /row/i], ['adjustable dumbbells', /dumbbell/i], ['squat rack', /rack|cage/i]],
  espresso: [['espresso machine', /espresso/i], ['super automatic espresso machine', /espresso|coffee/i], ['espresso grinder', /grinder/i]],
  'standby-generators': [['whole house generator', /generator/i], ['standby generator', /generator/i], ['home standby generator transfer switch', /generator|transfer switch/i]],
};

const DELAY = 1100;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const status = (e) => e?.status ?? e?.response?.status;
async function retry(fn, n = 5) {
  for (let i = 1; ; i++) {
    try {
      const r = await fn();
      await sleep(DELAY);
      return r;
    } catch (e) {
      const throttled = status(e) === 429 || /throttl|toomanyrequests/i.test(JSON.stringify(e?.response?.body ?? e?.body ?? ''));
      if (!throttled || i >= n) throw e;
      await sleep(DELAY * 2 ** i);
    }
  }
}

async function search(keywords, page, prime = false) {
  const req = new SearchItemsRequestContent();
  req.partnerTag = TAG;
  req.keywords = keywords;
  req.itemCount = 10;
  req.itemPage = page;
  req.resources = RESOURCES;
  if (prime) req.deliveryFlags = ['Prime'];
  const res = await retry(() => api.searchItems(MARKETPLACE, req));
  return res?.searchResult?.items ?? [];
}

const chain = (node) => {
  const names = [node.displayName];
  for (let a = node.ancestor; a; a = a.ancestor) names.push(a.displayName);
  return names.reverse();
};
const shape = (it) => {
  const listing = it?.offersV2?.listings?.find((l) => l.isBuyBoxWinner) ?? it?.offersV2?.listings?.[0];
  const nodes = it?.browseNodeInfo?.browseNodes ?? [];
  const primary = nodes.find((n) => n.salesRank) ?? nodes[0];
  return {
    asin: it.asin,
    title: it?.itemInfo?.title?.displayValue ?? '',
    brand: it?.itemInfo?.byLineInfo?.brand?.displayValue ?? '',
    price: listing?.price?.money?.amount ?? null,
    merchant: listing?.merchantInfo?.name ?? null,
    soldByAmazon: /^amazon(\.com)?$/i.test(listing?.merchantInfo?.name ?? ''),
    reviews: it?.customerReviews?.count ?? null,
    browseNode: primary ? { id: primary.id, name: primary.displayName, chain: chain(primary) } : null,
  };
};
export const pct = (xs, p) => {
  const s = [...xs].sort((a, b) => a - b);
  if (!s.length) return null;
  const i = (s.length - 1) * p;
  return +(s[Math.floor(i)] + (s[Math.ceil(i)] - s[Math.floor(i)]) * (i - Math.floor(i))).toFixed(2);
};

async function niche(id) {
  const out = { niche: id, marketplace: MARKETPLACE, fetched: new Date().toISOString(), queries: [] };
  for (const [q, must] of QUERIES[id]) {
    const items = [];
    const rejected = [];
    for (let page = 1; page <= 3 && items.length < 10; page++) {
      for (const it of (await search(q, page)).map(shape)) {
        if (items.length >= 10) break;
        if (items.some((x) => x.asin === it.asin)) continue;
        (must.test(it.title) ? items : rejected).push(it);
      }
    }
    const primeAsins = new Set((await search(q, 1, true)).map((i) => i.asin));
    for (const it of items) it.inPrimeFilteredTop10 = primeAsins.has(it.asin);
    out.queries.push({ query: q, items, rejectedTitles: rejected.map((r) => r.title).slice(0, 10) });
    console.log(`  ${q}: ${items.length} items, ${items.filter((i) => i.price).length} priced`);
  }
  const all = out.queries.flatMap((x) => x.items);
  const prices = all.map((i) => i.price).filter((p) => typeof p === 'number');
  const roots = {};
  for (const i of all) if (i.browseNode) roots[i.browseNode.chain.slice(0, 2).join(' > ')] = (roots[i.browseNode.chain.slice(0, 2).join(' > ')] ?? 0) + 1;
  const leaves = {};
  for (const i of all) if (i.browseNode) leaves[`${i.browseNode.name} (${i.browseNode.id})`] = (leaves[`${i.browseNode.name} (${i.browseNode.id})`] ?? 0) + 1;
  out.summary = {
    items: all.length,
    priced: prices.length,
    medianPrice: pct(prices, 0.5),
    p25: pct(prices, 0.25),
    p75: pct(prices, 0.75),
    soldByAmazonShare: all.length ? +(all.filter((i) => i.soldByAmazon).length / all.length).toFixed(2) : null,
    primeFilterShare: all.length ? +(all.filter((i) => i.inPrimeFilteredTop10).length / all.length).toFixed(2) : null,
    topLevelNodes: Object.fromEntries(Object.entries(roots).sort((a, b) => b[1] - a[1])),
    leafNodes: Object.fromEntries(Object.entries(leaves).sort((a, b) => b[1] - a[1]).slice(0, 8)),
  };
  fs.writeFileSync(path.join(OUT, `${id}.json`), JSON.stringify(out, null, 2) + '\n');
  return out.summary;
}

fs.mkdirSync(OUT, { recursive: true });
for (const id of Object.keys(QUERIES)) {
  if (ONLY && id !== ONLY) continue;
  if (!REFRESH && !ONLY && fs.existsSync(path.join(OUT, `${id}.json`))) continue;
  console.log(id);
  try {
    const s = await niche(id);
    console.log(`  median $${s.medianPrice} (p25 ${s.p25}, p75 ${s.p75}), sold by Amazon ${s.soldByAmazonShare}, Prime-filter ${s.primeFilterShare}`);
  } catch (e) {
    console.error(redact(`  ${id} failed: ${status(e) ?? ''} ${JSON.stringify(e?.response?.body ?? e?.body ?? e?.message ?? e)}`));
  }
}
