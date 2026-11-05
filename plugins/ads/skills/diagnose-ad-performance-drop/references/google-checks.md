# Google Ads checks for a performance drop

Last checked: 5 Nov 2026. Google help pages carry no date; the wording is as read on 5 Nov 2026. Items read only as search excerpts are marked. Sources with URLs are in `sources.md`.

## Order of checks

1. Tracking: conversion action status, goal diagnostics, a change to Primary or Secondary, a broken upload.
2. Lag: are the last days just incomplete? Compare by conversion time.
3. Change history: goal, bid strategy or campaign composition changes (these trigger learning); auto-applied recommendations; the AI Max auto-upgrade (Sep 2026).
4. The August 2026 budget-limited change, if the campaign is limited by budget and runs on a target.
5. Auction: lost impression share (budget) vs (rank), per campaign or product group.
6. Feed: disapprovals, price vs benchmark, out-of-stock best sellers.
7. Performance Max channel mix (channel performance report).
8. Seasonality and demand, on the same weekdays and length.

## Tracking and reporting

- **Primary vs Secondary (Google).** Primary actions feed the "Conversions" column and bidding. Secondary actions sit in "All conversions" for observation. GA4-imported actions are Secondary by default. "Non-purchase actions set to Primary with values can inflate conversion values."
- **Two purchase actions both Primary** (for example the Google Ads tag and a GA4 import) are both counted, so one order can count twice. Turning one off lowers reported conversions with no real change in sales. Google's pages read here do not say whether a tag purchase and an uploaded purchase for the same order are deduplicated.
- **Click date vs conversion date.** Google's discrepancy page lists click date vs conversion date as a reason Google differs from other data. The Conversions column reports on the click date and the "(by conv. time)" columns on the conversion date (column wording read as a search excerpt). Use "(by conv. time)" to compare with store order dates.
- **Lag.** Conversions can be reported up to 90 days after the click. Google says to exclude the latest conversion-delay period when evaluating target ROAS. For complete data, Google suggests ending the date range "at least 30 days ago (or longer if you have a longer conversion window)" (search excerpt). Measure your own delay with the Days to conversion segment.
- **Modeled conversions.** Consent mode modeling estimates conversions from unconsented users and puts them in the Conversions column; it needs "700 ad clicks over a 7 day period, per country and domain grouping". EEA traffic must pass `ad_user_data` and `ad_personalization`. Modeled conversions can take up to 5 days to settle (search excerpt).
- **Engaged-view conversions** (YouTube, Demand Gen, Performance Max) are included in the Conversions column. Split them with Segment, Conversions, Ad event type.
- **Customer lifecycle goals.** The added new-customer value lands in reported conversion value. The "Original conv. value" column shows the number before it.
- **Attribution.** Data-driven is the default for most actions; only data-driven and last click remain. Conversion windows: click-through default 30 days (1 to 90), view-through default 1 day.
- **Tracking outage fix.** Data exclusions are only for conversion data outages (broken tag, failed uploads), not promotions. Exclude by click date and cover the conversion delay. Google's example: an upload issue from 15 to 18 Oct with a 5-day delay means excluding 10 to 18 Oct.

## Bidding and learning (Google)

- Learning status "never lasts more than 7 days". It is triggered by a new strategy, a change in campaign composition, or a conversion goal change.
- Budget, target, creative and targeting changes "never remove your historical data or trigger 'Learning' status". Performance "typically converges ... within 1 to 2 conversion cycles".
- Evaluate over "2 conversion cycles or a 2 week window (whichever is longer)". For Smart Bidding, evaluate over at least 30 conversions (50 for Target ROAS) over a month or longer.
- Google gives no percentage for moving a target, but says "a major change in targets can have a similarly sized impact on spend or volume" and advises against "multiple target changes within a single conversion cycle unless there is a clear business need".
- **17 to 27 Aug 2026:** budget-limited Target CPA and Target ROAS campaigns (and Demand Gen Target CPC) now "optimize more consistently toward their set target" instead of beating it. Campaigns not limited by budget keep their behavior. Google will not change budgets or targets for you. Smarter Ecommerce: before the change about 55% of budget-limited campaigns beat their ROAS target by a median of about 20%; by 31 Aug the median was about zero. Options practitioners list: raise budget until not limited, reset the target to what it actually delivers, switch to Maximize conversion value, or accept the drift.
- **June 2026 rename:** "Maximize conversions with a Target CPA" is now "Target CPA", and the Target ROAS equivalent is now "Target ROAS". Google: "The underlying bidding behavior remains exactly the same."
- **Sep 2026:** campaign-level broad match settings and automatically created assets auto-upgraded to AI Max. Google says "AI Max won't be effective if campaigns are limited by budget". After a campaign moves to AI Max, its broad keywords no longer get exact-match priority, so Google suggests adding exact copies.

## Auction and feed

- **Impression share.** Lost impression share (budget) points to budget; lost impression share (rank) points to bids, ad and landing page quality, feed and price (definitions read partly as search excerpts). Performance Max impression share counts Search and Shopping impressions.
- **Performance Max vs Standard Shopping.** Since Oct 2024 neither has automatic priority; the higher Ad Rank serves (Search Engine Roundtable quoting Google).
- **Brand.** PMax and Shopping serve on brand searches unless a brand exact-match Search campaign wins or brand exclusions are set. Brand searchers convert at high rates, so a change in brand demand can move PMax ROAS with nothing else changing.
- **Feed (Merchant Center).** Missing or wrong GTINs "may have limited visibility", and a product that has a GTIN but does not submit it "could be disapproved". Price competitiveness: Google says "Price plays an important role in optimizing product performance". Check disapprovals and stock on best sellers on the day of the drop.
- **Channel performance report (PMax).** Shows Search, Display, YouTube, Discover, Maps, Gmail and Search partners, for dates after 6 Jun 2025. Google suggests allowing "a 1–2 week learning period after major changes". "You can't directly control budget allocation per channel."

## Seasonality

- Google says Smart Bidding already handles routine seasonality. Seasonality adjustments are for "short events of 1–7 days" and "may not work as well ... more than 14 days". Google's retail guide: use them when you expect a conversion rate change of "more than 30%" within "less than 7 days", only on campaigns with conversion history; adjust targets by hand for longer promotions.
- Before peaks, Google says a lower ROAS target "can help products get more views".
