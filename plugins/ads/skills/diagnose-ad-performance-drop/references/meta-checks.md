# Meta checks for a performance drop

Last checked: 5 Nov 2026. Meta rolls changes out gradually, so an account may not have every change yet. Sources with URLs are in `sources.md`.

## Tracking

- **Pixel plus Conversions API.** Meta says the Conversions API is "less impacted than the Meta Pixel by browser loading errors, connectivity issues and ad blockers" and recommends sending the same events through both.
- **Deduplication.** The browser `eventID` must equal the server `event_id`, with the same event name. "Events are only deduplicated if they are received within 48 hours." Without it, purchases can double. Meta generally keeps the first copy received.
- **Matching.** Website server events need `client_user_agent`; `external_id` and `event_id` go on all events; `em`, `ph`, `client_ip_address`, `fn` and `ln` improve matching. Only matched events are used for attribution and optimization, so a drop in match quality can lower reported purchases.
- **Which numbers to compare.** Ads Manager counts are deduplicated and attributed. Events Manager "Total events" are not deduplicated and include organic traffic. Compare purchases received per day with store orders per day to spot a break; do not read Events Manager totals as conversions.
- **Ask what changed in the store** on the day the platform-to-store ratio moved: checkout, thank-you page, theme, apps, consent banner, payment methods.

## Measurement and reporting changes

| When | Change | What it does |
|---|---|---|
| 12 Jan 2026 | Ads Insights API stopped returning 7-day view and 28-day view; unique-count fields and hourly breakdowns limited to 13 months of history, frequency breakdowns to 6 months | Exports and third-party dashboards using those windows changed. The default Ads Manager setting did not |
| Announced 3 Mar 2026, rollout from about 18 Mar | Click-through counts link clicks only; non-link clicks moved to 1-day engage-through; 2-to-7-day conversions after a non-link click are no longer reported | CTC, 50 accounts, $29.5M spend, 4 to 17 vs 18 to 31 March: reported 7-day-click ROAS fell 13% on average. Remarketing hit most (Jon Loomer) |
| 2026 | Incremental and custom attribution models | Meta says results "cannot be compared" across ad sets with different attribution models; use Compare Attribution Settings |
| From 28 Oct 2026 | Product browsing added to existing ads unless switched off per ad | People may see an on-Meta experience before your site; Meta's notice does not say where those conversions are counted |

Meta's own list of why its numbers differ from other tools: cross-device measurement, view-through credit, ad blockers, lost referrers, different definitions, aggregated reporting when data sharing is limited, Shops activity, and conversion modeling "where conversion data may be partial or missing".

## Delivery changes

- **Learning.** Meta says ad sets exit learning after "about 50 results in the week after the ad set's last significant edit". Always significant: any change to targeting, ad creative or optimization event; adding a new ad; pausing the ad set 7 days or longer; changing bid strategy. Significant only if large: budget, spending limit, bid control, cost per result goal or ROAS goal amounts. Changing a campaign budget or campaign bid strategy "might cause multiple ad sets within the campaign to reenter the learning phase". Read the "Last significant edit" column.
- **Learning limited** means the ad set "is unlikely to receive about 50 optimization events in the week after your last significant edit"; Meta says it "isn't a penalty".
- **Goal-based bidding.** Meta says "Wait at least 7 days after changing your goal before evaluating performance", and that goal-based bidding "prioritizes respecting your target over additional scale", so it can underspend when the auction tightens.
- **Daily spend swings.** Meta "may spend up to 75% over your daily budget on some days" and not more than 7 times the daily budget in a week. Judge by the week.
- **Placements.** For Sales, Leads and App promotion, ad set placement selection was removed (rolled out Aug to Oct 2026); exclusions now sit in account-level controls by objective. Check whether account controls changed.
- **Creative enhancements.** Meta says some Advantage+ creative enhancements "may be turned on by default" and uploaded media and text "may be adjusted". PPC Land reports that revised terms from 30 Oct 2026 make advertisers "solely responsible" for AI features, including ones Meta turns on.

## Creative and auction

- **Fatigue (Meta).** "Creative limited": cost per result above your past ads but under 2x. "Creative fatigue": cost per result "more than or equal to twice as much as ads you ran in the past". Meta counts "all recent exposures of the ad's image or video, including those from other campaigns from your Page".
- **Auction (Meta).** Total value depends on bid, estimated action rates and ad quality. "Engaging in clickbait and engagement bait does not improve ad performance."
- **Breakdown effect (Meta).** An ad or placement with a higher average cost per result may be the cheapest at the margin. Analyze at campaign level with campaign budget, ad set level with ad set budgets.
- **Practitioner signals (Foxwell Digital):** falling CTR, concentrated frequency, or outbound clicks to landing page views sliding to 60 to 70% point to real problems; "A steady CTR with rising CPA is usually healthy exploration."

## Customer mix

- Read the audience segment breakdown (new, engaged, existing customers). Meta lets you define existing customers in Advertising settings, Audience segments.
- Meta's advice for new-customer campaigns: evaluate on "new customer CPA from your measurement tools".
