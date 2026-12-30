# Other platforms audit checklist

As of 5 Nov 2026. The detailed rules, with the platform's own numbers, live in the other-ad-platforms skill. URLs in `sources.md`. "Unverified" means seen only in a search summary.

## Default attribution, to align before judging

| Platform | Default click | Default view | Views inside the main number? |
|---|---|---|---|
| TikTok (web) | 7 days (search excerpt) | 1 day; engaged view-through (6-second view) is an option, its default not documented | Yes, EVTA counts in Conversions when on; split with custom columns |
| Pinterest | 30 days | 1 day | Yes (one connector notice says 7/1; Pinterest's page says 30/1) |
| Snapchat | 28 days | 1 day, plus 2 days for 5-second engaged views | Yes; Ads Manager reportedly dates by impression time (unverified) |
| AppLovin | D7, clicks only | 1 day in "Clicks and views" mode | Depends on mode; switching rewrites history |
| Microsoft | 30 days, last click | Optional | No; under "View-through conversions" and "All conversions" |
| Reddit | 28 days | 1 day on the recommended setting | Yes on that setting |
| ChatGPT ads | 30 days | 1 day | No, reported separately |

Read every platform on 7-day click with views split out, on store-time-zone days, before comparing.

## Per platform

**TikTok**
- Pixel plus Events API with a shared `event_id` (48-hour dedup). Shopify app on Enhanced or Maximum, not Standard (unverified).
- Attribution window locked once the ad group is published.
- Smart+ is on by default for web Sales and serves on TikTok Ad Network (formerly Pangle) by default. Check clicks by placement against store sessions.
- Budget floors: campaign over $50 a day, ad group over $20. Rule of thumb: ad group daily budget about 10x target CPA. Budget changes no more often than every 2 days, at most +40% in learning, +30% after.
- GMV Max: ROI includes organic traffic and can inflate reported ROI; keep an ROI setting at least 3 days; low spend usually means the ROI target is too high (unverified, search excerpt). GMV Max spend may need pulling from its own report.

**Pinterest**
- Tag plus Conversions API with `event_id` (order number for purchases). Shopify app not on top of a hand-added tag. Product IDs in events match the catalog.
- Sales or Leads optimization with fewer than about 50 conversions a week (Pinterest suggests Consideration first). Performance+ daily budget under 5x the cost-per-result goal.
- Changes during Learning (about two weeks).

**Snapchat**
- Pixel `client_dedup_id` equals CAPI `event_id` exactly (unverified detail). Dynamic ads item IDs above 80% catalog match (unverified).
- $5 a day ad sets expected to optimize; edits in the first 4 days (Snap's e-commerce guide); 28/1 optimization window when Snap's e-commerce guide points to 7/0.
- Minimum ROAS bidding retired 10 Feb 2025.

**AppLovin** (web self-serve open to all since mid-2026; unproven)
- Redirects stripping `aleid`/`alart` (symptom: normal CTR, near-zero conversions). Same `dedupe_id` from pixel and server.
- Which attribution mode is selected, and whether anyone switched it (it rewrites history).
- Reporting API in UTC.
- Retargeting share: use Prospecting or Discovery strategies and new-customer columns; critics estimated about 52% retargeting (disputed by AppLovin).
- AppLovin's launch checklist steers targeting to regions outside Western Europe.

**Microsoft Advertising**
- Channel app UET tag plus a hand-added UET tag (double counting). CAPI and UET without a shared `eventId`.
- Refunds stay counted unless retracted with a `transactionId`.
- Search campaigns on Audience Network (eligible by default); search partners per ad group.
- Auto-applied recommendations and scheduled Google imports (a forum case saw paused campaigns turned back on).
- Brand search claiming orders other channels started under 30-day last click.

**Reddit**
- Pixel plus CAPI with dedup on conversion ID and event name (unverified); CAPI events within 7 days.
- Budget too small for about 20 optimization events; bid or budget changes over 20% during learning.
- Cost cap for Sales ends 10 Feb 2027.

**ChatGPT ads** (beta since 5 May 2026; unproven)
- `oppref` captured and sent with server events; pixel `event_id` equals API `id`; value in minor units.
- Creative enhancements on by default from 30 Oct 2026 (self-serve and BPO accounts): can rewrite copy and change the landing URL.
- Judged on click-through only, on 7-day click.

## Off-store effects

Vendor studies found part of the effect lands off the web store for TikTok, Pinterest and AppLovin (Amazon, physical retail). A test that only reads web store orders misses it. Mark findings on these platforms "medium" or "low" confidence unless a holdout has been run.
