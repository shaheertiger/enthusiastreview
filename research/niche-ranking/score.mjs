// Combines bing-summary.json + amazon/*.json + thehonestreviewers-overlap.json into scores.json
// and prints the ranked table (markdown) used in REPORT.md.
//   node research/niche-ranking/score.mjs
import fs from 'node:fs';
import path from 'node:path';

const DIR = import.meta.dirname;
const read = (p) => JSON.parse(fs.readFileSync(path.join(DIR, p), 'utf8'));

// Account-wide Associates report, earnings per Amazon click by category (owner, 28 Nov 2026).
export const EPC = {
  Home: 0.25,
  Automotive: 0.21,
  'Cell Phones & Accessories': 0.21,
  Office: 0.22,
  'Kitchen & Dining': 0.19,
  Beauty: 0.16,
  'Business & Industrial': 0.15,
  'Home Improvement': 0.09,
  'Health & Household': 0.09,
  'Power & Hand Tools': 0.09,
  'Patio, Lawn & Garden': 0.08,
  'Electronic Components & Home Audio': 0.08,
  'Sports & Fitness': 0.05,
  'Outdoor Recreation': 0.04,
  'Major Appliances': 0.0, // 97 clicks, 0 orders
};
const FALLBACK_EPC = 0.1;
const CTR = 0.09; // owner's blended figure: top-3 CTRs #1 27.8% / #2 9.4% / #3 4.4%, reaching the top 3 on a third of keywords
const AMAZON_CLICK_RATE = 0.35; // owner's assumption; no outbound-click tracking exists in this repo to replace it

// Browse-node chain -> Associates report category. An inference: the report groups by Amazon product
// group, which usually but not always follows the browse root.
export function category(chain) {
  const c = chain.join(' > ');
  if (/Kitchen & Dining|Coffee, Tea & Espresso|Small Appliances/.test(c)) return 'Kitchen & Dining';
  if (/^Appliances/.test(c)) return 'Major Appliances';
  if (/^Home & Kitchen/.test(c)) return 'Home';
  if (/^Tools & Home Improvement/.test(c)) return /Power & Hand Tools|Power Tools|Hand Tools/.test(c) ? 'Power & Hand Tools' : 'Home Improvement';
  if (/^Patio, Lawn & Garden/.test(c)) return 'Patio, Lawn & Garden';
  if (/^Sports & Outdoors/.test(c)) return /Exercise & Fitness/.test(c) ? 'Sports & Fitness' : 'Outdoor Recreation';
  if (/^Cell Phones/.test(c)) return 'Cell Phones & Accessories';
  if (/^Industrial & Scientific/.test(c)) return 'Business & Industrial';
  if (/^Automotive/.test(c)) return 'Automotive';
  if (/^Health & Household/.test(c)) return 'Health & Household';
  if (/^Office/.test(c)) return 'Office';
  if (/^Beauty/.test(c)) return 'Beauty';
  if (/^Electronics/.test(c)) return /Home Audio|Components/.test(c) ? 'Electronic Components & Home Audio' : `Electronics (${chain[2] ?? chain[1] ?? ''})`;
  return chain[0] ?? 'Unknown';
}

const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : null;
};

const bing = fs.existsSync(path.join(DIR, 'bing-summary.json')) ? read('bing-summary.json') : [];
const overlap = read('thehonestreviewers-overlap.json').byNiche;
const niches = Object.keys(overlap);

// Per-item categories, and the category median price across every item in this sample.
const items = {};
for (const id of niches) {
  const f = path.join(DIR, 'amazon', `${id}.json`);
  items[id] = fs.existsSync(f) ? read(`amazon/${id}.json`).queries.flatMap((q) => q.items) : [];
  for (const it of items[id]) it.category = it.browseNode ? category(it.browseNode.chain) : 'Unknown';
}
const catPrices = {};
for (const id of niches) for (const it of items[id]) if (it.price) (catPrices[it.category] ??= []).push(it.price);
const catMedian = Object.fromEntries(Object.entries(catPrices).map(([c, p]) => [c, median(p)]));

const rows = niches.map((id) => {
  const b = bing.find((x) => x.niche === id);
  const its = items[id];
  const amz = fs.existsSync(path.join(DIR, 'amazon', `${id}.json`)) ? read(`amazon/${id}.json`).summary : null;
  const counts = {};
  for (const it of its) counts[it.category] = (counts[it.category] ?? 0) + 1;
  const [cat] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0] ?? ['Unknown'];
  const epcKnown = cat in EPC;
  const epc = epcKnown ? EPC[cat] : FALLBACK_EPC;
  const blendedEpc = its.length ? its.reduce((s, it) => s + (EPC[it.category] ?? FALLBACK_EPC), 0) / its.length : epc;
  const impr = b?.impressionsPerMonth ?? null;
  const addressable = impr == null ? null : impr * CTR;
  const amazonClicks = addressable == null ? null : addressable * AMAZON_CLICK_RATE;
  const expected = amazonClicks == null ? null : amazonClicks * epc;
  const priceRatio = amz?.medianPrice && catMedian[cat] ? amz.medianPrice / catMedian[cat] : null;
  return {
    niche: id,
    label: b?.label ?? id,
    impressionsPerMonth: impr,
    keywordsAtLeast50: b?.keywordsAtLeast50 ?? null,
    bestReviewVsCostShare: b?.bestReviewVsCostShare ?? null,
    medianPrice: amz?.medianPrice ?? null,
    p25: amz?.p25 ?? null,
    p75: amz?.p75 ?? null,
    soldByAmazonShare: amz?.soldByAmazonShare ?? null,
    primeFilterShare: amz?.primeFilterShare ?? null,
    category: cat,
    categoryMix: counts,
    epc,
    epcFlag: epcKnown ? null : `no report data for "${cat}", used $${FALLBACK_EPC}`,
    blendedEpc: +blendedEpc.toFixed(3),
    addressableClicks: addressable == null ? null : Math.round(addressable),
    amazonClicks: amazonClicks == null ? null : Math.round(amazonClicks),
    expectedPerMonth: expected == null ? null : +expected.toFixed(2),
    categoryMedianPrice: catMedian[cat] ?? null,
    priceAdjustedPerMonth: expected == null || priceRatio == null ? null : +(expected * priceRatio).toFixed(2),
    seasonality: b?.seasonality ?? null,
    peakMonth: b?.peakMonth ?? null,
    overlapPages: overlap[id].length,
  };
});

// Verdict rules (written before seeing the numbers):
//  - standby generators: comparison row only (parent site).
//  - overlap >= 15 thehonestreviewers pages: "competes with THR".
//  - depth < 15 keywords >= 50/mo: "too thin".
//  - EPC $0.00: "no earnings data".
//  - otherwise ranked by expected $/mo; top 3 = "PICK".
for (const r of rows) {
  r.verdict =
    r.niche === 'standby-generators' ? 'comparison only (parent site)'
    : r.overlapPages >= 15 ? 'skip: competes with thehonestreviewers'
    : r.keywordsAtLeast50 != null && r.keywordsAtLeast50 < 15 ? 'skip: too thin for 15-40 pages'
    : r.epc === 0 ? 'skip: $0 earnings category'
    : 'candidate';
}
rows.sort((a, b) => (b.expectedPerMonth ?? -1) - (a.expectedPerMonth ?? -1));
let picks = 0;
for (const r of rows) if (r.verdict === 'candidate' && r.expectedPerMonth != null && picks < 3) (r.verdict = `PICK #${++picks}`);

fs.writeFileSync(path.join(DIR, 'scores.json'), JSON.stringify({ assumptions: { CTR, AMAZON_CLICK_RATE, FALLBACK_EPC, EPC }, categoryMedianPrice: catMedian, rows }, null, 2) + '\n');

const $ = (n, d = 0) => (n == null ? '–' : `$${n.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: d })}`);
const n = (x) => (x == null ? '–' : x.toLocaleString('en-US'));
console.log('| # | Niche | Bing impr/mo | KW ≥50 | Median price (p25–p75) | Amazon category | EPC | Expected $/mo | Price-adj. $/mo | Depth | Seasonality | THR overlap | Verdict |');
console.log('|---|---|---:|---:|---|---|---:|---:|---:|---:|---:|---:|---|');
rows.forEach((r, i) =>
  console.log(
    `| ${i + 1} | ${r.label} | ${n(r.impressionsPerMonth)} | ${n(r.keywordsAtLeast50)} | ${$(r.medianPrice)} (${$(r.p25)}–${$(r.p75)}) | ${r.category}${r.epcFlag ? ' ⚑' : ''} | ${$(r.epc, 2)} | ${$(r.expectedPerMonth)} | ${$(r.priceAdjustedPerMonth)} | ${n(r.keywordsAtLeast50)} | ${r.seasonality == null ? '–' : `${r.seasonality}×`} | ${r.overlapPages} | ${r.verdict} |`,
  ),
);
