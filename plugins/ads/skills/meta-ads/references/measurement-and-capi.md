# Measurement inside Meta: attribution, Conversions API, lift tests

Last checked: 5 Nov 2026. Meta notes that "Some accounts may still use prior versions ... while this feature is rolling out." Sources with URLs are in `sources.md`.

## Attribution models (Meta)

- **Standard** "optimizes delivery for selected time windows and user behaviors".
- **Incremental** "optimizes delivery for incremental conversions using models that predict whether a conversion is caused by an ad".
- **Custom** "lets you share granular attribution data from your external analytics tool with Meta so our ad delivery system optimizes toward outcomes based on your attribution logic".
- "Results cannot be compared in the Campaign Overview table across ad sets with different attribution models." Use "Compare Attribution Settings". "If using external analytics tools, evaluate performance in those tools."

## Standard windows now on offer (website and in-store conversions)

- **Click-through:** 1 or 7 days "after a link click".
- **View-through:** 1 day after an impression.
- **Engage-through:** 1 day after "a non-link click action on your ad", which includes a video played 5 seconds (or 97% of a shorter video).
- Default for website-conversion campaigns: 7-day click, 1-day engage-through, 1-day view. 28-day click remains visible only through Compare Attribution Settings (Jon Loomer, 10 Mar 2026).

## The March 2026 click change

- Meta announced on 3 Mar 2026 that click-through attribution counts only link clicks. Likes, shares, saves and other non-link clicks moved to engage-through, which replaced engaged-view; the video threshold for it dropped from 10 to 5 seconds. Billing did not change.
- Conversions that happen 2 to 7 days after a non-link click are no longer reported, which hits remarketing most (Jon Loomer, 16 Mar 2026).
- CTC compared 4 to 17 March with 18 to 31 March across 50 accounts ($29.5M spend): reported 7-day-click ROAS fell 13% on average. CTC: "A pre-change target of 2.0x should become approximately 1.74x."
- Use: any target, benchmark or report that spans mid-March 2026 needs a note. Compare like with like.

## The 12 Jan 2026 API change

- The Ads Insights API stopped returning the 7-day view and 28-day view windows. Still available: 1-day click, 7-day click, 28-day click, 1-day engaged view and 1-day view.
- Unique-count fields and hourly breakdowns are limited to 13 months of history, frequency breakdowns to 6 months; totals keep 37 months.
- This changed API reporting (third-party dashboards, exports), not the default 7-day click / 1-day view setting. Default Ads Manager numbers did not drop because of it.

## Incremental attribution

- Meta: it "uses machine learning models that predict whether a conversion is caused by an ad". Once selected, the attribution settings can no longer be edited (Jon Loomer, 10 Mar 2026).
- Haus (sells incrementality tests): from 2024 to 2025, incremental attribution "succeeded in 43%" of tests against standard. Re-analysis on 16 Jul 2026 for Jul 2025 to Jun 2026: incremental beat standard by a pooled geo-mean of 1.26x (range 1.11x to 1.43x); DTC-only 1.38x, omnichannel 1.02x. Haus calls the reversal "real but still developing" and says to "test for yourself".

## Custom attribution (may not be available to you yet)

- You share "how much credit is attributed to Meta for each purchase" through the Conversions API or a supported partner (Adobe, Northbeam, Rockerbox, Triple Whale). Delivery then optimizes on your attribution.
- New campaigns only. It takes "1-2 weeks of receiving high-quality signals" before it is ready.
- Best for advertisers who "can share order-level, click-through attribution credit and value", run Sales campaigns on purchases, and use Highest value or Highest volume.
- Triple Whale's help center (seen in search, not opened) says Purchase is the only supported event for now.

## Why Meta's numbers differ from store data

Meta's own list: people-based, cross-device measurement; crediting conversions to impressions (view-through); ad blockers stopping the Pixel ("Ads Reporting [may] report fewer conversions as compared to your internal data"); referrer URLs lost to tools that rely on them; different metric definitions; aggregated reporting when data sharing is limited; Shops activity. Meta also uses "conversion modeling ... where conversion data may be partial or missing".

Mechanical reasons, in both directions:

| Over-count | Under-count |
|---|---|
| Two platforms each credit the same order, because each sees only its own touches | Lost click IDs, consent banners, ad blockers |
| View-through and engage-through credit to people who would have bought anyway | Checkout or thank-you page script changes |
| Duplicate Pixel and Conversions API events | Purchases after the 7-day window |
| Event setup rules or apps that fire purchases that never happened | |

Incrementality evidence points both ways: Haus (640 tests, 2024 to mid-2025) found Meta's 7-day click under-reports incrementality by 15% on average for DTC-only brands. Meta's own white paper "Building a Suite of Truth" (28 May 2025; 307 studies, 54 advertisers, as reported by PPC Land) argues rules-based attribution undervalues Meta by 31% at the median; it is Meta's study of itself. The safe statement: platforms count with their own windows and see only their own clicks, so they can claim the same order, and the gap can go either way. Test your own account.

## Breakdown effect (Meta)

"If you break down the results ... you may see that an ad with an apparently higher cost per result is getting more impressions ... In reality, the ad that seems to have a higher cost per result may actually be getting you the most cost-effective optimization events for that time period." The same applies to placements. "As a best practice, you should analyze results at the campaign level (if you're using Advantage+ campaign budget) or the ad set level (if you're using ad set budgets)."

## Conversions API

- **What Meta says.** It is "less impacted than the Meta Pixel by browser loading errors, connectivity issues and ad blockers". "When you use the Conversions API alongside the pixel, it creates a more reliable connection that helps the ad delivery system decrease your cost per result."
- **Best practices (Meta developer docs):**
  - "Use the Conversions API in addition to the Meta Pixel, and share the same events using both tools."
  - Send events "when they happen".
  - `client_user_agent` is required for website events; send `external_id` and `event_id` on all events.
  - `em`, `ph`, `client_ip_address`, `fn`, `ln` improve matching.
  - Refresh `fbp` and `fbc`, since cookie values change.
  - "An event's EMQ score (out of 10) indicates how effective your server event's customer information may be." Only matched events are used for attribution and optimization.
- **Deduplication (Meta).** Recommended: the Pixel `eventID` matches the server `event_id`, with the same event name. "Events are only deduplicated if they are received within 48 hours" of the first event with that id. When the two copies don't meaningfully differ, Meta generally keeps the first received. The alternative, `event_name` plus `fbp` and/or `external_id`, works only when the browser event arrives first.
- **Which counts are deduplicated (Meta).** Ads Manager counts are deduplicated and attributed. Events Manager "Total events" are not deduplicated and include organic traffic, so comparing them with orders is not a dedup check.
- **Event Match Quality.**
  - Bands seen on vendor blogs (Poor under 4, OK 4 to 5.9, Good 6 to 7.9, Great 8 or more) are not verified as Meta's.
  - CTC: keep EMQ at 7 or higher and audit purchase event completeness monthly ("Receiving only 80% of purchases means optimizing on incomplete data").
  - Jetfuel, 29 accounts (31 Aug 2026): EMQ "did not predict ROAS ... past roughly 7, pushing it higher buys you almost nothing".
- Not verified here: the often-quoted Meta figure for lower cost per result with Pixel plus Conversions API. Do not quote a number.

## Conversion Lift (Meta)

- "A test group that has the opportunity to view your ads and a control group that does not."
- Requires "At least one high-quality conversions data source, such as Conversions API".
- Multi-cell versions are for clients with a Meta account representative. Lift tests can raise CPM because of the control group.
- Brand Lift requires $120,000 USD of spend in the last 90 days.
- Haus (640 tests): Meta drove about 19% lift to brands' primary KPI on average, and 96% of account-wide studies detected significant lift by the midpoint.
- Small accounts: a holdout needs volume to detect a realistic lift. See the `platform-vs-store-roas` skill for test designs by size.

## Columns worth adding in Ads Manager

- Meta: results and cost per result on the optimization event you chose ("If you've optimized your ad set for conversions, looking at the cost per thousand impressions (CPM) may not be a good indicator of performance"); delivery status (Learning, Learning limited, Creative limited, Creative fatigue, Bid limited); Last significant edit; audience segment breakdown (new, engaged, existing); Compare Attribution Settings.
- Practitioners add: link CTR, landing-page views per link click, frequency, hook and hold rate, new-customer revenue and CAC from the store, and "First conversion" (unique buyers vs all purchases; Loomer says Meta added it in 2024).
