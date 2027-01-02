# What works and what doesn't (read before picking pages)

Built 27 Nov 2026 from the Bing Webmaster API (`apikey`, site `https://enthusiastreview.com/`) and Vercel
Analytics (project `enthusiastreview`, search referrers only: DuckDuckGo, Bing, Brave, Yahoo, Ecosia; Google
ignored on purpose, it sends ~4% of search visits). Window: 28 Oct to 27 Nov 2026. Re-run the numbers and
update this file when a verdict changes; the daily-publish skill (`.claude/skills/daily-publish/SKILL.md`) obeys it.

## Scoreboard by page type (30 days, search visitors from non-Google engines)

| Type | Live pages | Search visitors | Per page | Verdict |
|---|---:|---:|---:|---|
| Equivalents chart (`*-gpu-equivalents`, `*-cpu-equivalents`, `<device>-gpu-equivalent`) | 15 | ~145 | **~9.7** | **DOUBLE DOWN** |
| Brand how-to / RGB software / fix (`how-to-update-<brand>-bios`, `<brand>-rgb-software`, `how-to-turn-off-nvidia-overlay`, `nvidia-green-lines-on-screen`) | 16 | ~95 | **~6** | **DOUBLE DOWN** |
| Broad "best" pages (`best-budget-gaming-pc`, `best-nvidia-graphics-card`) | 22 | ~30 | ~1.4 | Hold: improve existing, few new |
| Comparisons (`/compare/…`) | 76 | ~85 | ~1.1 | **Only with proof** (2 pairs = 30% of it) |
| Buyer guides "best PSU / cooler / RAM / motherboard for <part>" | 18 | ~1 | ~0.05 | **STOP** |
| "Best GPU for <CPU>" | 31 | 2 | ~0.06 | **STOP** |

Top landing pages: `/amd-vs-nvidia-gpu-equivalents` 46, `/laptop-gpu-equivalents` 25, `/console-gpu-equivalents` 23,
`/asrock-polychrome-rgb-software` 22, `/how-to-update-asrock-bios` 20, `/intel-arc-gpu-equivalents` 17,
`/compare/rx-9070-xt-vs-rtx-5080` 15, `/how-to-turn-off-nvidia-overlay` 14, `/how-to-update-gigabyte-bios` 13,
`/best-budget-gaming-pc` 11, `/compare/samsung-990-pro-vs-samsung-9100-pro` 10, `/how-to-update-asus-bios` 10,
`/steam-machine-gpu-equivalent` 10.

Bing trend: impressions went from ~60/day (mid Nov) to ~3,200/day (23-25 Nov), but clicks only to ~25/day.
**Site CTR is ~0.8%.** The traffic is now limited by clicks per impression, not by page count.

## Update 29 Nov 2026: the Black Friday jump (buying-decision pages win in sales periods)

Bing clicks went from 22 (26 Nov) to **43 on 27 Nov** (Black Friday), the best day so far. Impressions only rose
31% (2,425 to 3,187), so CTR rose from 0.91% to 1.35%. Vercel non-Google search visitors went from ~50/day
(22-26 Nov) to ~85/day; bing.com alone sent 46 on 28 Nov (usual ~25). The rise started before the 27 Nov
20:36 UTC deploy (CTR rewrites + 8 pages), and untouched pages rose as much as rewritten ones, so the cause is
seasonal shopping demand, not the rewrites.

Per day, 22-26 Nov average → 28 Nov: `/amd-vs-nvidia-gpu-equivalents` 6.6 → 15, `/laptop-gpu-equivalents`
3.8 → 10, `/equivalents` hub 0.2 → 4, `/compare/rtx-5060-ti-8gb-vs-rtx-5060-ti-16gb` 0.4 → 4,
`/compare/rx-9070-xt-vs-rtx-5080` 1 → 3. Flat or down: Polychrome RGB, BIOS how-tos, console chart, budget PC.

**Rule R8. In a sales window (Black Friday through Cyber Monday, Prime Day, Boxing Day, back-to-school), the
top format is "which card should I buy": equivalents charts, laptop GPU equivalents, same-card variant
comparisons (8 GB vs 16 GB, GRE vs XT) when Bing shows the pair, and the deals page.** Fix-it and software
how-tos keep their slots outside those windows. Recheck the per-page numbers after Cyber Monday (30 Nov) to see
how much of the gain holds.

## Update 30 Nov 2026: what rose, what dropped, and why

Vercel non-Google search visitors per day, 20-25 Nov vs 26-30 Nov (Black Friday to Cyber Monday). Bing figures
are the API's page stats for the latest week (about 21-28 Nov).

| Page | 20-25 Nov /day | 26-30 Nov /day | Bing week impr / clicks / pos |
|---|---:|---:|---|
| `/amd-vs-nvidia-gpu-equivalents` | 5.8 | **9.8** | 825 / 10 / 6 |
| `/asrock-polychrome-rgb-software` | 2.8 | **5.2** | 1,734 / 11 / 8 |
| `/laptop-gpu-equivalents` | 3.2 | **4.8** | 274 / 13 / **4 (4.7% CTR, best on the site)** |
| `/intel-arc-gpu-equivalents` | 2.2 | **4.0** | 495 / 7 / 5 |
| `/gigabyte-rgb-fusion-software` | 0.5 | **3.0** | 523 / 8 / 7 |
| `/equivalents` hub | 0 | 2.8 | 81 / 1 / 5 |
| `/how-to-turn-off-nvidia-overlay` | 1.5 | 2.8 | 722 / 3 / 7 |
| `/how-to-update-gigabyte-bios` | 1.7 | 2.6 | 578 / 4 / 6 |
| `/console-gpu-equivalents` | **3.7** | **1.4** | 1,297 / 4 / 6 |
| `/compare/rx-9070-xt-vs-rtx-5080` | 2.0 | 1.4 | 397 / 7 / 6 |
| `/best-budget-gaming-pc` | 1.8 | 1.2 | 104 / 1 / 6 |

Total Bing clicks hold at 35-43/day (27-28 Nov) on ~3,100 impressions. CTR is still the limit: the pages above
with 500+ impressions convert at 0.3-1.5%.

**What dropped and why.** `/console-gpu-equivalents` lost ~60% of its search visits in the week every other
equivalents chart grew. The only change was the 26 Nov restructure (PS5 material moved to `/ps5-gpu-equivalent/`,
the PS5 "RTX 3060/4060 vs PS5" FAQs and "What PC matches a PS5?" section cut). The PS5 page picked up none of it
(0 search visits). Fixed 30 Nov: restored the 24 Nov version that earned the traffic (keeps the new device
pages in Related). The 9070 XT vs 5080 and budget PC dips are smaller and likely the end of pre-sale research;
recheck on 7 Dec.

**Rule R9. Never restructure a page that earns search visits.** Add to it (rows, H2s, FAQs) and rewrite titles and
descriptions under R5, but do not cut or move sections out. If a page drops 40%+ week over week after an edit
while its siblings rise, restore the pre-edit version from git.

**Rule R10. Lead the title with the single query that has the most Bing impressions for that page.** RGB Fusion's
top query is "rgb fusion 2.0" (275 impressions, 0 clicks, pos 6.8) while the title led with "Gigabyte RGB
Software". Retitled 30 Nov. Zotac FireStorm now names the card generations people search ("zotac firestorm 30
series", "firestorm for 50 series").

**Doubled down 30 Nov.** Per-card laptop GPU pages for RTX 40 and RTX 30 (the laptop chart has the site's best CTR),
an Intel Iris Xe equivalent page, Arc laptop/iGPU rows on the Intel Arc chart, and two more RGB software brands
(Corsair iCUE, Lian Li L-Connect). FAQs answering real Bing queries were added to the Polychrome, RGB Fusion and
Zotac pages.

## Bing keyword research, 30 Nov 2026 (where the bigger demand is)

Bing Webmaster keyword API (`GetRelatedKeywords` and `GetKeyword`, `country=us`, `language=en-US`, 3 months to
29 Nov), seeded with the winning clusters. The numbers are Bing US impressions over 3 months; the site's own
winners sit far below them ("asrock polychrome rgb" 2,932, "asrock rgb software" 3,439). So **brand software
navigational queries are the biggest lever left**: same format as Polychrome/RGB Fusion, 10-30x the demand.

| Query | 3-mo Bing searches | Page |
|---|---:|---|
| msi afterburner | 107,358 | `/msi-afterburner/` (30 Nov) |
| armoury crate (+ "armory crate se" 8,435, uninstall tool 4,664) | 50,209 | `/armoury-crate/` (30 Nov) |
| signal rgb / signalrgb (+ openrgb 10,298) | 49,012 + 11,614 | `/signalrgb/` (30 Nov) |
| gigabyte control center (+ "gcc" 15,367) | 34,673 | `/gigabyte-control-center/` (30 Nov) |
| msi center | 34,554 | `/msi-center/` (30 Nov) |
| corsair icue | 32,915 | `/corsair-icue-rgb-software/` (30 Nov) |
| ddu / display driver uninstaller (+ amd cleanup utility 20,452) | 22,308 + 18,315 | `/how-to-use-ddu/` (30 Nov) |
| amd chipset drivers | 15,130 | `/how-to-update-amd-chipset-drivers/` (30 Nov) |
| nzxt cam software / nzxt cam | 8,484 + 3,668 | `/nzxt-cam/` (30 Nov) |

**Next targets from the same pull (not written yet):** nvidia profile inspector 21,402; intel driver and
support assistant 15,273 (fold into the Intel driver page first); nvidia control panel download 12,896 (the
not-opening page exists); dell / hp / lenovo bios update 5,245 / 4,672 / 3,580 (the BIOS how-to format for
laptop and OEM brands); how to enable secure boot 3,904 (generalise `asrock-secure-boot` across brands);
tpm 2.0 enable 1,956 + how to enable tpm 2.0 1,856; asus / msi boot menu key ~270 each.

**Equivalents demand in Bing is small per query** ("ps5 gpu equivalent" 224, "ps5 pro gpu equivalent" 208,
"9070 xt nvidia equivalent" 95, "rx 7600 nvidia equivalent" 66, "intel arc b390 gpu equivalent" 29) but the
pages convert best, so keep answering each such query with an H2 on the existing chart (added RX 9070 and
RX 7600 H2s to `/amd-vs-nvidia-gpu-equivalents/` on 30 Nov) rather than splitting single-card pages off the
site's #1 page.

## R11. FROZEN: the top 20 pages (owner, 1 Dec 2026)

**Do not edit these pages in any way**: no title, description, body, FAQ, table, related-link or
date changes. They are frozen by the owner. Improve and link from every other page instead, and put new pages
next to them. Chosen by Vercel non-Google search visitors, 1-30 Nov 2026 (ties at #20 both kept, so 21 pages):

| # | Page | Search visitors | # | Page | Search visitors |
|---:|---|---:|---:|---|---:|
| 1 | `/amd-vs-nvidia-gpu-equivalents/` | 84 | 12 | `/gigabyte-rgb-fusion-software/` | 19 |
| 2 | `/asrock-polychrome-rgb-software/` | 47 | 13 | `/equivalents/` (hub) | 17 |
| 3 | `/laptop-gpu-equivalents/` | 45 | 14 | `/steam-machine-gpu-equivalent/` | 14 |
| 4 | `/intel-arc-gpu-equivalents/` | 41 | 15 | `/how-to-update-asus-bios/` | 13 |
| 5 | `/console-gpu-equivalents/` | 32 | 16 | `/compare/rtx-5060-ti-8gb-vs-rtx-5060-ti-16gb/` | 11 |
| 6 | `/how-to-update-asrock-bios/` | 31 | 17 | `/intel-vs-amd-cpu-equivalents/` | 11 |
| 7 | `/how-to-turn-off-nvidia-overlay/` | 23 | 18 | `/zotac-firestorm/` | 11 |
| 8 | `/how-to-update-gigabyte-bios/` | 22 | 19 | `/black-friday-gpu-deals/` | 10 |
| 9 | `/compare/rx-9070-xt-vs-rtx-5080/` | 21 | 20 | `/amd-vs-intel/` | 8 |
| 10 | `/best-budget-gaming-pc/` | 20 | 20 | `/how-to-enter-asrock-bios/` | 8 |
| 11 | `/compare/samsung-990-pro-vs-samsung-9100-pro/` | 19 | | | |

Shared code and templates (`src/lib/`, layouts) may still change site-wide, but never to target one frozen page.
The list changes only when the owner says so. R5 CTR rewrites, R9 restores and "add H2s to the chart" ideas above
apply only to pages NOT on this list.

## How the daily run works from 1 Dec 2026 (owner)

5 pages a day, mostly NEW pages (at least 4 new; at most 1 rewrite of a non-frozen page), chosen from the last
24 hours of Vercel data and Bing Webmaster data. Keep learning: every run writes what earned clicks and what did
not into this file, and the next run copies the formats and topics that earn clicks. Lessons borrowed from
thehonestreviewers.com (study of 1,081 pages, 1 Dec 2026), applied under the rules here:
- Winners are complete answers to a head term with real Bing demand: cover every follow-up question Bing shows
  (aim for depth, never padding), and expect wins to take weeks, not days.
- Inbound links track wins: link each new page from several related NON-frozen pages inside paragraphs, with
  the new page's exact query as the anchor.
- Only Bing's top 3 earns clicks (about 28% / 9% / 4% CTR, about 1% at 4-10): prefer long-tail phrasings this site
  can reach #1-2 for.
- Titles: exact query in the first 5 words plus a number and a colon hook, 44-62 characters (no year on how-tos).
  Description and first sentences: the answer with a number.
- Never "we tested"; use a true method line.

## Update 1 Dec 2026: BIOS how-tos rising, OEM BIOS is the next lever

Last 24h vs 7-day daily average (Vercel, non-Google search): `/how-to-enter-asrock-bios` 4 vs 0.6 and
`/how-to-update-asrock-bios` 5 vs 2.7, while the equivalents charts were flat (`/amd-vs-nvidia-gpu-equivalents`
8 vs 9.4) except `/intel-arc-gpu-equivalents` (7 vs 3.7). Bing keyword demand for brand-free and OEM BIOS queries is
far larger than the board-brand pages capture ("bios update" 31.7k, "how to update bios" 9.4k, "dell bios update"
5.2k, "how to enter bios" 3.3k, "how to enable secure boot" 3.9k, "tpm 2.0" 9.5k, 3 months US). Wrote the
all-brand enter-BIOS hub, Dell BIOS update and all-brand Secure Boot pages. **Next in this format:** HP and Lenovo
BIOS update (4,672 / 3,580), how to enable TPM 2.0, how to update BIOS (brand-free hub). Recheck on 15 Dec (R4:
the OEM pages need 14 days before they count as a winner).

The daily run is now 5 pages a day chosen from the last 24 hours of Vercel data (owner, 1 Dec 2026).

**1 Dec run 2:** `/how-to-enter-asrock-bios` beat its 7-day average for a second 24h window (4 vs 0.6) and
`/gigabyte-control-center` earned 3 search visits on each of its first two days: board-software and BIOS
how-tos keep winning. Wrote the brand-free BIOS update hub, HP and Lenovo BIOS updates and TPM 2.0. The OEM BIOS
cluster now has 8 pages (enter hub, update hub, Dell, HP, Lenovo, Secure Boot, TPM, plus the board-brand pages):
check on 8 and 15 Dec which of them earn search visits before adding more OEM brands (Acer, ASUS laptops,
Microsoft Surface). **Next targets:** NVIDIA Profile Inspector (software format; "nvidia profile inspector
download" 3,150, "nvidia inspector" 1,860), Intel Arc Control / Intel Graphics Software ("intel arc control" 3,096,
"intel arc drivers" 3,528; sits next to the Intel Arc chart, today's top page), Snapdragon X and Apple M follow-ups
only if Bing shows the exact query.

**2 Dec:** search visits fell from ~100 to ~65 in 24h after Cyber Monday; the buying pages lost most (R8 holds:
deal-season gains do not last). The enter-BIOS pages did not fall: `/how-to-enter-asrock-bios` beat its 7-day
average for a 3rd straight day (5 vs 1.1) and `/how-to-enter-msi-bios` rose (2 vs 0.4). The 1 Dec OEM BIOS pages
got first search visits within a day (Lenovo BIOS update, Secure Boot). **Learned: evergreen BIOS and firmware
how-tos hold traffic when seasonal buying pages fade; keep the daily run mostly in this cluster through December.**
Wrote the boot menu key table plus OEM/driver software pages (HP Support Assistant, Dell SupportAssist, Lenovo
Vantage, Intel DSA): same "brand software" format as Gigabyte Control Center, but on terms with 10-100x the Bing
demand. **Next targets:** NVIDIA Profile Inspector (3,150 + 1,860), how to enter HP / Dell / Lenovo BIOS only if
the hub's Bing queries show brand phrasings, Windows "startup settings" / safe mode from the boot menu
("find safe mode and other startup settings in windows 10" 4,194, "startup settings" 1,743). Check on 8 Dec which
of the 1-2 Dec pages earned visits.

**3 Dec:** ~75 search visits in 24h (DuckDuckGo 32, Bing 31, Brave 10), up from ~65. Bing's latest day (1 Dec)
hit a new high of 3,778 impressions (27 clicks). Beating their 7-day average: `/how-to-enter-msi-bios` (4 vs 0.9,
second day up), `/how-to-roll-back-nvidia-drivers` (3 vs 0.4), `/best-graphics-card-brands` (3 vs 0.3),
`/how-to-update-asrock-bios` (5 vs 2.7) and `/equivalents` (6 vs 3). New OEM pages kept earning: Dell BIOS
update 3 visits, Dell SupportAssist, HP and Lenovo BIOS 1 each. **Learned: GPU driver how-tos (roll back, DDU)
are now rising next to the BIOS how-tos; the evergreen "fix/tool" cluster is where clicks grow in December.**
Wrote NVIDIA Control Panel (104,293 + 12,896 "download"), NVIDIA Profile Inspector (3,150 + 1,860), NVCleanstall
(2,480) and how to boot into Safe Mode (12,592 "safe mode", 1,684 exact), all linked from the DDU and NVIDIA
driver pages. Rewrote `/how-to-update-nvidia-drivers/` (566 Bing impressions, 0 clicks, pos 7): title now leads
with the exact query and "3 Ways", plus FAQs for the NVIDIA App clean-install and roll-back queries Bing shows.
**Next targets:** "intel arc drivers" (3,528) / "intel graphics software" (1,335) only if not already served by
`/how-to-update-intel-graphics-drivers/`; MSI Dragon Center (3,188) and "msi driver utility installer" (3,037)
next to `/msi-center/`; "how to reset graphics card" (1,342). Check the NVIDIA drivers rewrite CTR on 10 Dec.

**4 Dec:** ~69 search visits in 24h (Bing 28, DuckDuckGo 26, Brave 10). Bing's latest day (2 Dec) set another
high: 4,330 impressions / 36 clicks. The `/equivalents` hub led (9 vs 3.9 average), `/how-to-enter-msi-bios` beat
its average for a 3rd day (4 vs 1.1) and `/how-to-update-asus-bios` rose (3 vs 1.4). The 3 Dec pages got first
search visits within a day (Safe Mode 1, NVIDIA Control Panel 1). **Learned: the equivalents hub is again the top
page, so the daily run goes back to single-chip equivalents pages next to it; Bing's keyword tool shows little
demand for "equivalent" phrasing, so pick chips by the chip name's own Bing volume (GetKeywordStats).**
Wrote Radeon 780M (871), Radeon 8060S (527), RTX 4050 Laptop (327 + 172) and RTX 5050 Laptop (341; "rtx 5050"
3,871) equivalents. Rewrote `/how-to-update-amd-drivers/` (493 impr / 2 clicks, pos 6): exact-query title with
"3 Ways", FAQs for "amd auto detect" (4,031) and "update AMD Software". MSI Dragon Center skipped: `/msi-center/`
already covers it. **Next targets:** Radeon 890M (373), RTX 5090 Laptop (643; check `/rtx-5080-laptop-gpu-equivalent/`
first, it covers the 5090 Laptop in its title), Radeon 880M / 760M only with Bing volume; check the NVIDIA and AMD
driver rewrites' CTR on 10-11 Dec.

**7 Dec (5 and 6 Dec runs missed: the 5 Dec run stopped after its data pull, and the 6 Dec run reached the session
19h late):** ~73 search visits in 24h (Bing 33, DuckDuckGo 22, Brave 10, Yahoo 4). Bing: 4 Dec new high 4,921
impressions / 39 clicks; latest day 5 Dec 4,682 / 23. Beating 7-day average: `/how-to-update-gigabyte-bios` (6 vs
3.1), `/how-to-update-dell-bios` (3 vs 1.3), `/how-to-roll-back-nvidia-drivers` (3 vs 1.4), `/nvidia-control-panel`
(2 vs 0.4), `/how-to-update-hp-bios` (2). Bing 30 days: the 1-3 Dec OEM pages already have impressions
(`/dell-supportassist/` 691, `/how-to-update-dell-bios/` 661, `/gigabyte-control-center/` 530,
`/how-to-enter-bios/` 325 with 3 clicks, `/nvidia-control-panel/` 284) and `/how-to-enter-msi-bios/` has the best
CTR of the cluster (306 / 8). **Learned: OEM BIOS and brand-software pages earn Bing impressions within 4-6 days;
the OEM updater apps have the biggest Bing demand on the site so far.** Wrote Dell Command Update (491,774 ~6 months),
Lenovo System Update (112,821), Alienware Command Center (38,349) and MyASUS (33,793). Rewrote
`/how-to-update-dell-bios/` (661 impr / 2 clicks, "dell bios update" 83 impr pos 7, 0 clicks): title and
description now lead with the exact query plus "3 Ways". **Next targets:** Armoury Crate is covered; Acer Care
Center (16,299), "msi driver utility installer" (6,079), HP BIOS update CTR (9,651 searches, page at pos ~10);
check `/dell-supportassist/` CTR (691 / 1 at pos 8-10) on 11 Dec before any rewrite.

**7 Dec run 2 (makes up part of the missed 5-6 Dec runs):** ~74 search visits in 24h (Bing 33, DuckDuckGo 23,
Brave 11). Same winners as the morning run; Bing's latest day is still 5 Dec. This morning's Dec 7 pages started
earning within 5 hours (`/dell-command-update/` 4 visitors, 1 from search; `/alienware-command-center/` 3).
**Learned: OEM and gaming-PC brand apps are now the fastest pages to earn visits; keep filling this cluster by
the app name's own Bing volume.** Wrote OMEN Gaming Hub (26,846 ~6 months), Dell Display Manager (17,214),
PredatorSense (6,960) and MSI Driver Utility Installer (6,079). Rewrote `/msi-mystic-light-rgb-software/` (523 impr
/ 2 clicks, pos 7.6): title now leads with "MSI Mystic Light" (the query Bing shows most) and "5 Steps".
**Next targets:** peripheral apps with very large Bing demand, only if the owner wants peripherals on a PC-hardware
site: Logitech G Hub (339,979), Razer Synapse (260,853); otherwise NitroSense, Acer Care Center (16,299; acer.com and community.acer.com block automated reads, so it cannot be sourced yet),
Lenovo Legion Space (619). Check the 7 Dec pages on 14 Dec.

**8 Dec:** ~65 search visits in 24h (Bing 26, DuckDuckGo 25, Brave 11). Bing latest day 6 Dec: 4,624 impressions
/ 27 clicks. Rising vs 7-day average: `/nvidia-control-panel` (3 vs 0.7, third day up), `/how-to-update-nvidia-drivers`
(2 vs 0.3: first search visits since the 3 Dec rewrite), `/how-to-enter-asrock-bios` (4 vs 1.9). 7 Dec pages:
`/predator-sense` 3 visitors and `/dell-command-update` 3 on day 1. **Learned: GPU software pages (NVIDIA Control
Panel, drivers) are the fastest-rising cluster, and the exact-query + "3 Ways" retitle of the NVIDIA drivers page
is starting to earn search visits.** Wrote NVIDIA App (505,709 ~6 months), GeForce Experience (166,256), AMD
Adrenalin (101,760) and NVIDIA Broadcast (27,938). Rewrote `/gigabyte-control-center/` (530 Bing impr / 1 click;
"gigabyte control center download" 42 impr at pos 9): title now "Download and Install in 5 Steps".
**Next targets:** NVIDIA ShadowPlay (6,514), DLSS (5,428), Resizable BAR (2,569), NVIDIA Studio driver (2,511);
check the 1-2 Dec pages at 7 days (Dell BIOS update and boot menu key are earning; HP/Lenovo BIOS 1-2 visits a day).

**9 Dec:** ~88 search visits in 24h (Bing 43, DuckDuckGo 24, Brave 11). Bing latest day 7 Dec: 8,113 impressions
/ 26 clicks (a spike, nearly double the 4,600 norm). Rising vs 7-day average: `/nvidia-control-panel` (7 vs 1.1,
fourth day up, now tied top page), `/how-to-roll-back-nvidia-drivers` (5 vs 2.0), `/how-to-enter-msi-bios` (7 vs 2.4).
8 Dec pages: `/amd-adrenalin` 3 visitors on day 1; 7 Dec `/predator-sense` 3 more. **Learned: the GPU software
cluster keeps compounding; NVIDIA Control Panel went from 0.4 to 7 a day in 6 days. Keep feeding it.** Bing
related keywords: amd cleanup utility 19,966 (3 months), dlss swapper 3,763 + download 2,610 (+ "dlss 5 swapper"
9,735), lossless scaling 3,670, nvidia shadowplay 2,951. Wrote all four. Light rewrite of
`/how-to-update-intel-graphics-drivers/` (268 impr / 0 clicks; long-tail queries): "3 Ways" title + Pentium 4 and
overlay.exe FAQs. "Resizable bar" and "nvidia studio driver" seeds returned only generic terms: skip.
**Next targets:** AMD chipset drivers (15,195; check `/how-to-update-amd-chipset-drivers/` CTR first), DLSS 5
manager (4,337), NVIDIA clipping software (1,987); check dell-supportassist CTR on 11 Dec.

**10 Dec:** ~80 search visits in 24h (Bing 29, DuckDuckGo 25, Brave 21, Yahoo 5). Bing latest day 8 Dec: 6,819
impressions / 32 clicks (the 7 Dec jump held: two days at 6,800-8,100 vs ~4,600 before). Beating 7-day average:
`/nvidia-control-panel` (8 vs 2.1, fifth day up, now the top search page), `/gigabyte-control-center` (4 vs 1.3: first
gain after the 8 Dec "Download and Install in 5 Steps" retitle), `/how-to-update-asrock-bios` (5 vs 2.7, frozen). 9 Dec
pages on day 1: `/dlss-swapper` 3 visitors, `/lossless-scaling` 3, `/nvidia-shadowplay` 2. 4 Dec `/rtx-4050-laptop-gpu-equivalent`
2 search visits. **Learned: the "<Brand> <App>: Download and Install in N Steps" retitle works on board-maker apps
(Gigabyte Control Center lifted in 2 days); apply it to more board/PC-maker pages. Brand support pages (drivers, legacy
apps) next to the winning brand-app pages are the next cluster.** Bing related keywords (US, 3 months): asus driver hub
9,261, msi drivers 6,420, gigabyte drivers 5,243, msi dragon center 3,157 (+ dragon center 1,898), g sync enable 1,053
+ g-sync 1,060, asrock auto driver installer 431 (+ auto driver installer 562). MSI and Gigabyte drivers dropped:
msi.com and gigabyte.com block reads (MSI PDFs on storage-asset/download-2.msi.com and download.asrock.com PDFs do
work). Wrote ASUS Driver Hub, MSI Dragon Center, Enable G-Sync, ASRock Auto Driver Installer. Rewrote `/dell-supportassist/` (691 impr / 1 click, pos 8;
top query "dell support assist" 105 impr): title now "Dell Support Assist: Download and Update Drivers in 5 Steps".
"Gigabyte easy tune" (86) too small; aura sync and armoury crate uninstall tool already covered.
**Next targets:** asus download center (3,519, fold into driver hub if it ranks), asus support (10,396), nvidia "manage 3d settings" (1,840), gsync test (964); check
`/dell-supportassist/` CTR on 17 Dec and the 9 Dec pages on 16 Dec.

**11 Dec:** ~81 search visits in 24h (Bing 34, DuckDuckGo 24, Brave 17, Yahoo 6). Bing latest day 9 Dec: 5,856
impressions / 29 clicks. Beating 7-day average: `/how-to-update-dell-bios` (5 vs 1.9: the 7 Dec "Dell BIOS Update: 3
Ways" retitle keeps paying), `/dell-command-update` (2 vs 0.6), `/alienware-command-center` (2 vs 0.6),
`/how-to-update-gigabyte-bios` (7 vs 3.9, frozen). Cooled: `/nvidia-control-panel` 3 vs 3.3 after 5 days up. 10 Dec
pages on day 1: `/how-to-enable-g-sync` 2 visitors, `/msi-dragon-center` 2. **Learned: the Dell cluster (BIOS update,
Command Update, Alienware CC) is now the steadiest earner among PC-maker pages; Dell's support site is readable, so
widen it.** Bing related keywords (US, 3 months): dell drivers 102,218 (+ drivers and downloads 39,493), dell service
tag lookup 21,528 (+ dell warranty check 66,407), hpia 69,929, dell display and peripheral manager 6,309 (+ download
2,626). Rewrote `/compare/rtx-4070-vs-rtx-5070/` (401 impr / 1 click, pos 7; top query "4070vs 5070" 65 impr at pos
8.5): title now "4070 vs 5070: RTX 5070 Is About 20% Faster for $50 More".
**Next targets:** dell updates (46,189; check if `/dell-drivers/` ranks first), alienware drivers (1,163), hp drivers
download (10,624), dell update app (1,190); check `/dell-supportassist/` CTR on 17 Dec, 9 Dec pages on 16 Dec.

**12 Dec:** ~83 search visits in 24h (Bing 44, Brave 19, DuckDuckGo 18). Bing latest day 10 Dec: 5,557 impressions
/ 29 clicks. Beating 7-day average: `/how-to-update-dell-bios` (7 vs 2.3, third day up), `/nvidia-control-panel` (7 vs
3.6, back up). 11 Dec pages on day 1: `/dell-service-tag-lookup` 4 search visits (6 total; the best first day of any
new page so far), `/dell-drivers` 4 visitors, `/dell-display-and-peripheral-manager` 4, `/hp-image-assistant` 2.
**Learned: "<Brand> <lookup/tool>: N Ways to ..." pages on PC-maker support tasks (Service Tag, warranty) earn search
visits on day 1; copy the format to HP (Lenovo blocks reads: lenovo warranty check 37,440 skipped).** Bing related keywords (US, 3
months): hp drivers 57,294, alienware update 2,917 (+ alienware drivers 1,163), hp serial number lookup 6,998 (+ hp warranty 3,519), nvidia control panel
settings 1,650 + manage 3d settings 1,840. Light rewrite of `/how-to-update-nvidia-drivers/` (746 impr / 0 clicks, pos
7; long-tail NVIDIA App queries): 2 FAQs (where to choose Game Ready/Studio in the app, rolling back in the app).
**Next targets:** dell warranty check variants, hp warranty status variants, alienware support (574); Lenovo
support pages stay blocked (403 on pcsupport/support/smartsupport/www); check the 11 Dec pages on 18 Dec and `/dell-supportassist/` CTR on 17 Dec.

**13 Dec (Saturday):** ~89 search visits in 24h (Bing 41, DuckDuckGo 23, Brave 23). Bing latest day 11 Dec: 5,136
impressions / 44 clicks (most clicks in a day so far). Beating 7-day average: `/gigabyte-control-center` (4 vs 1.3, still
up 5 days after the "Download and Install in 5 Steps" retitle), `/how-to-enter-gigabyte-bios` (3 vs 0.9),
`/how-to-update-amd-drivers` (2 vs 0.4), `/how-to-update-intel-graphics-drivers` (2: first search visits since the 9 Dec
"3 Ways" retitle + FAQs), `/intel-driver-and-support-assistant` (2), `/how-to-use-ddu` (2). Dipped: `/how-to-update-dell-bios`
2 vs 2.7 (weekend). 12 Dec pages day 1: `/alienware-update` 3 visitors, `/nvidia-control-panel-settings` 3. **Learned:
retitles to "<query>: N Ways/Steps" keep paying 4-5 days later (Gigabyte CC, Intel graphics drivers); GPU driver
pages (Intel, AMD) are the next rising cluster. Gigabyte pages win but gigabyte.com blocks reads, so build around them
with Intel/AMD pages instead.** Bing related keywords (US, 3 months): intel drivers 25,283, intel arc drivers 3,266,
intel graphics control panel 1,449 (+ IGCC variants ~1,800), intel graphics software 1,266, amd install manager 1,719.
Rewrite: corrected `/how-to-update-intel-graphics-drivers/` after the Arc writer found Intel moved 11th-14th gen (Iris Xe/UHD)
graphics to a separate quarterly-update package on 19 Sept 2025 (article 000101986); the page said they shared the Arc package.
**Next targets:** ddu uninstaller (18,208; existing `/how-to-use-ddu/` targets "how to use ddu", consider a retitle once it
has 300+ impressions), radeon drivers (7,338), amd radeon settings (1,879); check the 11 Dec Dell pages on 18 Dec.

**14 Dec 2026.** Search visits hit ~104 in 24h (new high; DDG 36 is its best day). The "enter <brand> BIOS" pages are the winning format right now: /how-to-enter-msi-bios 8 (vs 3.3/day) and /how-to-enter-gigabyte-bios 4 (vs 1.3), with Bing queries like "msi bootmenu key" and "msi bios key" at position ~4. Copied it for Dell ("dell bios key" 1,034) and HP ("hp bios key" 843), titled "How to Enter <Brand> BIOS: <key>, <boot menu key> and 2 More Ways". Yesterday's Intel/AMD driver pages all had visitors on day 1 (/intel-arc-drivers 4, /intel-graphics-software 4), so the "<Brand> Drivers: How to Download and Update Them in 3 Ways" hub format was extended to NVIDIA (184,819). amd.com returned 503 to every fetch today, so /amd-drivers/ (101,632) was skipped, not written from memory; retry it next run. /dell-command-update/ had 4,827 Bing impressions for its exact query at position 9 with 1 click, so its title now leads with "Download" (199 + 37 impressions for the download phrasings). Note: an ampersand in a description renders as &#38; and counts 5 characters in the audit, so write "and". **Next targets:** amd-drivers (101,632) when amd.com reads; enter-BIOS for any brand left whose support site reads (Lenovo/Acer blocked); check /dell-command-update/ CTR on 19 Dec, /dell-supportassist/ on 17 Dec, the 9 Dec pages on 16 Dec, the 11 Dec pages on 18 Dec.

**15 Dec 2026.** Search visits ~86 in 24h (Bing 40). The enter-BIOS format keeps winning: /how-to-enter-msi-bios 11 (vs 4.3/day), and yesterday's /how-to-enter-dell-bios got 4 search visits on day 1, the best day-1 result of any page so far; /how-to-enter-hp-bios got 2. Bing shows the users want the *key* ("msi bios key", "msi bootmenu key", "asus boot menu key"), so /how-to-enter-asus-bios (0 clicks at pos 7.3) was retitled to lead with "ASUS BIOS Key:" the way the key-first MSI title earns. Built out the BIOS-task cluster around it (check BIOS version, disable Secure Boot, enable virtualization) and the Alienware cluster around /alienware-command-center (5 vs 1.7/day). /nvidia-drivers had 3 visitors but 0 from search on day 1: the big-head "<brand> drivers" query is harder than the long-tail BIOS keys; give it 7 days before judging. amd.com 503 for the second day: writers now stop instead of working around it. **Next targets:** amd-drivers (101,632) when amd.com reads; "lenovo bios key" (894) and "lenovo boot menu key" (686) if any Lenovo host reads; "hp startup menu" (310) and "dell boot menu key" (671) are already answered on the new Dell/HP pages, so watch their Bing queries before adding pages; check /how-to-enter-asus-bios/ CTR on 20 Dec, /dell-command-update/ on 19 Dec.

**16 Dec 2026.** Bing impressions hit a new high (6,198 on 14 Dec) and search visits were ~97. The enter-BIOS pages hold: /how-to-enter-msi-bios 8, and /how-to-enter-dell-bios kept going on day 2 (6 search visits, up from 4), so the Dell/HP copies of the MSI format work within 48 hours. Yesterday's BIOS-task pages (virtualization, check BIOS version) and /alienware-drivers drew visitors on day 1 but only 1 from search, so they are slower than the brand key pages. The bigger Bing volume sits in Windows-side firmware phrases ("uefi settings" 5,657, "bios mode" 4,805, "virtual machine platform" 2,614, "secure boot state" 1,488), so today's 4 pages target those exact phrases as the H1/title lead and link into the BIOS cluster. /nvidia-app/ was the rewrite: "nvidia app" 236,481 searches, but the page sat at position 9 with 0 clicks, so it now leads with "How to Download and Set It Up in 6 Steps". Watch: a domain like nvidia.com inside the first clause of a description breaks the audit's answer-first check (the "." ends the clause), so keep URLs out of the opening clause. **Next targets:** "advanced startup" (4,732) and "change advanced startup options" (1,745) if a hardware angle fits; "hardware virtualization" (1,101); amd-drivers (101,632) when amd.com reads; Lenovo BIOS key (894) when a Lenovo host reads. Check /nvidia-app/ CTR on 21 Dec, /how-to-enter-asus-bios/ on 20 Dec, /dell-command-update/ on 19 Dec.

**17 Dec 2026.** Search visits ~100. The Dell group is now the hottest on the site: /how-to-enter-dell-bios grew 4, 6, 9 search visits over its first 3 days, /dell-update reached 7 on day 3, /dell-service-tag-lookup 4. Rule confirmed: Dell support tasks (BIOS key, update app, Service Tag) climb for several days after publishing, faster than any other group, so keep adding Dell support-app pages (Power Manager, Diagnostics today). Pages that would answer the same query as a winner ("dell warranty check" vs /dell-service-tag-lookup/, which already says "Check Warranty") were skipped to avoid splitting it. dell.com kbdoc articles returned 403 today; Dell's support/contents pages, manual landing pages and product pages still load, but a page built only from article titles was dropped. Fallback pages came from Microsoft (Memory integrity 10,400; Advanced startup 4,732). /dell-supportassist/ got its second rewrite (0 clicks at pos 8-10 for "supportassist" and "dell support assist" after the 10 Dec retitle) to lead with "SupportAssist". **Next targets:** dell-optimizer (15,329) and dell-digital-delivery (908) when Dell kbdoc reads; dell warranty check only as a rewrite of /dell-service-tag-lookup/ if that page stalls; amd-drivers when amd.com reads; check /dell-supportassist/ CTR on 24 Dec.

18 Dec 2026: Bing hit a click high (16 Dec 6,154 impr / 50 clicks). `/asrock-secure-boot/` jumped to 4 search visits (from under 1 a day), so Secure Boot is a live theme: added `/what-is-secure-boot/` and linked it from all 4 Secure Boot pages. **Learned: generic BIOS/firmware head terms have big volume where brand pages are saturated** (bios settings 12,454, fast startup 16,210), and Microsoft + ASUS FAQ pages are enough to source them while Dell/HP/Lenovo/AMD block. `/how-to-enter-dell-bios/` cooled to 5 after 9 (watch, don't touch: it is still a top-5 search page). 17 Dec pages on day 1: `/memory-integrity/` 3 visitors, `/dell-diagnostics/` 2. Rewrote `/gigabyte-control-center/` title to lead with GCC and Download; check CTR on 25 Dec. **Next targets:** csm (what is csm 338, csm support 177), resizable bar nvidia (198), amd expo (275), hp boot menu key (681, check `/boot-menu-key/` covers it), dell-optimizer and amd-drivers when those sites read.

19 Dec 2026: record day on both sides (Vercel ~119 search visits; Bing 17 Dec 6,575 impressions). **The brand "how to enter <brand> BIOS" format keeps winning**: Dell 8, Gigabyte 5, HP 4 search visits, all above their 7-day averages, so `/how-to-enter-surface-uefi/` joins the family (Lenovo and Acer stay blocked). `/how-to-update-intel-graphics-drivers/` jumped to 4 (from 0.6/day), so the Intel/graphics-driver cluster got two hubs (`/how-to-update-graphics-driver/`, `/how-to-update-drivers/`) plus Windows graphics pages (`/windows-graphics-settings/`, `/hardware-accelerated-gpu-scheduling/`). 18 Dec generic BIOS pages (bios-settings, fast-startup, fast-boot, what-is-secure-boot) had no search visits on day 1, consistent with generic/Windows-firmware pages starting slower than brand pages; check them on 21 Dec and 25 Dec. **Next targets:** intel arc control (2,928; check `/intel-graphics-software/` first to avoid overlap), how to check what graphics card i have variants, csm (338), amd expo (275), resizable bar nvidia (198), Lenovo/Acer BIOS keys when those sites read.

20 Dec 2026: `/how-to-enter-dell-bios/` is the top search page again (10, now 4 of the last 5 days at the top). **Equivalents pages for integrated graphics are a second live format:** `/intel-iris-xe-gpu-equivalent/` jumped to 4 search visits, so added `/intel-uhd-graphics-gpu-equivalent/` and `/intel-arc-140v-gpu-equivalent/` next to it, plus `/intel-iris-xe-graphics-driver/` (driver pages keep starting well). **Learned: 19 Dec's driver and Windows-graphics pages all drew 2 visitors on day 1, while 18 Dec's generic BIOS explainers drew none** — task/how-to pages tied to a product name start faster than concept explainers. Intel ARK, Intel support and Microsoft read fine; Dell (all hosts incl. manuals and dl.dell.com), amd.com, Lenovo and Acer still block, so Dell-cluster pages are on hold. **Next targets:** dell-boot-menu-key (671), dell os recovery tool (2,780) and dell supportassist os recovery (248) when Dell reads; intel uhd graphics driver (569); intel arc control (2,928, check overlap with `/intel-graphics-software/`); radeon 680m (298) / 890m (195) when amd.com reads; resizable bar nvidia (198).

21 Dec 2026: new high of ~137 search visits. Brand BIOS pages still lead (`/how-to-enter-msi-bios/` 11, `/how-to-enter-hp-bios/` 8, `/how-to-enter-dell-bios/` 8; frozen `/how-to-update-asrock-bios/` spiked to 11), but MSI, ASRock, HP and Dell sites all block reads, so the BIOS-brand family cannot grow until they read. **The Intel graphics cluster is the readable winner:** `/intel-iris-xe-graphics-driver/` drew 4 visitors on day 1 and `/intel-iris-xe-gpu-equivalent/` keeps beating its average, so today adds `/intel-uhd-graphics-driver/`, `/intel-arc-control/`, `/intel-graphics-control-panel/` and `/shared-gpu-memory/`, and the DSA page title now carries 'Driver Support Assistant (DSA)' (check its CTR on 28 Dec). **Learned:** 18 Dec's `/fast-boot/` picked up 3 visitors on day 3 after 0 on day 1, so explainers do arrive, just later; product-named driver/equivalent pages start fastest. **Next targets:** intel hd graphics 620 (95), intel uhd graphics 600 (73), how to disable integrated graphics (163), intel quick sync (109), intel arc a750 (451, check /gear), msi boot menu key (262) and hp boot menu key (679) when those sites read, dell-boot-menu-key (671) when Dell reads.

22 Dec 2026: quieter day (~110 search visits vs the 137 high). **Laptop GPU equivalents are the day's winner:** frozen `/laptop-gpu-equivalents/` hit 6 (2.4/day average) and `/rtx-5060-laptop-gpu-equivalent/` 3, so today adds two more per-chip laptop pages (`/rtx-3050-ti-laptop-gpu-equivalent/`, and the workstation `/rtx-2000-ada-laptop-gpu-equivalent/` covering T1200 too) plus `/intel-hd-graphics-gpu-equivalent/` for the older-iGPU searches and `/how-to-disable-integrated-graphics/`. **Learned:** all four 21 Dec Intel pages drew visitors on day 1 (arc-control 3, uhd-driver 3, control-panel 2, shared-gpu-memory 2), confirming product-named Intel pages start fastest; brand BIOS pages cooled a little (MSI 4 vs 6.7). Bing query wording matters for rewrites: roll-back page's top queries say 'rollback', so the title now uses that spelling (check CTR on 29 Dec). NVIDIA's pro laptop spec table is at nvidia.com/en-us/products/workstations/professional-laptops/compare/. **Next targets:** intel uhd graphics 600 (73), intel quick sync (109), dedicated vs integrated gpu (discrete gpu 231, dedicated gpu 193), nvidia rtx 1000/3000 ada laptop, rtx 3050 laptop 6gb, intel arc a750 (451, check /gear), msi/hp boot menu key and dell pages when those sites read.

23 Dec 2026: ~105 search visits; Bing has not reported past 20 Dec yet. **NVIDIA pages and laptop equivalents carry the day:** `/nvidia-control-panel/` 6 (3.3/day), `/rtx-4060-laptop-gpu-equivalent/` 3, `/apple-m-series-gpu-equivalents/` 4 (1.9/day), while Dell BIOS fell to 3 (7.1/day). So today goes deeper on product-named NVIDIA pages: per-GPU driver pages (`/gtx-1650-drivers/`, `/rtx-3050-drivers/`, `/rtx-4060-drivers/`, each telling desktop vs notebook driver menus apart, from NVIDIA's driver lookup and 621.47 release notes) plus `/quadro-rtx-3000-laptop-gpu-equivalent/`. **Learned:** 22 Dec's `/how-to-disable-integrated-graphics/` drew 4 on day 1, the workstation laptop pages 2 each, but `/intel-hd-graphics-gpu-equivalent/` 0 (older-iGPU interest is thinner than the 456 volume suggests; recheck 29 Dec). NVIDIA's driver search pages are JavaScript; writers read the lookup endpoints behind them. Dell Command Update had 4,995 impressions and 1 click at pos 9: title now leads 'Dell Command Update (DCU)' (check CTR on 30 Dec). **Next targets:** rtx 4060 ti/5060/5070 drivers if Bing shows volume, gtx 1660 drivers (112), intel uhd graphics 600 (73), intel quick sync (109), discrete vs dedicated gpu (231/193), nvidia rtx 1000 ada laptop (14, low), Dell/MSI/HP pages when those sites read.

24 Dec 2026: Bing reported 21 Dec at a new high of 7,353 impressions (48 clicks) and 22 Dec 7,215 / 45; Vercel ~106 search visits. **Per-GPU driver pages work from day 1:** `/gtx-1650-drivers/` 3, `/rtx-3050-drivers/` 2 on their first day, so today adds four more with the biggest Bing driver volumes (`/intel-arc-b580-drivers/` 613, `/rtx-3060-drivers/` 446, `/rtx-5060-drivers/` 427, `/rtx-5070-drivers/` 362). The format: tell the desktop vs notebook entries in NVIDIA's driver search apart, current version 'at the time of writing' from NVIDIA's lookup endpoints and release notes, then install, Game Ready vs Studio, and rollback. **Learned:** `/intel-uhd-graphics-gpu-equivalent/` jumped to 4 search visits and frozen Intel Arc equivalents to 4, so the integrated-graphics equivalents keep compounding; `/how-to-enter-dell-bios/` is sliding (2 vs 6.7/day). Rewrote `/how-to-update-dell-bios/` toward 'dell laptop bios update', which already clicks at pos 3.9 (check CTR on 31 Dec). `/rtx-5070-laptop-gpu-equivalent/` says 8 GB while NVIDIA's laptop page now lists 12 GB or 8 GB GDDR7: fix it as a future rewrite. **Next targets:** rtx 2060 drivers (342), gtx 1050 ti drivers (243), gtx 1660 super drivers (192), gtx 1660 drivers (112), intel arc graphics (932, Core Ultra iGPU, check overlap with frozen /intel-arc-gpu-equivalents/), intel arc pro b70 (520, check Intel ARK), intel arc a750 (451).

25 Dec 2026: ~112 search visits; Bing's latest day 23 Dec 6,868 impressions / 40 clicks. **Equivalents are carrying search today:** frozen `/laptop-gpu-equivalents/` 8, `/intel-iris-xe-gpu-equivalent/` 6 (1.7/day), so `/intel-arc-130v-gpu-equivalent/` joins the integrated-graphics family next to the 140V. **Per-GPU driver pages keep starting well:** 24 Dec's `/rtx-3060-drivers/` and `/rtx-5070-drivers/` drew 3 each on day 1, `/rtx-5060-drivers/` 2; `/intel-arc-b580-drivers/` 0 (Intel driver intent may go to Intel's own site; recheck 28 Dec). Today adds `/rtx-2060-drivers/`, `/gtx-1660-drivers/` and `/gtx-1050-ti-drivers/`. **Learned:** GTX 10 (Pascal), Maxwell and Volta cards now get only quarterly GeForce Security Update drivers (Release 580 branch; NVIDIA says through October 2028), so pages for older cards must use that framing, not Game Ready. A healthy page with a factual error gets a minimal fact fix, title untouched (done for the RTX 5070 Laptop 12 GB version). **Next targets:** gtx 1060/1070/1080 drivers (security-only framing; check Bing volume), rtx 4070/4090/5080/5090 drivers, alienware update (3,186) and alienfx (490) when Dell reads, intel arc pro b70 (520), intel arc a750 (451), intel hd graphics 4000 (97).

26 Dec 2026: ~119 search visits; Bing's latest day 24 Dec 5,162 impressions / 44 clicks (impressions dipped over the holiday, clicks held, CTR 0.85%). **Per-GPU driver pages are now proven:** all 4 of 25 Dec's new pages drew visits on day 1 (/rtx-2060-drivers 3, /intel-arc-130v-gpu-equivalent 3, /gtx-1050-ti-drivers 2, /gtx-1660-drivers 2), as did every driver page before them except /intel-arc-b580-drivers. So today adds the 3 biggest remaining NVIDIA driver queries: gtx 1070 drivers (675), gtx 1060 drivers (533), rtx 3070 drivers (386). The laptop-chip equivalents family keeps compounding (/rtx-5070-laptop-gpu-equivalent 3 search visits after yesterday's memory fix), so /rtx-5090-laptop-gpu-equivalent (394) fills the top of that ladder. **Dell and HP BIOS pages fell hard over Christmas** (dell bios 1 vs 5.6/day); treat it as a holiday dip and don't touch them until a week of data. **Learned:** for Pascal, NVIDIA's lookup still lists an old Studio driver (581.57) if you query with upCRD=1; writers must query Studio with upCRD=1 before saying none exists. Rewrite: /alienware-command-center title now leads with the abbreviation "AWCC" (65 impressions at pos 6.8 for "awcc" alone). **Next targets:** rtx 3080 drivers (251), rtx 5080 drivers (231), gtx 1080 drivers (515, security-only), rtx 4090 drivers (158), rtx 4070 drivers (125), intel arc pro b70 (520), intel arc a750 (451), rtx 4080 laptop (51), intel hd graphics 4000 (97).

27 Dec 2026: ~120 search visits; Bing's latest day 25 Dec 5,427 impressions / 40 clicks. **Title lesson: lead with the abbreviation people type.** The day after /alienware-command-center's title became "Alienware Command Center (AWCC): ..." it drew 9 search visits vs 1.6/day (one day only; confirm with Bing CTR on 2 Jan). Copy this where Bing shows an abbreviation query at pos 4-10 with 0 clicks. **Driver pages:** day-1 visits are smaller now (/rtx-3070-drivers 3, /gtx-1070-drivers 1, /gtx-1060-drivers 0); the RTX ones keep pulling, the Pascal security-only ones less so, so after today's /gtx-1080-drivers stop adding GTX 10 driver pages and favour RTX 30/40/50. **Apple M-series equivalents** jumped (6 vs 2.1/day) but Bing shows ~0 volume per M-chip query, so no per-chip pages yet. Rewrite today: /nvidia-control-panel title leads with "NVIDIA Control Panel Download" (13,814 Bing searches for that phrase; page was 0.2% CTR). **Next targets:** rtx 3060 ti drivers (124), rtx 4070 drivers (125), rtx 4090 drivers (158), rtx 3090 drivers (92), intel arc a770 (320), intel arc pro b70 (520), awcc download (291; check overlap with /alienware-command-center first).

28 Dec 2026: ~120 search visits; Bing's latest day 26 Dec 5,217 impressions / 49 clicks (0.94% CTR, best since 21 Dec). **Title rewrites that match the searcher's exact wording are working fast:** /alienware-command-center held 9 search visits for a second day (was 1.6-2.7/day) after adding "(AWCC)"; /nvidia-control-panel went 5 vs 3.4/day on day 1 after leading with "Download". Rule: when Bing shows a high-impression variant (abbreviation, plural, "download") at pos 4-10 with few clicks, lead the title with that exact variant. Today applies it to /dell-update ("Dell Updates:", 3,934 impressions for the plural). **Driver pages:** RTX ones keep getting 2-3 visits on day 1 (rtx-5080-drivers 3); GTX 1080 got 2. The driver ladder is nearly complete after today (RTX 4090, 4070, 3060 Ti). **Next targets:** rtx 3090 drivers (92), rtx 4080 drivers (check), rtx 5070 ti / 5060 ti drivers (check volume), intel arc pro b70 (520), intel arc a580 (check), apple m4 gpu equivalent (watch Bing volume as /apple-m-series keeps rising), and abbreviation/plural title fixes: dell supportassist (209 impr, 0 clicks), dell command (149), nvidia app (232, 0 clicks).

29 Dec 2026: ~124 search visits; Bing's latest day 27 Dec 5,130 impressions / 41 clicks. **Exact-wording title rewrites keep paying:** /alienware-command-center 10 search visits (third day running at 9-10 vs 1.6/day before "(AWCC)"), /dell-update 5 vs 2.6 on day 1 after "Dell Updates:", /nvidia-control-panel holding 4-5. **Laptop and integrated-graphics equivalents are the strongest new-page format:** /rtx-5060-laptop-gpu-equivalent jumped to 6 (1.0/day), so today adds /radeon-680m, /radeon-890m and /rtx-4080-laptop. RTX driver pages steady at ~2 visits each on day 1. **Sourcing note:** amd.com returns 503 to fetches; ir.amd.com press releases (launch spec tables) and Lenovo PSREF sheets are readable official sources for which chip has which Radeon iGPU. **Next targets:** radeon 660m (88), radeon 880m (60), radeon 760m (47), rtx 5070 ti laptop (99; check the existing /rtx-5070-ti-laptop page targets it), gtx 1650 laptop (50), rtx 3070 laptop (29), rtx 3060 laptop gpu (21), intel arc pro b70 (520), and more exact-wording title fixes as Bing shows them (check AWCC/NVCP/Dell Update CTR in Bing on 2-4 Jan).

30 Dec 2026: quieter day, ~94 search visits (Bing still lags; latest 28 Dec 6,101 impressions / 45 clicks, the best impression day this month). **Exact-wording retitles still lead:** /dell-update 8 (day 2, avg 2.9), /alienware-command-center 9 (fourth day high), /nvidia-control-panel 3–4. **Laptop/iGPU equivalents keep pulling a steady 2–4 each** (/intel-iris-xe-gpu-equivalent 4, /laptop-gpu-equivalents 4, rtx-5050/5060/5070 laptop 2 each); all five 29 Dec pages drew 2 visitors on day 1. Today: 5 more equivalents for chips Bing searches by bare name (rtx a1000 556, rtx 2050 244, mx450 200, radeon 660m 88, rtx 3060 laptop 65). Bare-chip-name queries ("mx450", "rtx 2050") have more volume than "<chip> equivalent" phrasing: keep the query in the title's first words. Sourcing note: NVIDIA no longer hosts spec pages for the MX450 or RTX 2050 (en-US redirects; nvidia.cn MX pages still live); when NVIDIA has no spec page, attribute numbers to Notebookcheck or leave them out. Next: radeon 880m (60), radeon 760m (47), gtx 1650 laptop (50), mx550 (56), rtx a2000 laptop (26), intel arc pro b70 (520); check AWCC/NVCP/Dell Update Bing CTR on 2–4 Jan.

31 Dec 2026: ~107 search visits; Bing latest 29 Dec 6,066 impressions / 40 clicks. **The all-brand /boot-menu-key/ table hit 5 search visits (avg 1.4)** and Bing shows big brand-specific demand (hp 663, lenovo 660, dell 632, asus/msi 261 each), so today adds HP, Lenovo and ASUS boot-menu-key pages next to the enter-BIOS pages that are the site's backbone. The series regex now matches `<brand>-boot-menu-key`. Laptop/iGPU equivalents still steady (/laptop-gpu-equivalents/ 7); added Radeon 880M and MX550. AWCC fell back to 2 after four 9–10 days: one day, watch before reacting. Sourcing: Dell support (kbdoc, manuals, dl.dell.com) is 403 to WebFetch and curl for the third time, so skip Dell-sourced pages until a run confirms a Dell page reads; Lenovo support articles are 403 but Lenovo user guides on download.lenovo.com read fine with curl; HP manuals on kaas.hpcloud.hp.com/pdf-public and h10032.www1.hp.com read with curl; ASUS FAQs and dlcdnets.asus.com manuals read fine. Next: msi boot menu key (261; MSI site often 403, check first), acer boot menu key (126), radeon 760m, gtx 1650 laptop, intel arc pro b70; Bing CTR check for AWCC/NVCP/Dell Update on 2–4 Jan.

1 Jan 2027: ~115 search visits; Bing latest 30 Dec 5,235 impressions / 40 clicks. **Brand boot-menu-key pages work on day 1:** /hp-boot-menu-key/ 5 visitors (2 from search), /asus-boot-menu-key/ 4, /lenovo-boot-menu-key/ 2 — faster than any equivalents page this month. BIOS how-tos carried the day (asrock/gigabyte BIOS update, msi enter BIOS). Added MSI and Acer boot-menu keys and the missing Lenovo enter-BIOS page ("lenovo bios key" 1,742 — a gap that should have been spotted earlier: check every brand in the enter/update/boot-key grid for a missing cell before chasing new formats). Sourcing that reads with plain curl: Lenovo guides on download.lenovo.com; MSI manual PDFs on download(-2).msi.com and ccc.msi.com answers (msi.com FAQ 403); Acer manuals and Lifecycle Extension Guides on global-download.acer.com (community.acer.com 403); Intel ARK and intel.com product pages. Never cite a document footed "NDA", even if publicly linked. Next: grid gaps — acer bios key as its own page? (316, now a section), how-to-update-acer-bios, gigabyte/asrock boot menu keys are tiny (46/13, skip); samsung/toshiba have no Bing volume. GPU: radeon 760m (114), rtx 4070 laptop exists; intel arc pro b60/b50 if Bing shows volume. Check AWCC/NVCP/Dell Update Bing CTR on 2–4 Jan; /dell-update fell to 0 today.

2 Jan 2027: holiday-low ~86 search visits; Bing latest 31 Dec 4,416 impressions / 25 clicks. **BIOS pages keep earning on day 1:** /how-to-enter-lenovo-bios/ 4, /acer-boot-menu-key/ 3, /msi-boot-menu-key/ 3; /how-to-enter-dell-bios/ 4 (avg 1.1). The enter/update-BIOS grid is now complete for Acer, ASUS, ASRock, Dell, Gigabyte, HP, Lenovo, MSI; boot-menu keys exist for HP, Lenovo, ASUS, MSI, Acer (Dell blocked). /amd-cleanup-utility/ jumped to 5, and Bing shows huge AMD driver demand (rx 580 drivers 2,472, rx 9070 xt 654, rx 570 619, rx 6600 578, rx 7600 528, rx 5700 xt 367), but amd.com answered nothing (503) all run, so both Radeon driver pages were dropped; try again only after a quick WebFetch of one amd.com support page succeeds. NVIDIA per-card driver pages remain the reliable driver format (NVIDIA lookup + release-notes PDFs read with curl): added GTX 970 (Maxwell, security-only like Pascal, no Studio driver) and RTX 2070. Keep version numbers out of titles. Intel Arc Pro B70 (1,053 searches) drew 0 on day 1 — workstation cards are slow starters (A1000 also 0). Next: Radeon driver pages when amd.com answers (rx 580 first); NVIDIA: rtx 2080 drivers (182), rtx 2060 super drivers (138); equivalents: none urgent. Bing CTR check for AWCC/NVCP/Dell Update: repeat with a 7-day window once Bing reports past 2 Jan.

## Double down (what the daily run writes)

1. **Equivalents charts.** Every new run should include at least 3. Next targets: per-device single pages
   (ROG Ally / Legion Go / MSI Claw GPU equivalent, Switch 2 GPU equivalent, Xbox Series S, PS4 / PS4 Pro),
   per-generation charts (NVIDIA old GPU equivalents, Radeon RX 7000 equivalents, mobile RTX 50 equivalents,
   Intel iGPU equivalents, Snapdragon X GPU equivalent), CPU charts (Ryzen vs Intel by generation, laptop
   CPU series). Format: copy `amd-vs-nvidia-gpu-equivalents` (chart first, one "What is the X equivalent?" H2
   per row family, reverse lookup table at the end).
2. **Brand how-tos and fixes, one brand at a time across the same task.** BIOS update / enter BIOS / RGB
   software already work for ASRock, Gigabyte, ASUS, MSI. Next: the same task for the brands not done yet
   (Biostar, NZXT, EVGA, Colorful), then new tasks for all four big brands: how to reset <brand> BIOS /
   clear CMOS, how to enable XMP/EXPO on <brand>, <brand> boot menu key, how to flash <brand> BIOS without
   CPU (BIOS Flashback), <brand> motherboard software (Armoury Crate, MSI Center, Gigabyte Control Center,
   ASRock Motherboard Utility). NVIDIA/AMD software fixes like the overlay page: turn off AMD overlay, NVIDIA
   app vs GeForce Experience, fix "NVIDIA installer failed", GPU fans not spinning.
3. **Comparisons only when Bing shows the exact pair.** A comparison is written only if the Bing query report
   has impressions for that exact "X vs Y" (either order) or a Vercel search landing on a page naming both.
   No sibling-guessing.

## Stop (rules so these mistakes are not repeated)

- **R1. No new "best GPU for <CPU>" pages.** 31 pages, 2 search visitors in 30 days; the older ones sit at
  Bing position 5-8 with 0 clicks (`/best-gpu-for-ryzen-5-5600/` 40 impr 0 clicks, `7800x3d` 23 / 0,
  `7700x` 18 / 0). "Bing still shows the old URL" is **not** enough reason to rebuild one: the step-2
  opportunity list in the skill is for other formats only. Revisit only if, after 14 days, 3+ of the
  existing pages each get 5+ search visitors.
- **R2. No new "best PSU / cooler / RAM / motherboard for <part>" buyer guides.** 18 pages, ~1 visitor.
  Same revisit test as R1.
- **R3. No batch of sibling comparisons.** 25 Nov added 16 pairs from guesses; the 30-day data shows 2 pairs
  get most compare traffic and ~45 pairs get 0-1 visitors. Max 2 comparisons per run, each backed by an
  exact-pair query (see Double down 3).
- **R4. A page type needs 14 days and 5+ live pages before it is called a winner.** Do not clone a format
  off one click (the 22 Nov GPU-for-CPU push copied a single click on the i5-11400F page into 20+ pages).
- **R5. Fix CTR before adding pages that compete.** Pages with 300+ Bing impressions and CTR under 1% get a
  title and description rewrite first (answer + number in the description, the exact query first in the
  title): `/console-gpu-equivalents` 814 impr 0 clicks, `/how-to-turn-off-nvidia-overlay` 597 / 0,
  `/asrock-polychrome-rgb-software` 1,051 / 6, `/amd-vs-nvidia-gpu-equivalents` 359. Max 3 rewrites per run,
  then wait 7 days for the next data.
- **R6. Off-topic never.** The old dehumidifier `/best/` and `/guides/` URLs are 410'd and still collect a
  handful of Bing clicks; do not bring any of them back. PC hardware only.
- **R7. Ignore Google.** Do not spend a run on Google-only keyword lists (Semrush volumes are a Google
  measure); a target needs a Bing query, a Vercel landing on a sibling, or a proven format above.
