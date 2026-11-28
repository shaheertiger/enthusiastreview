// Overlap of each candidate niche with thehonestreviewers.com, from its public sitemap.
//   node research/niche-ranking/overlap.mjs
import fs from 'node:fs';
import path from 'node:path';
const SRC = 'https://www.thehonestreviewers.com/sitemap-index.xml';
const get = async (u) => (await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0 (niche research)' } })).text();
const locs = (x) => [...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urls = [];
for (const m of locs(await get(SRC))) urls.push(...locs(await get(m)));
const paths = [...new Set(urls)].map((u) => new URL(u).pathname).sort();
export const OVERLAP = {
  'water-filters': /water-?filter|reverse-osmosis|water-softener|filtration|shower-filter|water-smell|well-water|hard-water/,
  dehumidifiers: /dehumidif/,
  'power-stations': /power-station|solar-generator|power-bank|jackery|ecoflow|bluetti|anker-solix|home-battery|battery-backup(?!-sump)/,
  'water-heaters': /water-heater/,
  'mini-splits': /mini-split|ductless|mrcool|heat-pump(?!-dryer|-water)|vs-furnace/,
  'air-purifiers': /air-purif|coway|levoit/,
  'robot-vacuums': /robot-vac|roomba|roborock|robot-mop|robotic-vac/,
  mowers: /zero-turn|riding-mower|robot-(lawn-)?mower|lawn-tractor|compact-tractor|riding-lawn/,
  'pressure-washers': /pressure-wash|surface-cleaner/,
  'battery-outdoor': /leaf-blower|string-trimmer|snow-blower|battery-(powered-)?lawn-mower|electric-lawn-mower|cordless-lawn|chainsaw|hedge-trimmer|ego-|greenworks/,
  'smart-security': /doorbell|smart-lock|security-camera|(^|\/)ring-|eufy|home-security/,
  'home-gym': /home-gym|rowing|rower|exercise-bike|dumbbell|squat-rack|power-rack|weight-bench|smith-machine|treadmill/,
  espresso: /espresso|coffee/,
  'standby-generators': /standby|whole-house-generator|generac|kohler|transfer-switch|generator-install/,
};
const byNiche = Object.fromEntries(Object.entries(OVERLAP).map(([k, re]) => [k, paths.filter((p) => re.test(p))]));
fs.writeFileSync(path.join(import.meta.dirname, 'thehonestreviewers-overlap.json'), JSON.stringify({ source: SRC, fetched: new Date().toISOString(), totalUrls: paths.length, byNiche }, null, 2) + '\n');
for (const [k, v] of Object.entries(byNiche)) console.log(k.padEnd(20), String(v.length).padStart(3), v.slice(0, 5).join(' '));
