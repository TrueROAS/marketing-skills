# Meta audit checklist

As of 5 Nov 2026. The detailed rules live in the meta-ads skill; this list is for running through an account quickly. URLs in `sources.md`. "Meta says" means Meta's Help Center or developer docs; "practitioner" means agencies and vendors.

## Tracking and counting

| Check | Red flag | Source type |
|---|---|---|
| Pixel and Conversions API both send Purchase | Pixel only. Meta says the Conversions API is "less impacted than the Meta Pixel by browser loading errors, connectivity issues and ad blockers" | Meta |
| Dedup | Browser `eventID` doesn't equal server `event_id`, or event names differ. Meta dedups only within 48 hours of the first event | Meta |
| Which counts are deduplicated | Someone checking dedup with Events Manager "Total events": Meta says those are not deduplicated and include organic traffic. Ads Manager counts are deduplicated | Meta |
| Server event fields | Website events without `client_user_agent`; events without `external_id` and `event_id` | Meta |
| Event Match Quality on Purchase | Low score. Practitioners: Common Thread Collective (CTC) says keep it at 7 or higher; Jetfuel (29 accounts) found it didn't predict ROAS past about 7. The Poor/OK/Good/Great bands on vendor blogs aren't confirmed as Meta's | Practitioner |
| Completeness | Meta receives far fewer purchases per day than the store has. CTC: "Receiving only 80% of purchases means optimizing on incomplete data" | Practitioner |
| Purchase fired in the wrong place | Purchase events on pages other than the order confirmation, or from more than one source without a shared ID | Check |

## How the numbers are read

- Attribution model per ad set (Standard, Incremental, Custom). Meta says results "cannot be compared" across ad sets with different models; use Compare Attribution Settings.
- Standard windows now: click-through 1 or 7 days after a link click; view-through 1 day; engage-through 1 day after a non-link click, including a 5-second video play (Meta). Default for website conversions: 7-day click, 1-day engage-through, 1-day view (practitioner reading).
- Since March 2026 click-through counts link clicks only (Meta). CTC's 50-account comparison: reported 7-day-click ROAS fell 13% on average; it suggests a 2.0x pre-change target becomes about 1.74x (practitioner). Re-benchmark targets set before mid-March.
- Since 12 Jan 2026 the Ads Insights API no longer returns 7-day view and 28-day view windows (Meta). Tools that pulled them changed; default Ads Manager numbers did not.
- Breakdown effect (Meta): a placement, age or hour with a higher cost per result can still be the cheapest at the margin. Judge at campaign level with campaign budget, ad set level with ad set budgets.
- Meta: "If using external analytics tools, evaluate performance in those tools."

## Structure

- Advantage+ state per lever (Meta): budget turns off with multiple ad sets without campaign budget; audience turns off when suggestions become hard limits; placements turn off with ad set placement exclusions or device opt-outs. Account-level controls don't affect it.
- Fragmentation: ad sets that can't reach "about 50 results in the week after the ad set's last significant edit". Meta's fixes for Learning limited: combine ad sets and campaigns, expand the audience, raise budget or bid control, or use a more frequent event.
- Retargeting with Advantage+ audience: Meta says it "isn't recommended".
- Existing customers: Meta removed the existing customer budget cap; you can replicate it with a custom audience exclusion under a campaign budget, or two ad sets with a spending limit on the existing-customer one. Check audience segments (new, engaged, existing) are defined in Advertising settings.
- New-customer campaigns ("Acquire new customers" lifecycle strategy): Meta says to evaluate on "new customer CPA from your measurement tools".
- Ad limits per Page by highest monthly spend (250 under $100k; 1,000 under $1M; 5,000 under $10M; 20,000 above). Extra Pages to get around it "bid against each other".

## Bidding and budgets

- Cost per result goal: Meta says start "10-20% higher than your average cost per result". ROAS goal: start "10-20% lower than your average ROAS", set it "to the lowest ROAS you can accept". Adjust 5 to 10%. Goal-based bidding wants "50-100 or more weekly conversions".
- Bid-constrained (big weekly budget left): loosen the goal 5 to 10%. Fully spent with CPA above target: tighten 5 to 10% (Meta).
- Goal-based campaigns: run at least 3 weeks before scaling, "gradually increase budget", change bids only after 1 week, judge weekly averages (Meta). No percentage from Meta; "20% at a time" is practitioner.
- Significant edits (Meta): any change to targeting, creative or optimization event, adding an ad, pausing 7+ days, changing bid strategy. Budget, spending limit and goal amounts count "depending on the magnitude" ($100 to $1,000 may reset; $100 to $101 isn't likely to).
- Daily budget is a weekly average: Meta "may spend up to 75% over your daily budget on some days", never more than 7x daily in a week.
- Automation: the API reportedly allows a budget change at most 4 times per hour per ad set (seen in a search result, unverified).

## Creative

- Fatigue status (Meta): "Creative fatigue" when cost per result is at least twice past ads; "Creative limited" when above past ads but under 2x.
- Diversity: Meta's Nov 2024 post recommends at least 20 diversified ads in ASC, 20 to 30% of budget on testing new ads, launched weekly; the Help Center also warns against high ad volumes (fits if the count is ads, not ad sets). The "Creative diversity" column (about 26 Aug 2026) is "estimated and in development" (practitioner report).
- Testing by switching ad sets on and off by hand: Meta warns against it; use A/B tests (7 to 30 days) or the built-in creative test (Highest volume only, no confidence level, up to 20% of budget suggested).
- Practitioner: turning off ads for poor past ROAS "is solving a problem the system has already solved".
- Detail: ad-creative-testing.

## Defaults and settings

- Placements for Sales, Leads and App promotion are controlled at account level now; exclusions go in account Placement controls by objective, not the ad set (Meta; rolled out gradually).
- Advantage+ creative enhancements "may be turned on by default"; "Add product browsing" may send people to an experience inside Facebook and Instagram first (Meta). Product browsing was added to existing ads from 28 Oct 2026 unless switched off per ad (Meta notice reported by PPC Land). Revised terms from 30 Oct 2026 make advertisers "solely responsible" for AI-made changes (reported by PPC Land).
