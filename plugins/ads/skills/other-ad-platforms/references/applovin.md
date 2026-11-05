# AppLovin (AppLovin Ads, web and e-commerce)

As of 5 Nov 2026. AppLovin help pages show no date; they were read 5 Nov 2026 (they moved from support.axon.ai to support.applovin.com). URLs in `sources.md`. "Unverified" means seen only in a search summary.

**Status: new for e-commerce and not independently proven.** The self-serve web platform launched referral-only on 1 Oct 2025 and opened to all advertisers in late June or early July 2026 (sources give 22 to 23 Jun, 29 to 30 Jun or 2 Jul). In late June 2026 it was renamed "AppLovin Ads"; "Axon" is now the name of the recommendation engine only. View-through reporting was added in mid-2026 or later (exact date not found). No neutral study across brands measures its incrementality.

## Who it works for

- AppLovin's CEO says the e-commerce focus is mainly DTC and Shopify merchants, not giant brands (AdExchanger, Feb 2026).
- Smart Marketer (practitioner): works best as a diversification channel for brands already strong on Meta.
- Optimization window by product: D0 for short decision cycles; D7 for higher-AOV products, because "Day 7 optimization captures conversions that happen over a longer window" (AppLovin).
- Bid type by business model (practitioner): ROAS for varied AOV and larger catalogs; cost per purchase for subscription-style offers with few SKUs; D0 for impulse buys.
- Countries: no official list found. AppLovin's launch checklist advises "targeting all available regions outside of Western Europe" and grouping countries in one campaign, without saying why. A store selling mainly in Western Europe should check reach before testing.

## Budget and time

- No published minimum budget. The checklist says budgets should produce "a meaningful volume of actions for your campaign type", and to raise budget once KPIs are met.
- One agency suggests $500 to $2,000 a week and 50+ conversions a week as practical guidance, not a requirement.
- No published learning threshold for web campaigns. AppLovin's measurement team requires campaigns to be "out of the learning phase and delivering steadily" before an incrementality test.
- A $5K ad credit for qualifying new campaigns was reported in Oct 2026; terms not verified.

## Campaign setup

- Goals: CPL, CPP (cost per purchase) and ROAS, each with a target. No "no target" option was found in the docs.
- Optimization window D0 or D7. It only tells the model what to prioritize; it doesn't limit reporting windows.
- Audience strategies for CPP and ROAS: **Universal** (new and returning count equally), **Prospecting** (new customers only), **Discovery** (purchases from people who never visited the site). They can run together. Prospecting and Discovery need the Shopify app connection or an upload of "all available historical purchase data".
- Group several countries into one campaign so signal is shared.
- Dynamic catalog: sync the catalog in Catalogs Manager, then switch it on across campaigns.
- Practitioners: add a new asset to a **cloned** creative set, not the live one, to avoid disturbing learning; don't set ROAS targets too aggressively at launch.

## Tracking

- Shopify stores install the AppLovin app ("automates pixel setup, catalog sync, and purchase tracking"); others install the pixel through Google Tag Manager. Validate with Pixel Helper. Connect the Conversion API "for a stronger optimization signal". Append UTMs.
- Click IDs: `aleid` and `alart` are added to the landing URL on every click. Redirects are "the most common cause of dropped tracking parameters"; the symptom is "an extremely high bounce rate and near-zero downfunnel event conversions despite a normal click-through-rate".
- The pixel keeps `aleid` in the `_axeid` cookie. Without the pixel, store it server-side as `_axeid` with a one-year expiry. CAPI requires `aleid` "if present in the URL".
- Conversion API: batches of at most 100 events, and "Any invalid event fails the batch". Requires client IP, user agent and `esi`, plus at least one identifier. Events from non-public IPs or localhost are ignored.
- Dedup: `dedupe_id` (not `aleid`), sent from pixel and server. Events with the same ID are merged if they arrive "thirty seconds apart" or less; a later duplicate arriving more than 5 minutes after the first is dropped. The docs don't say what happens in between. Use the order ID.
- Tracking URL macros stop at creative set level (no ad ID macro), so UTM-based store attribution stops there. AppLovin's own Web Reporting API has an `ad_id` column, so its own revenue can be split by ad.
- Reporting API: 90-day request window, all data in UTC, hour-level data only for the last 30 days.

## Attribution and reporting

- "Attribution reporting" setting with two modes: "Clicks" and "Clicks and views" ("counts transactions that happened after a click, or within one day of viewing an ad"). **Switching mode recalculates reporting, including history.** It changes reporting only, not optimization or billing. Which mode is the default is not documented.
- Windows: D0 = 24 hours after the engagement (a click, or a 1-day view in "Clicks and views" mode). D7 = 192 hours after a click; views don't count in D7. D14 and D28 exist for many metrics.
- AppLovin's own blog of 16 Jun 2026 still said reporting "captures click-through attribution only", so view-through reporting is new.
- No public number for how much reported revenue is view-through. No AppLovin definition of "engaged view" was found. Whether a tap on an interactive end card counts as a click for e-commerce is not documented.
- New-customer columns (`nc_d0_*`, `nc_d7_*`) exist in the reporting API.

## Over- or under-reporting: both sides

- **AppLovin's view (under):** in-platform reporting "does not capture all conversions AppLovin ads may have influenced". AppLovin says the gap between in-platform ROAS and geo-holdout iROAS "has more than doubled over the past year" (no absolute values). It quotes Fospha (last click captures 31% of AppLovin's impact) and Prescient (about 50% of AppLovin's modeled value is halo, nearly half of that on Amazon). Vendor numbers quoted by the platform.
- Practitioners: Smart Marketer calls reporting "click-based and conservative", often lower than third-party tools.
- **Critics' view (over, retargeting):** short-seller reports in 2025 estimated from five Shopify brands that about 52% of AppLovin e-commerce conversions were retargeting and incrementality was 25 to 35%, counting only first-click purchases as incremental. AppLovin called the claims "false and misleading". An agency counter-argument (which disclosed a small stock position) says first touch isn't the same as incremental, only holdouts measure it, and the real weakness is limited audience exclusions.
- Independent single-brand results are mixed. **No neutral study was found.** Every number above has a stake behind it.

## Creative

- Each creative set needs at least one video and at least one interactive or image, up to 10 of each. Put CTA text in brand settings, not in images. AppLovin says users see about eight creatives before converting, so variety matters.
- Video: the skip delay is at least 5 seconds, so state the value early; upload videos of 30 seconds or longer because rewarded inventory gives "at least 35 seconds of guaranteed attention"; add subtitles.
- Disagreement: one agency citing AppLovin holiday benchmarks says 15-second videos did better than 30s+. Test both.
- Practitioner notes: an interactive end card can drive "sometimes up to half" of CTR; lead with promos, benefits and social proof. Agency benchmarks claim HTML end cards and weekly refreshes lift ROAS (not independently verified).

## Judging it fairly

- AppLovin recommends four sources together: in-platform reporting, MTA, MMM and incrementality tests, and says a mismatch with a third-party tool "doesn't necessarily indicate a tracking issue".
- AppLovin-run geo holdouts: campaigns out of learning first; holdouts typically 20 to 50% of the geo footprint; designed for at least 90% power with a readiness check; for smaller brands it calculates a minimum daily budget (no figure published).
- Align windows: D7 is click-only, D0 can include 1-day views.
- Separate retargeting: use Prospecting or Discovery and the new-customer columns.
- A store-only holdout misses the Amazon part of any halo.

## Common mistakes

- Redirects that strip `aleid`/`alart`.
- Pixel and server sending different `dedupe_id` values, or a server event more than 5 minutes late.
- CAPI events from private IPs or localhost; one bad event failing a batch of 100.
- Flipping the attribution mode without noticing it rewrites history.
- Comparing UTC API days with store-time-zone days.
- Treating it as "Meta 2.0": copying Meta metrics, long funnels, a hidden offer, new creative added to a live set.
- Aggressive ROAS targets at launch; no baseline; no creative plan.
- Many small single-country campaigns instead of grouped countries.
- Prospecting or Discovery without connecting Shopify or uploading purchase history.
