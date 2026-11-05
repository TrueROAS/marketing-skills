# Google Ads audit checklist

As of 5 Nov 2026. The detailed rules live in the google-ads skill. URLs in `sources.md`. "Unverified" means seen only in a search summary.

## Tracking and counting

| Check | Red flag |
|---|---|
| Primary purchase actions | More than one purchase action Primary in the same goal (tag plus GA4 import, or tag plus upload). Primary fills Conversions and bidding; Google's pages describe no merge between them |
| Non-purchase actions | Add to cart, page view or sign-up Primary with a value. Google: "can inflate conversion values" |
| Values | No value or a fixed value on value bidding; tax or shipping inside the value |
| Lifecycle goals | "New customer value" on and Conv. value read as revenue. Real revenue is "Original conv. value" |
| Consent mode | EEA traffic without `ad_user_data` and `ad_personalization` |
| Offline uploads | New uploads on the Google Ads API. Since 15 Jun 2026 they go through Data Manager or the Data Manager API |
| Engaged-view conversions | YouTube or Demand Gen results read as click sales. EVCs sit in Conversions; split with Segment, Conversions, Ad event type |

## Comparing with the store

- Conversions column dates sales on the click date; compare with store orders on the "(by conv. time)" columns (unverified).
- Leave out the newest conversion-delay days; conversions can arrive up to 90 days after the click.
- Default click window 30 days, data-driven attribution, modeled conversions inside Conversions.

## Structure

- Every campaign has one job: brand Search exact, non-brand Search, Standard Shopping, PMax, Demand Gen.
- Brand: PMax and Shopping serve on brand queries unless brand exact Search wins or brand exclusions are set. Brand exclusions in PMax have a checkbox that lets Shopping ads keep showing on excluded brands. Read brand share in the PMax search terms report.
- PMax vs Standard Shopping: no automatic priority since Oct 2024; higher Ad Rank serves. Evidence on which performs better disagrees: test it.
- Demand Gen: Google suggests at least $100 per day per ad group to avoid a cold start and $500 for "effective and efficient performance". Below that, it's reach, not a conversion test.
- Listing groups: up to 1,000 per asset group; Google says more "is not a best practice".

## Bidding and budgets

| Check | Red flag |
|---|---|
| Target ROAS readiness | Search or Shopping below 15 conversions in 30 days |
| Evaluation | Judged before about 30 conversions (50 for Target ROAS) over a month; changes judged before 2 conversion cycles or 2 weeks |
| Target changes | More than one per conversion cycle without a business reason |
| "Learning" blamed on budget | Google says budget and target changes don't trigger Learning; strategy, composition and goal changes do, for at most 7 days |
| Budget-limited target campaigns | Expecting the old surplus. Since 17 to 27 Aug 2026 they aim at the target |
| Maximize conversion value without a target | Spending far below budget today; Google warns it "could significantly increase your spend" |
| AI Max or Smart Bidding Exploration | On a budget-limited campaign; Google says they "won't be effective" |
| Data exclusions | Used for a promotion or bad week; Google says only for tracking outages |
| Seasonality adjustments | Used for events longer than 14 days; built for 1 to 7 |

## Waste and defaults

- AI Max: broad match setting and auto-created assets moved to AI Max from Sep 2026. Google's 7% lift claim excludes retail; Smarter Ecommerce found AI Max conversions at about 35% lower ROAS in 250+ retail campaigns. Check the "AI Max" rows in the search terms report against break-even.
- Final URL expansion sending traffic to blog, policy or expired-sale pages: add URL exclusions.
- Auto-applied recommendations: check the auto-apply list (which types can apply wasn't re-read for this skill).
- Brand spend judged on ROAS: test before scaling (eBay found no measurable short-term benefit from brand ads).

## Feed

- Missing or guessed GTINs ("may have limited visibility"; a product with a GTIN that doesn't send it "could be disapproved").
- Key words after character 70 of the title; promo text in titles.
- Disapprovals on bestsellers; prices far above benchmark.
- No margin custom label, so high- and low-margin products share one target.
