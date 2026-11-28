// Imports Keyword Research CSV exports from the Bing Webmaster Tools website (used because the API's keyword
// methods returned ThrottleUser on 28 Nov 2026) and writes bing-summary.json for score.mjs.
//
//   node research/niche-ranking/import-bing-ui.mjs --granularity week    # each Trends point = 1 week
//   node research/niche-ranking/import-bing-ui.mjs --granularity month   # each Trends point = 1 month
//
// Input: research/niche-ranking/bing-ui/{niche}/*.csv with columns "Keyword","Trends","Impressions",
// where Impressions = sum(Trends). The exports don't record which seed they came from, so all rows for
// a niche are merged and de-duplicated by keyword.
//
// Bing's related list is noisy ("how to", "water pitcher", "costco water"), so a row counts only if it
// names the niche's product (NOUNS) or one of its brands, AND passes the buyer/info-intent filter
// (keep() in bing-keywords.mjs) or is a plain product/brand term. Navigational/retailer/login/support/
// jobs rows are always dropped.
import fs from 'node:fs';
import path from 'node:path';
import { NICHES } from './bing-keywords.mjs';

const DIR = import.meta.dirname;
const IN = path.join(DIR, 'bing-ui');
const args = process.argv.slice(2);
const G = args.includes('--granularity') ? args[args.indexOf('--granularity') + 1] : null;
if (!['week', 'month'].includes(G)) {
  console.error('Pass --granularity week|month (what one Trends point covers in the export).');
  process.exit(1);
}
const PER_MONTH = G === 'week' ? 30.44 / 7 : 1; // points per month

export const NOUNS = {
  'water-filters': /filter|filtration|purif|reverse osmosis|\bro\b|softener|water treatment|water conditioner|brita (water )?(pitcher|jug)/,
  dehumidifiers: /dehumidif/,
  'power-stations': /power station|solar generator|power bank|battery backup|battery generator|home battery/,
  'water-heaters': /water heater/,
  'mini-splits': /mini split|minisplit|ductless|heat pump/,
  'air-purifiers': /air purif|hepa|air cleaner/,
  'robot-vacuums': /robot|robotic|self emptying|vacuum/,
  mowers: /mower|tractor/,
  'pressure-washers': /pressure washer|power washer|surface cleaner/,
  'battery-outdoor': /blower|mower|trimmer|weed eater|snow|chainsaw/,
  'smart-security': /doorbell|smart lock|security|camera|keypad lock/,
  'home-gym': /home gym|rowing|rower|exercise bike|spin bike|dumbbell|squat|power rack|smith machine|weight bench|cable machine/,
  espresso: /espresso|coffee|grinder|latte|cappuccino/,
  'standby-generators': /generator|transfer switch/,
};
const DROP = /\b(login|log in|sign in|account|customer service|phone number|contact|near me|jobs?|careers?|hiring|salary|manual|pdf|recall|lawsuit|stock|reddit|youtube|amazon|walmart|costco|home depot|lowes|lowe's|target|best buy|ebay|craigslist|facebook|app|reset|error code|blinking|not working|troubleshoot|warranty|registration|coupon|promo code|parts?|replacement filters?|softener salt|salt for|salt pellets|salt near|resin|cleaner(?! for)|membrane|service)\b/;
// A bare brand ("culligan", "brita", "ecowater") is navigational: it counts only with a product noun or a best/review/vs/cost word.
const BRVC = /\b(best|top|review|reviews|rated|vs|versus|compare|comparison|cost|costs|price|prices|pricing|how much)\b/;

const parse = (text) =>
  text
    .replace(/^﻿/, '')
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => [...line.matchAll(/"((?:[^"]|"")*)"/g)].map((m) => m[1].replace(/""/g, '"')))
    .filter((c) => c.length >= 3)
    .map(([q, trends, impr]) => ({ q: q.toLowerCase().trim(), trends: JSON.parse(trends), impressions: Number(impr) }));

const out = [];
for (const id of Object.keys(NICHES)) {
  const dir = path.join(IN, id);
  if (!fs.existsSync(dir)) continue;
  const niche = NICHES[id];
  const rows = new Map();
  let files = 0;
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.csv'))) {
    files++;
    for (const r of parse(fs.readFileSync(path.join(dir, f), 'utf8')))
      if (!rows.has(r.q) || rows.get(r.q).impressions < r.impressions) rows.set(r.q, r);
  }
  const all = [...rows.values()];
  const brand = (q) => niche.brands.some((b) => q.includes(b.toLowerCase()));
  const kept = all.filter((r) => !DROP.test(r.q) && (NOUNS[id].test(r.q) || (brand(r.q) && BRVC.test(r.q))) && !niche.exclude?.some((re) => re.test(r.q)));
  const dropped = all.filter((r) => !kept.includes(r)).sort((a, b) => b.impressions - a.impressions);
  // Per month = mean per point (over the points Bing returned) x points per month.
  const perMonth = (r) => Math.round((r.impressions / Math.max(r.trends.length, 1)) * PER_MONTH);
  const top = kept.map((r) => ({ q: r.q, perMonth: perMonth(r), brandOnly: !NOUNS[id].test(r.q) })).sort((a, b) => b.perMonth - a.perMonth);
  const total = top.reduce((s, r) => s + r.perMonth, 0);
  const brvc = top.filter((r) => BRVC.test(r.q)).reduce((s, r) => s + r.perMonth, 0);
  const brandOnly = top.filter((r) => r.brandOnly).reduce((s, r) => s + r.perMonth, 0);
  // Seasonality needs 12 monthly points; weekly exports over ~90 days can't show it.
  let seasonality = null;
  if (G === 'month') {
    const sums = [];
    for (const r of kept) if (r.trends.length === 13) r.trends.forEach((v, i) => (sums[i] = (sums[i] ?? 0) + v));
    const last12 = sums.slice(-12).filter((v) => v > 0);
    if (last12.length === 12) seasonality = +(Math.max(...last12) / Math.min(...last12)).toFixed(2);
  }
  out.push({
    niche: id,
    label: niche.label,
    source: `Bing Webmaster Tools website export, ${files} CSV files, granularity=${G}`,
    impressionsPerMonth: total,
    keywords: top.length,
    keywordsAtLeast50: top.filter((r) => r.perMonth >= 50).length,
    bestReviewVsCostShare: total ? +(brvc / total).toFixed(3) : 0,
    brandOnlyShare: total ? +(brandOnly / total).toFixed(3) : 0,
    seasonality,
    top: top.slice(0, 60),
    droppedTop: dropped.slice(0, 25).map((r) => `${r.q} (${r.impressions})`),
  });
}
fs.writeFileSync(path.join(DIR, 'bing-summary.json'), JSON.stringify(out, null, 2) + '\n');
console.table(out.map(({ top, droppedTop, source, ...s }) => s));
