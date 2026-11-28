// Bing keyword volume per candidate niche (read-only research, changes no site page).
//
//   node research/niche-ranking/bing-keywords.mjs              # fetch every niche not yet saved, then summarise
//   node research/niche-ranking/bing-keywords.mjs --refresh    # fetch every niche again
//   node research/niche-ranking/bing-keywords.mjs --only water-filters
//   node research/niche-ranking/bing-keywords.mjs --summary    # no API calls, recompute summary.json only
//
// Methods (Bing Webmaster API, IWebmasterApi, checked against learn.microsoft.com 2026-11-28):
//   GetKeyword(q, country, language, startDate, endDate)          -> Keyword {Query, Impressions, BroadImpressions}
//   GetRelatedKeywords(q, country, language, startDate, endDate)  -> Keyword[]
//   GetKeywordStats(q, country, language)                         -> KeywordStats[] {Query, Date, Impressions, BroadImpressions}
// Called as GET https://ssl.bing.com/webmaster/api.svc/json/{Method}?apikey=KEY&q=..., country=us, language=en-US,
// dates = today-90d .. today.
//
// Key: BING_WEBMASTER_API_KEY || apikey, with BINGAPIKEY2 (owner's second account) as a fallback when the
// first is throttled. The key is never printed: every error string goes through redact().
// Throttle: 1 request/second; HTTP 429 or Bing's "ThrottleUser" error -> exponential backoff, then fail over to
// the next key; if every key is refused the script stops and says so.
import fs from 'node:fs';
import path from 'node:path';

const DIR = import.meta.dirname;
const OUT = path.join(DIR, 'bing');
const args = process.argv.slice(2);
const REFRESH = args.includes('--refresh');
const SUMMARY_ONLY = args.includes('--summary');
const ONLY = args.includes('--only') ? args[args.indexOf('--only') + 1] : undefined;

const KEYS = [process.env.BING_WEBMASTER_API_KEY || process.env.apikey, process.env.BINGAPIKEY2]
  .map((k) => (k || '').trim())
  .filter(Boolean);
const redact = (s) => KEYS.reduce((t, k) => t.split(k).join('<REDACTED>'), String(s));

const DAYS = 90;
const iso = (d) => d.toISOString().slice(0, 10);
const END = iso(new Date());
const START = iso(new Date(Date.now() - DAYS * 864e5));
const MONTHS = DAYS / 30.44;

export const NICHES = {
  'water-filters': {
    label: 'Water filters & softeners',
    brands: ['aquasana', 'pelican', 'springwell', 'apec', 'ispring', 'waterdrop', 'brita', 'pur', 'zerowater', 'culligan', 'aquatru', 'berkey', 'clearly filtered', 'larq', 'express water', 'home master', 'kinetico', 'rainsoft', 'fleck', 'morton', 'whirlpool', 'aquaox', 'pentair', 'frizzlife', 'aquaboon'],
    seeds: ['best water filtration system for home', 'whole house water filter', 'reverse osmosis system', 'under sink water filter', 'water filter pitcher', 'shower filter', 'well water filter', 'water softener', 'water softener cost', 'whole house water filter cost', 'best reverse osmosis system', 'best water softener', 'best water filter pitcher', 'best shower filter', 'countertop water filter'],
  },
  dehumidifiers: {
    label: 'Dehumidifiers',
    brands: ['frigidaire', 'midea', 'honeywell', 'hisense', 'ge', 'aprilaire', 'santa fe', 'alorair', 'hOmeLabs', 'homelabs', 'vremi', 'toshiba', 'pro breeze', 'eva-dry', 'tosot', 'keystone', 'black+decker', 'black and decker', 'waykar', 'inofia'],
    seeds: ['best dehumidifier', 'dehumidifier for basement', 'crawl space dehumidifier', 'whole house dehumidifier', 'quiet dehumidifier', 'dehumidifier with pump', 'dehumidifier cost to run', 'best dehumidifier for basement', 'best crawl space dehumidifier', 'small dehumidifier', 'dehumidifier for bedroom', 'midea dehumidifier'],
  },
  'power-stations': {
    label: 'Portable power stations & power banks',
    brands: ['jackery', 'ecoflow', 'bluetti', 'anker', 'goal zero', 'anker solix', 'delta', 'pecron', 'oupes', 'allpowers', 'dji', 'growatt', 'vtoman', 'zendure', 'renogy'],
    seeds: ['best portable power station', 'solar generator', 'jackery', 'ecoflow', 'best solar power bank', 'power station for camping', 'home battery backup', 'power station for power outage', 'portable power station', 'best solar generator', 'bluetti', 'ecoflow delta', 'jackery explorer', 'battery generator for home'],
  },
  'water-heaters': {
    label: 'Water heaters',
    brands: ['rheem', 'ao smith', 'a.o. smith', 'bradford white', 'rinnai', 'navien', 'noritz', 'takagi', 'ecosmart', 'stiebel eltron', 'bosch', 'state', 'american standard', 'richmond', 'kenmore', 'eccotemp', 'camplux', 'rheem performance'],
    seeds: ['best gas water heater', 'tankless water heater', 'heat pump water heater', 'water heater cost', 'rheem vs ao smith', 'water heater replacement cost', 'best tankless water heater', 'electric tankless water heater', 'best electric water heater', 'tankless water heater cost', 'best water heater', 'hybrid water heater'],
  },
  'mini-splits': {
    label: 'Mini-split / heat pumps',
    brands: ['mrcool', 'mitsubishi', 'fujitsu', 'daikin', 'senville', 'pioneer', 'gree', 'lg', 'cooper and hunter', 'cooper & hunter', 'della', 'klimaire', 'carrier', 'midea', 'bosch', 'trane', 'goodman'],
    seeds: ['best mini split', 'diy mini split', 'mini split cost', 'mrcool review', 'heat pump vs furnace', 'mini split', 'mrcool diy', 'ductless mini split', 'best ductless mini split', 'mini split installation cost', 'heat pump cost', 'best heat pump', 'mini split heat pump'],
  },
  'air-purifiers': {
    label: 'Air purifiers',
    brands: ['coway', 'levoit', 'blueair', 'winix', 'dyson', 'molekule', 'honeywell', 'rabbit air', 'alen', 'austin air', 'iqair', 'medify', 'mila', 'shark', 'germguardian', 'hathaspace', 'blueair blue pure', 'airdog'],
    seeds: ['best air purifier', 'air purifier for mold', 'air purifier for allergies', 'hepa air purifier', 'coway vs levoit', 'best air purifier for allergies', 'air purifier for smoke', 'air purifier for pets', 'best hepa air purifier', 'levoit air purifier', 'coway air purifier', 'air purifier for bedroom'],
  },
  'robot-vacuums': {
    label: 'Robot vacuums & mops',
    brands: ['roborock', 'roomba', 'irobot', 'shark', 'eufy', 'ecovacs', 'deebot', 'dreame', 'narwal', 'yeedi', 'neato', 'samsung jet bot', 'mova', 'lefant', 'tp-link tapo', 'wyze', 'switchbot', 'braava'],
    seeds: ['best robot vacuum', 'robot vacuum and mop', 'roborock vs roomba', 'robot vacuum for pet hair', 'best robot vacuum and mop', 'roborock', 'roomba', 'best robot vacuum for pet hair', 'self emptying robot vacuum', 'robot mop', 'best budget robot vacuum'],
  },
  mowers: {
    label: 'Zero-turn / robot / riding mowers',
    brands: ['husqvarna', 'john deere', 'cub cadet', 'toro', 'ariens', 'ego', 'greenworks', 'segway navimow', 'navimow', 'worx landroid', 'mammotion', 'luba', 'kubota', 'bad boy', 'scag', 'craftsman', 'troy-bilt', 'troy bilt', 'ryobi', 'exmark', 'mahindra', 'yanmar'],
    seeds: ['best zero turn mower', 'best robot lawn mower', 'best riding lawn mower', 'zero turn mower cost', 'compact tractor', 'zero turn mower', 'robot lawn mower', 'riding lawn mower', 'best compact tractor', 'best electric riding mower', 'best lawn tractor', 'best zero turn mower for the money'],
  },
  'pressure-washers': {
    label: 'Pressure washers',
    brands: ['ryobi', 'greenworks', 'sun joe', 'karcher', 'kärcher', 'generac', 'simpson', 'westinghouse', 'craftsman', 'dewalt', 'ego', 'champion', 'stanley', 'worx', 'powerplay', 'briggs', 'honda', 'flexzilla'],
    seeds: ['best pressure washer', 'electric pressure washer', 'gas pressure washer', 'surface cleaner', 'best electric pressure washer', 'best gas pressure washer', 'pressure washer surface cleaner', 'best pressure washer for home use', 'pressure washer', 'cordless pressure washer', 'best surface cleaner'],
  },
  'battery-outdoor': {
    label: 'Battery outdoor power (blowers, mowers, snow blowers)',
    brands: ['ego', 'greenworks', 'ryobi', 'dewalt', 'milwaukee', 'makita', 'toro', 'stihl', 'husqvarna', 'kobalt', 'worx', 'craftsman', 'ariens', 'snow joe', 'litheli', 'echo'],
    seeds: ['best cordless leaf blower', 'best battery lawn mower', 'ego vs greenworks', 'best snow blower', 'best leaf blower', 'battery leaf blower', 'electric lawn mower', 'best electric lawn mower', 'battery snow blower', 'best electric snow blower', 'cordless lawn mower', 'best string trimmer'],
  },
  'smart-security': {
    label: 'Smart home security',
    brands: ['ring', 'eufy', 'arlo', 'nest', 'google nest', 'wyze', 'blink', 'simplisafe', 'reolink', 'lorex', 'august', 'yale', 'schlage', 'kwikset', 'ultraloq', 'lockly', 'level', 'tapo', 'aqara', 'swann', 'abode', 'adt'],
    seeds: ['best video doorbell', 'best smart lock', 'best home security camera', 'ring vs eufy', 'video doorbell', 'smart lock', 'best outdoor security camera', 'best wireless security camera', 'best doorbell camera', 'best home security system', 'security camera without subscription', 'ring vs nest'],
  },
  'home-gym': {
    label: 'Home gym (no treadmills)',
    brands: ['rogue', 'rep fitness', 'titan', 'bowflex', 'nordictrack', 'peloton', 'concept2', 'hydrow', 'ergatta', 'echelon', 'schwinn', 'sunny health', 'yosuda', 'powerblock', 'nuobell', 'tonal', 'speediance', 'force usa', 'mikolo', 'major fitness', 'marcy', 'ironmaster', 'cap barbell', 'bells of steel'],
    seeds: ['best home gym', 'best rowing machine', 'best exercise bike', 'adjustable dumbbells', 'best squat rack', 'best adjustable dumbbells', 'rowing machine', 'exercise bike', 'squat rack', 'power rack', 'home gym equipment', 'best smith machine', 'best weight bench', 'best home gym machine'],
    exclude: [/treadmill/],
  },
  espresso: {
    label: 'Espresso / coffee machines',
    brands: ['breville', 'delonghi', "de'longhi", 'gaggia', 'rancilio', 'jura', 'philips', 'saeco', 'nespresso', 'keurig', 'ninja', 'la marzocco', 'lelit', 'profitec', 'rocket', 'diletta', 'casabrews', 'smeg', 'miele', 'terra kaffe', 'flair', 'cafe', 'mr coffee', 'bambino', 'barista express', 'lucca', 'eureka', 'baratza', 'fellow', 'df64'],
    seeds: ['best espresso machine', 'best bean to cup coffee machine', 'breville vs delonghi', 'espresso machine', 'best espresso machine for home', 'best super automatic espresso machine', 'best coffee maker', 'best coffee grinder', 'best espresso grinder', 'breville barista express', 'best espresso machine under 500', 'automatic espresso machine'],
  },
  'standby-generators': {
    label: 'Standby generators (parent-site comparison)',
    brands: ['generac', 'kohler', 'briggs', 'briggs & stratton', 'champion', 'cummins', 'westinghouse', 'honda', 'duromax', 'predator', 'rehlko', 'firman'],
    seeds: ['best whole house generator', 'generac cost', 'best standby generator', 'whole house generator', 'whole house generator cost', 'standby generator', 'generac generator', 'best home generator', 'generac vs kohler', 'home generator cost'],
  },
};

// Intent filter. Keep buyer or info intent; drop navigational, login, support, jobs, local-service-only.
const INTENT = /\b(best|top|review|reviews|rated|vs|versus|compare|comparison|cost|costs|price|prices|pricing|cheap|cheapest|budget|how to|how much|how long|how does|what is|what size|which|worth|for|under|\d{2,4} ?(sq ?ft|gallon|gpd|btu|watt|wh|psi|pint))\b/;
const DROP = /\b(login|log in|sign in|account|customer service|phone number|contact|near me|jobs?|careers?|hiring|salary|repair near|manual|pdf|recall|lawsuit|stock|shares|reddit|youtube|amazon|walmart|costco|home depot|lowes|lowe's|target|best buy|ebay|craigslist|facebook|app|wifi password|reset|error code|blinking|not working|troubleshoot|warranty|registration|coupon|promo code|discount code)\b/;
// "best/review/vs/cost" bucket for the share metric.
const BRVC = /\b(best|top|review|reviews|rated|vs|versus|compare|comparison|cost|costs|price|prices|pricing|how much)\b/;

export function keep(q, niche) {
  const s = q.toLowerCase();
  if (DROP.test(s)) return false;
  if (niche.exclude?.some((re) => re.test(s))) return false;
  if (INTENT.test(s)) return true;
  return niche.brands.some((b) => s.includes(b.toLowerCase()));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let keyIdx = 0;
let last = 0;
class Refused extends Error {}

async function call(method, q, withDates = true) {
  const qs = new URLSearchParams({ q, country: 'us', language: 'en-US' });
  if (withDates) {
    qs.set('startDate', START);
    qs.set('endDate', END);
  }
  for (let attempt = 1; ; attempt++) {
    const wait = last + 1000 - Date.now();
    if (wait > 0) await sleep(wait);
    last = Date.now();
    let status, text;
    try {
      const res = await fetch(`https://ssl.bing.com/webmaster/api.svc/json/${method}?apikey=${KEYS[keyIdx]}&${qs}`);
      status = res.status;
      text = await res.text();
    } catch (e) {
      status = 0;
      text = e.message;
    }
    if (status === 200) return JSON.parse(text).d;
    const throttled = status === 429 || /Throttle/i.test(text);
    if (throttled && attempt < 4) {
      await sleep(2000 * 2 ** attempt);
      continue;
    }
    if (throttled && keyIdx < KEYS.length - 1) {
      keyIdx++;
      console.warn(`  throttled on key #${keyIdx}; switching to key #${keyIdx + 1}`);
      attempt = 0;
      continue;
    }
    if (status === 0 && attempt < 4) {
      await sleep(2000 * attempt);
      continue;
    }
    throw new Refused(redact(`${method} refused: HTTP ${status} ${text.slice(0, 300)}`));
  }
}

async function fetchNiche(id, niche) {
  const raw = { niche: id, label: niche.label, country: 'us', language: 'en-US', startDate: START, endDate: END, fetched: new Date().toISOString(), seeds: {} };
  for (const q of niche.seeds) {
    process.stdout.write(`  ${q} ... `);
    const keyword = await call('GetKeyword', q);
    const related = (await call('GetRelatedKeywords', q)) ?? [];
    const stats = (await call('GetKeywordStats', q, false)) ?? [];
    raw.seeds[q] = { keyword, related, stats };
    console.log(`${keyword?.Impressions ?? 0} impr, ${related.length} related`);
  }
  fs.writeFileSync(path.join(OUT, `${id}.json`), JSON.stringify(raw, null, 2) + '\n');
}

const bingDate = (d) => new Date(Number(/-?\d+/.exec(d)[0])).toISOString().slice(0, 10);

export function summarise(id, niche, raw) {
  const kw = new Map(); // query -> period impressions (max across sources)
  for (const [seed, { keyword, related }] of Object.entries(raw.seeds)) {
    for (const k of [keyword && { ...keyword, Query: keyword.Query || seed }, ...related].filter(Boolean)) {
      const q = k.Query.toLowerCase().trim();
      const isSeed = q === seed.toLowerCase();
      if (!isSeed && !keep(q, niche)) continue;
      kw.set(q, Math.max(kw.get(q) ?? 0, k.Impressions ?? 0));
    }
  }
  const rows = [...kw].map(([q, impr]) => ({ q, perMonth: Math.round(impr / MONTHS) })).sort((a, b) => b.perMonth - a.perMonth);
  const total = rows.reduce((s, r) => s + r.perMonth, 0);
  const brvc = rows.filter((r) => BRVC.test(r.q)).reduce((s, r) => s + r.perMonth, 0);

  // Seasonality: sum GetKeywordStats across seeds by calendar month over the last 12 full months.
  const byMonth = {};
  for (const { stats } of Object.values(raw.seeds))
    for (const s of stats ?? []) {
      const m = bingDate(s.Date).slice(0, 7);
      byMonth[m] = (byMonth[m] ?? 0) + (s.Impressions ?? 0);
    }
  const months = Object.keys(byMonth).sort().slice(-13, -1);
  const vals = months.map((m) => byMonth[m]).filter((v) => v > 0);
  const seasonality = vals.length >= 6 ? +(Math.max(...vals) / Math.min(...vals)).toFixed(2) : null;
  const peak = vals.length ? months[months.map((m) => byMonth[m]).indexOf(Math.max(...vals))] : null;

  return {
    niche: id,
    label: niche.label,
    impressionsPerMonth: total,
    keywords: rows.length,
    keywordsAtLeast50: rows.filter((r) => r.perMonth >= 50).length,
    bestReviewVsCostShare: total ? +(brvc / total).toFixed(3) : 0,
    seasonality,
    peakMonth: peak,
    monthly: Object.fromEntries(months.map((m) => [m, byMonth[m]])),
    top: rows.slice(0, 40),
  };
}

if (import.meta.main ?? process.argv[1] === import.meta.filename) {
  fs.mkdirSync(OUT, { recursive: true });
  if (!SUMMARY_ONLY) {
    if (!KEYS.length) {
      console.error('No Bing key: set BING_WEBMASTER_API_KEY or apikey.');
      process.exit(1);
    }
    try {
      for (const [id, niche] of Object.entries(NICHES)) {
        if (ONLY && id !== ONLY) continue;
        if (!REFRESH && !ONLY && fs.existsSync(path.join(OUT, `${id}.json`))) continue;
        console.log(id);
        await fetchNiche(id, niche);
      }
    } catch (e) {
      if (e instanceof Refused) {
        console.error(`STOPPED: ${e.message}`);
        process.exit(2);
      }
      console.error(redact(e.stack ?? e));
      process.exit(1);
    }
  }
  const summary = Object.entries(NICHES)
    .filter(([id]) => fs.existsSync(path.join(OUT, `${id}.json`)))
    .map(([id, niche]) => summarise(id, niche, JSON.parse(fs.readFileSync(path.join(OUT, `${id}.json`), 'utf8'))));
  fs.writeFileSync(path.join(DIR, 'bing-summary.json'), JSON.stringify(summary, null, 2) + '\n');
  console.table(summary.map(({ top, monthly, ...s }) => s));
}
