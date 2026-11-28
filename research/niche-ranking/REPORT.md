# New-site niche ranking: PARTIAL, blocked on Bing keyword data

_Run 28 Nov 2026. Read-only research; no site page was changed._

## Status

| Step | State |
|---|---|
| 1. Bing volume per niche | **Blocked.** The Bing Webmaster API refused `GetKeyword`, `GetRelatedKeywords` and `GetKeywordStats` with `{"ErrorCode":4,"Message":"ERROR!!! ThrottleUser"}` (HTTP 400) on the first call. Both the `apikey` key and `BINGAPIKEY2` (a separate account) got the same error. Retries every 5 min from 22:01 to 22:16 UTC and later all failed. Non-keyword methods (`GetUserSites`) work on both keys, so the keys are valid. The keyword-research tool has its own quota, and it is exhausted or throttled for this caller. Per the brief, the run stopped there. **No Bing numbers are estimated or filled in below.** |
| 2. Amazon prices + fit | Done: 14 niches × 3 queries × 10 relevant items, Creators API only (`amazon/*.json`). |
| 3. Earnings score | The EPC, category and overlap parts are done. Volume-based $/mo, depth and seasonality wait on step 1. |
| 4. Ranked table, top 3, topic maps, domains | Waits on step 1. A ranking without volume would just be a price/EPC ranking, so no top 3 is named yet. |

To finish, once Bing's keyword quota resets:

```bash
node research/niche-ranking/bing-keywords.mjs   # fetches bing/{niche}.json, writes bing-summary.json
node research/niche-ranking/score.mjs           # prints the full ranked table, writes scores.json
```

`bing-keywords.mjs` already uses 1 request/second, backs off on 429/ThrottleUser, fails over to `BINGAPIKEY2`, redacts both keys from all output, and stops with a message if every key is refused.

## What we know without Bing

Sorted by overlap with thehonestreviewers.com (fewest first). "EPC" is our Nov 28 Associates earnings per Amazon click for the plurality category. "Blended" is the item-weighted EPC across the categories the 30 items actually sit in.

| Niche | Median price (p25–p75) | Sold by Amazon | In Prime-filtered top 10 | Amazon category (plurality) | EPC | Blended EPC | THR pages |
|---|---|---:|---:|---|---:|---:|---:|
| Espresso / coffee | $165 ($77–$495) | 63% | 97% | Kitchen & Dining | 19¢ | 19¢ | 1 |
| Mini-split / heat pumps | $827 ($581–$1,000) | 3% | 43% | Home | 25¢ | 25¢ | 2 |
| Home gym (no treadmills) | $220 ($118–$299) | 30% | 50% | Sports & Fitness | 5¢ | 5¢ | 2 |
| Smart home security | $76 ($39–$127) | 37% | 97% | Home Improvement ⚑ | 9¢ | 10¢ | 3 |
| Robot vacuums & mops | $240 ($200–$260) | 33% | 90% | Home | 25¢ | 24¢ | 7 |
| Standby generators (parent comparison) | $5,773 ($1,649–$6,506) | 83% | 50% | Patio, Lawn & Garden | 8¢ | 9¢ | 8 |
| Water filters & softeners | $97 ($28–$275) | 60% | 93% | Home Improvement | 9¢ | 12¢ | 15 |
| Air purifiers | $81 ($60–$123) | 50% | 97% | Home | 25¢ | 18¢ | 15 |
| Zero-turn / robot / riding mowers | $3,149 ($1,413–$4,474) | 40% | 47% | Patio, Lawn & Garden | 8¢ | 8¢ | 16 |
| Battery outdoor power | $122 ($71–$240) | 50% | 83% | Patio, Lawn & Garden | 8¢ | 8¢ | 26 |
| Water heaters | $263 ($180–$806) | 30% | 57% | Home Improvement | 9¢ | 10¢ | 34 |
| Pressure washers | $153 ($102–$267) | 43% | 73% | Patio, Lawn & Garden | 8¢ | 9¢ | 34 |
| Portable power stations | $515 ($289–$879) | 7% | 23% | Patio, Lawn & Garden | 8¢ | 7¢ | 36 |
| Dehumidifiers | $252 ($190–$358) | 13% | 83% | Home | 25¢ | 25¢ | 38 |

⚑ Smart security splits almost evenly: 14 items in Home Improvement and 13 in Electronics › Camera & Photo. We have no EPC for Camera & Photo, so for those items the blended figure uses the $0.10 fallback.

### Early read (not picks, because volume decides)

- **Ruled out on overlap, whatever the volume.** Dehumidifiers (38 THR pages), power stations (36), water heaters (34), pressure washers (34) and battery outdoor (26) are already built out on thehonestreviewers.com. A new site would compete with it. Mowers (16), water filters (15) and air purifiers (15) are borderline.
- **Strongest economics with little overlap:** robot vacuums (25¢ EPC, $240 median, 7 THR pages) and espresso (19¢, 1 THR page, 63% sold by Amazon, the highest of any niche).
- **Mini-splits** have the best EPC × price on paper. But only 3% of items are sold by Amazon, and the category is dominated by installers and HVAC dealers (see caveats).
- **Home gym** is weak on earnings: Sports & Fitness pays 5¢ per click, about a fifth of Home.

## Method (as briefed)

- **Bing:** `GetKeyword` + `GetRelatedKeywords` (q, country=`us`, language=`en-US`, today−90d … today) and `GetKeywordStats` (q, country, language) per seed. Signatures were checked against Microsoft Learn's IWebmasterApi reference.
  - Related keywords are kept if they show buyer or info intent (best / review / vs / cost / price / how to / for {use} / a brand name). Navigational, login, support, retailer and jobs queries are dropped. Treadmill queries are dropped from home gym.
  - Period impressions ÷ 2.96 gives impressions per month.
  - Seasonality = peak month ÷ lowest month over the last 12 full months of `GetKeywordStats`, summed across seeds.
- **Amazon:** Creators API `searchItems`, up to 3 pages per query until 10 items have titles that match the product noun. Price is the buy-box listing price.
  - "Sold by Amazon" means the buy-box merchant is Amazon.com.
  - The API has no per-item Prime flag. The Prime column is the share of our 10 items that also come back when the same search is filtered with `deliveryFlags=["Prime"]`, which makes it a lower bound.
- **Earnings:**
  - addressable clicks = Σ impressions × 9%
  - Amazon clicks = addressable clicks × 0.35
  - expected $/mo = Amazon clicks × EPC
  - Price-adjusted $/mo = expected × (niche median ÷ the median of all sampled items in the same category). Our Associates data has no per-category price, so this sample's category median stands in for it.
- **Overlap:** URL-pattern match against the 1,075 URLs in thehonestreviewers.com's sitemap (`thehonestreviewers-overlap.json`).

## Caveats

- **Visitor → Amazon click rate.** The 0.35 figure is the brief's assumption. This repo has no outbound-click event (no `track()` calls in `src/`) and no stored Associates click data, so there is no measured rate to replace it.
- **Category mapping is inferred** from browse-node roots. The Associates report groups by product group, which usually but not always follows the browse root. The biggest risk: dehumidifiers, mini-splits and air purifiers sit under Home & Kitchen › Heating, Cooling & Air Quality. If Associates books them as Major Appliances (97 clicks, 0 orders for us), their EPC is $0, not $0.25.
- **Amazon isn't the main seller:**
  - Mini-splits: 3% sold by Amazon; buyers go to HVAC installers and dealers.
  - Water heaters: installed by plumbers; cost-guide traffic converts to quotes, not Amazon orders.
  - Standby generators: dealer-installed; Amazon prices are units only.
  - Power stations: 7% sold by Amazon, and brands sell direct (Jackery, EcoFlow, Bluetti).
  - Zero-turn and riding mowers: dealer channel; Amazon listings are mostly third-party.
- **Mower prices are skewed by mix:** robot mowers sit at $1–2k and zero-turns at $3–5k on Amazon, so the median spans two different products.
- **YMYL / claims that need sources:**
  - Water filters: contaminant-reduction claims must cite NSF/ANSI 42, 53, 58, 401 or P473 certifications, checked in the NSF listings, not on the box.
  - Air purifiers: CADR from AHAM; no health claims about allergies or asthma without a source.
  - Dehumidifiers and air purifiers "for mold": no remediation claims; point to EPA guidance.
  - Generators and power stations: CO and indoor-use safety.

## Files

- `bing-keywords.mjs`: step 1 (ready; blocked by the API).
- `amazon-prices.mjs` → `amazon/{niche}.json`: step 2.
- `overlap.mjs` → `thehonestreviewers-overlap.json`.
- `score.mjs` → `scores.json`: step 3 and the ranked table.
