# Meta: where waste hides

As of 5 Nov 2026. URLs in `sources.md`. Meta's Help Center pages carry no date and change often; features roll out gradually. Check the live page before a change that depends on a detail.

## 1. Rows losing money

- **Judge at the right level.** Meta says campaign budget "may not spend your budget equally", so "analyze results at the campaign level, rather than at the ad set level". With ad set budgets, judge the ad set. Meta calls reading a cost per result off a breakdown the "breakdown effect": "the ad that seems to have a higher cost per result may actually be getting you the most cost-effective optimization events".
- **Rows that take real spend.** CTC (practitioner): turning off an ad with weak past ROAS "is solving a problem the system has already solved", and an ad that spent under 3x the CPA target is "underspent", not a loser. Waste is in rows that take a real share of spend and lose on store numbers with enough data.
- **View credit.** A practitioner reading of Meta's settings gives the default as 7-day click, 1-day engage-through, 1-day view. Since March 2026, click-through counts link clicks only (Meta). Retargeting and video carry the most view and engage-through credit: judge them on click-through and store numbers. A 50-account practitioner comparison found reported 7-day-click ROAS fell 13% on average after the March change, so targets set before it need re-benchmarking before they are used as a waste line.
- **The evidence on Meta points both ways.** Haus (640 tests, vendor) found 7-day click under-reported incrementality by 15% for DTC brands on average. Merchants often report the opposite. Each account has to test its own.

## 2. Placements

- **Where exclusions live now (Meta says).** For Sales, Leads and App promotion, "you no longer choose placements manually at the ad set level" (rolled out gradually). Account-level placement controls cover Audience Network, Facebook Marketplace and Facebook right column, and can be set per objective. "Placement value rules" raise or lower bids by placement. Account-level controls don't change a campaign's Advantage+ state. Sources disagree on whether Engagement campaigns lost ad set placement control (Meta's page says no, Jon Loomer says yes).
- **How to judge a placement.** Not on cost per result (breakdown effect). On visit quality: link clicks against landing page views, engagement and bounce of the visits, orders the store can tie to them. Candidates for accidental taps: a placement whose click rate is several times the account's median (for example 3x, on at least 1,000 impressions) with zero purchases. Foxwell (practitioner) treats landing page views sliding to 60 to 70% of outbound clicks as a real problem.
- **Money.** When store or referrer data splits the placement out: spend there x (1 - its store ROAS / break-even), Medium. Otherwise "up to" its spend, Medium, verdict **Fix setting** or **Test** (exclude at account level, or a placement value rule).

## 3. Existing customers and retargeting

| Fact | Meta says |
|---|---|
| Audience segments (Advertising settings) define new, engaged and existing customers; segments now apply to all sales campaigns in the account | Yes |
| Customer lifecycle strategy, "Acquire new customers", can exclude existing customers and engaged audiences, and "may increase your cost per result" | Yes |
| "We recommend evaluating performance using your new customer metrics (new customer CPA) from your measurement tools" | Yes |
| The existing customer budget cap "is no longer available"; to spend nothing on existing customers, use a campaign budget and a custom audience exclusion; to cap the share, two ad sets under one campaign budget, one with an ad set spending limit | Yes |
| Advantage+ audience "isn't recommended" for retargeting | Yes |

**Waste test.** A campaign whose share of new-customer sales sits far below the store's average buys mostly people who already buy. Judge it on new-customer ROAS and cost per new customer. Read the audience segment breakdown to see spend on existing customers. Money: "up to" the spend going to existing customers, Low, verdict **Test** (an exclusion test, or a holdout).

## 4. Optimization event

- A sales campaign optimizing for view content or add to cart finds browsers, not buyers. Read the event from the setting and from the campaign and ad set names; report when they disagree.
- **Meta's exception.** For an ad set that can't reach about 50 optimization events a week, Meta lists "move from purchases to add to cart" as a fix. So it is waste only when the account could feed Purchase: compare spend share, store-verified ROAS and visit quality with the purchase-optimized campaigns. Fix: test Purchase optimization at the same budget. If reach is the goal, use a reach objective.

## 5. Structure that wastes learning (no money figure)

- Meta says an ad set exits learning "after about 50 results in the week after the ad set's last significant edit", that many ads and ad sets mean "the delivery system learns less about each", and that "By combining similar ad sets, you also combine learnings".
- Learning limited causes (Meta): small audience, low budget, low bid or cost control, high auction overlap, an infrequent event, "running too many ads at the same time".
- Extra Facebook Pages made to get around ad limits "bid against each other in the ad auction" (Meta). Several ad accounts for one store split learning and budgets and can reach the same people.
- Not waste: most spend in one campaign. Meta advises consolidation.

## 6. Fatigue (inefficiency, waste only below break-even)

Meta's statuses for ad sets with one creative: "Creative limited" when cost per result is above past ads but under 2x; "Creative fatigue" at "more than or equal to twice as much as ads you ran in the past". Fatigue above break-even is an inefficiency for ad-creative-testing, not waste. No frequency number is sourced as a fatigue line.

## 7. Defaults to check

- Advantage+ creative enhancements: Meta says "Some enhancements may be turned on by default", and "Add product browsing" "may send people to an experience on Facebook and Instagram first before your website".
- From 28 Oct 2026, Meta adds product browsing to existing ads unless switched off per ad (trade press reporting Meta's notice). The notice doesn't say where a conversion is counted when the tap stays inside Meta. Screenshot the setting per ad.
- From 30 Oct 2026, Meta's revised terms reportedly make advertisers responsible for what its AI features create or change, including ones Meta turns on (trade press).
