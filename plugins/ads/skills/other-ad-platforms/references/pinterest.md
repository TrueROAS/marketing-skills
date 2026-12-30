# Pinterest

As of 5 Nov 2026. Pinterest help pages show no "last updated" date; they were read 5 Nov 2026. URLs in `sources.md`. "Unverified" means seen only in a search summary. Most performance numbers here are Pinterest's own data.

## Who it works for

- Scale: 661 million monthly active users in Q3 2026, up 10% year on year; US and Canada revenue up 14%, Europe flat (Pinterest earnings release, 29 Oct 2026).
- Slow, planned buying: Pinterest says "75% of Pinterest conversions happen a week after ad exposure" (own research, 2022). That favors considered purchases over impulse buys.
- Catalog depth: Pinterest recommends at least 500 SKUs per ad group and says ad groups under 100 SKUs show 13.6% lower ROAS (Pinterest data, Jun 2026).
- Categories and price points: no Pinterest doc names best-fit categories or price bands. "Home, fashion, beauty, food" is common belief, not a sourced fact.
- Pinterest says campaigns running six months or more see about 25% higher ROAS and those under three months 5 to 16% lower (own data).

## Budget, volume and time

- No general minimum daily budget. For Performance+, the daily budget "should be at least 5x your cost per result goal".
- Bid floors instead: minimum bids vary by campaign type and country (example: $0.10 minimum CPC in US, UK, Canada).
- Leads and Sales campaigns "perform best with 50+ conversion events per week". Below that, Pinterest suggests starting with Consideration. An older page says 50 to 200 a week (unverified, weight it lower).
- The Learning indicator takes "on average two weeks". Quick create campaigns should run at least 10 days (unverified).
- Evaluate "weekly or monthly rather than daily". The shopping checklist says judge on 30 to 90 day trends.
- A/B test tool: at least 14 days, up to 2 months, with a minimum budget per cell; below it results are "directional only" (unverified).

## Campaign types and bidding

- **Performance+** is a toggle on Consideration, Leads and Sales, not a campaign type. With a catalog it uses "All Products" (no product group picker) and can auto-build Collections and Shopping ads from product Pins. One ad group is created automatically; extra ad groups for customer lists and catalog focus on prospecting, and "no inclusion audiences can be added".
- Performance+ budgets: Lifetime or Average Daily only; scale "20-30% based on performance".
- Pacing: a daily budget is averaged over a Sunday to Saturday week; Pinterest tries not to exceed 125% of daily budget in one day; under Performance+ spend flexes 25% a day over a rolling 7-day average (unverified).
- Bid strategies:
  - Performance+ bidding (automatic): default for all objectives; spends the full budget.
  - Custom bid: a maximum CPC, or a target average cost per action for conversion objectives.
  - Performance+ ROAS bidding: Sales and Leads only, "currently only supported for CHECKOUT events", needs valid checkout values via tag or CAPI. No minimum volume stated; Pinterest recommends high checkout volume and varied prices. Pinterest's blog cites a beta with a median 10% higher ROAS (own number, unverified).
- Keep product groups large. Pinterest warns against splitting SKUs into many small groups.

## Learning

- "No set time horizon"; ends when "conversion events have stabilized"; no conversion count given.
- "If you make changes to your campaign while it's in Learning mode, it might reset and take longer." Pinterest doesn't list which edits.
- Performance+: don't change ads or budgets while the Learning indicator shows (about two weeks).

## Tracking

- Pinterest tells Performance+ advertisers to use both the Conversions API and the tag. Pinterest's data: CAPI plus tag vs tag only gave 9.0% better average CPA and 23.7% more attributed conversions (own data).
- Dedup: `event_id` is the key; duplicates only when the same `event_id` arrives from tag and API; Pinterest keeps the first and removes duplicates within 48 hours; use the order number for purchases; `event_name` must match; offline events can't be deduplicated (unverified).
- Ads Manager has a Deduplication page under Events Overview showing `event_id` coverage per event type (unverified).
- Event Quality Score has three parts: customer information, event insights (product metadata) and overlap (tag and CAPI dedup). Email and External ID are high-priority keys. No numeric target published (unverified).
- CAPI minimum per event: hashed email, hashed mobile ad ID, or client IP plus user agent (unverified).
- Product IDs in events must match catalog IDs. Track add-to-cart and checkout, not only visits.
- Shopify: the Pinterest app sets up the tag and CAPI, connects the feed and creates Product Pins; daily catalog refresh; one store to one Pinterest business account; remove any hand-added tag first (unverified). Whether it turns on enhanced match by default is not confirmed.

## Attribution

- Default: Pinterest's Conversion insights page says that with no window selected it shows "1-day view and 30-day click". A reporting-connector notice says Pinterest moved to 7-day click, 1-day view (unverified). Treat 30/1 as the default and check the account.
- On 1 Apr 2025 Pinterest removed the "engagement" part of attribution windows (saves, closeups), leaving click and view. New options "60 d click + 7 d view" and "60 d click + 1 d view" were added (reporting connector notice).
- Offline conversions: any mix of 1, 7, 30 and 60 days (unverified).
- Conversion insights uses last touch including organic Pins, so it won't equal the ad account totals.
- Pinterest said in 2022 that "up to 95% of conversions captured by the Pinterest Tag are based on views" (own research). Most of the platform number can be view-through.
- Pinterest's help says the Shopify app reports only last-click conversions and "Shopify does not capture view-attributed conversions reported by Pinterest" (unverified).
- Reporting tools set to a different window than Ads Manager show different numbers.

## Creative

- Vertical 2:3, 1000 x 1500 px; larger ratios may be cut off (pages disagree on the cut-off point).
- Product as "the star" in realistic settings; logo visible but not dominant; a clear call to action on every asset.
- Text overlay about 10 words, focused on the offer (unverified).
- Video 4 seconds to 15 minutes, recommended 6 to 15 seconds; hook and brand early; captions for sound off (unverified).
- Pin titles up to 100 characters, first 40 most likely to show.
- Feed titles: brand + product type + one useful detail. Pinterest's data: titles with brand keywords gave 28% higher ROAS and pattern keywords 22% (own data).
- No fixed refresh cadence; refresh on engagement drops and for seasons.

## Judging it fairly

- Compare on the same click window as Meta and Google (7-day click), with click-only and click+view reported separately; include marketplace and branded-search movement; judge over 30 to 90 days.
- Lift: Pinterest says "Your Pinterest team can also set up custom studies for metrics like conversion lift or store traffic", so it goes through a rep. No public minimum (unverified).
- Vendor-published results (methods not fully shown): a Measured geo test for one apparel brand reported incremental ROAS $3.65 vs in-platform $1.72; a WorkMagic test for one supplement brand reported 12.4% lift with 87% of incremental conversions outside the brand's store.
- Neither side's number is the truth: 30-day click plus views can count people who'd have bought anyway, and last click misses long, view-led journeys. A holdout is the referee.

## Common mistakes

- Changing campaigns during Learning; judging daily.
- Sales or Leads optimization under about 50 conversions a week instead of starting with Consideration.
- Performance+ daily budget below 5x the cost-per-result goal.
- Not passing checkout value, which blocks ROAS bidding.
- Tag-only tracking; missing or mismatched `event_id`; product IDs that don't match the catalog.
- Installing the Shopify app on top of a hand-added tag.
- Weak feed titles, missing fields, tiny product groups.
- Pausing or rebuilding core campaigns for every sale instead of keeping them on.
- Comparing Pinterest's 30-day click + 1-day view number with Shopify's last-click number and calling either "wrong".
