# Learning phase, bid strategies and scaling on Meta

Last checked: 5 Nov 2026. Meta's guidance is quoted as Meta's; practitioner rules are labeled. Sources with URLs are in `sources.md`.

## Learning phase (Meta)

- Ad sets exit learning "as soon as they can deliver stably. This usually occurs after about 50 results in the week after the ad set's last significant edit." Ads Manager has a "Last significant edit" column.
- Shops ads need "a minimum of 17 purchases through your website and 5 through Meta".
- During learning Meta says: wait to edit until the ad set is out of learning; make only edits you have reason to believe will help; avoid high ad volumes; use realistic budgets and "avoid frequent budget changes". "You shouldn't try to avoid the learning phase completely."
- **Always significant edits:** "Any change to targeting", "Any change to ad creative", "Any change to optimization event", "Adding a new ad to your ad set", "Pausing your ad set for 7 days or longer", "Changing bid strategy".
- **Significant only if large** ("may or may not be significant, depending on the magnitude"): ad set spending limit amount; bid control, cost per result goal or ROAS goal amount; budget amount. Meta's example: "$100 to $101 ... isn't likely" to reset learning; "$100 to $1000, one or more ad sets may reenter the learning phase".
- **Campaign budget specifics:** changing the campaign budget, or switching the campaign bid strategy, "might cause multiple ad sets within the campaign to reenter the learning phase". Campaign budget moving money between ad sets does not reset learning. A significant edit to one ad set does not reset the others. Adding a new ad set does not reset the others.
- **Learning limited** means the ad set "is unlikely to receive about 50 optimization events in the week after your last significant edit". It "isn't a penalty". Causes Meta lists: small audience, low budget, low bid or cost control, high auction overlap, an infrequent optimization event, "running too many ads at the same time". Fixes Meta lists: combine ad sets and campaigns, expand the audience, raise the budget or the bid control, or move to a more frequent event ("move from purchases to add to cart").
- **Practitioner view.** Jon Loomer (15 Oct 2025) calls learning "just a label": the system always learns, and ads can perform well while "Learning".
- **API rate limit (unverified).** A search result for Meta's Marketing API rate-limiting page says an ad set budget "is only allowed to change 4 times per hour". The page itself was not opened. It is a long-standing API limit, not a 2026 change, and does not apply to manual edits. Pace automated edits.

## The "20% rule" is not Meta's

Meta gives no percentage. Its only example is the $100 to $1,000 one above. Jon Loomer (2 Nov 2023, updated 1 Mar 2025) has shown Meta in-product recommendations such as "You can increase your daily budget up to $179 without reentering the learning phase" from $100, which is +79%. Third-party guides cite 15 to 20% with no primary source (seen in search excerpts).

| Source | What it says |
|---|---|
| Meta | No percentage. Run goal-based campaigns 3 weeks before scaling, "gradually increase budget", change bids after 1 week, judge weekly |
| Foxwell Digital (practitioner, 2 Oct 2026) | Raise 20 to 25% at a time and wait a full day; at most 20 to 30% a week |

All rows except Meta's are habits. If the person wants certainty, the honest answer is: test your own step size and watch marginal ROAS.

## What Meta says about scaling

- **Goal-based bidding** (cost per result goal or ROAS goal): "Before you scale, run your ... campaigns for at least 3 weeks." "When your ... campaigns are meeting your expectations, gradually increase budget. Change bids only after 1 week." "Wait at least 7 days after changing your goal before evaluating performance." Use weekly averages, not daily results. Judge on a window with 50 to 100 conversions.
- **Diagnose before you scale (goal-based):**
  - "Bid constrained (significant weekly budget left)": raise the cost per result goal 5 to 10%, or lower the ROAS goal 5 to 10%.
  - Fully spent but CPA above target: tighten the goal 5 to 10%.
  - Underspending with a worse-than-target CPA: "consolidate ad sets to reach 50–100+ weekly conversions".
  - A bigger budget "may not be enough ... if your cost goal limits what the system can achieve". Then loosen the goal, update creatives or expand the audience.
- **Why costs rise as you scale.** "The delivery system seeks the highest volume opportunities first. When those lower cost opportunities run out, the system may move on to more expensive options."

## Bid strategies (Meta's definitions)

| Strategy | Meta's description | When Meta says to use it |
|---|---|---|
| Highest volume | Spend the full budget for the most results | Cost per result is not the constraint. The only strategy that supports the built-in creative test |
| Highest value | Spend the full budget for the most purchase value | "ROAS per sale doesn't matter" |
| Cost per result goal (cost cap) | "Control the average cost of the result ... maximizing conversions near that cost" | Start "10–20% higher than your average cost per result". "Set a goal value that's the most you're willing to pay per result" |
| ROAS goal (minimum ROAS) | "Aim to keep return on ad spend near an average amount" | Start "10–20% lower than your average ROAS". "Set a goal value to the lowest ROAS you can accept". 1.00 = purchase value equals spend |
| Bid cap | "Set the maximum bid in every single auction" | "Recommended only for advanced advertisers who can accurately predict conversion rates". It does not control the cost you see in reporting |

- "We recommend 50–100 or more weekly conversions" for goal-based bidding. "Adherence ... is not guaranteed".
- Goal-based bidding "dynamically adjust[s] bids above or below your target on a weekly average basis". When the market gets competitive it "prioritizes respecting your target over additional scale", so it can underspend. Spend-based bidding spends the budget "without guaranteeing specific cost efficiency".
- Bidding lower on your best audiences "doesn't improve cost efficiency". Use value rules to say some segments are worth more.
- No historical data: run Highest volume or Highest value for about 2 weeks to get a baseline.
- The ROAS goal is measured on Meta's attributed value inside your attribution setting ("Base your goal on results within your attribution setting"). A goal set from break-even only makes sense after converting break-even to Meta's basis (see SKILL.md section 6).

## Practitioner rules of thumb

- **Foxwell Digital (2 Oct 2026):** 20 to 30% more spend per week only when contribution margin, new-customer CAC, 90-day gross profit to CAC, payback and the new/returning split are all healthy; 10 to 15% with one metric "yellow"; hold flat with two or more yellow; stop scaling if contribution margin or payback is red. Raise budget 20 to 25% at a time, then wait a full day. Wait 5 to 7 days of data before cutting. "A steady CTR with rising CPA is usually healthy exploration." Falling CTR, concentrated frequency, or outbound clicks to landing-page views sliding to 60 to 70% point to real problems. A separate cost cap or bid cap campaign with an inflated budget and proven ads is his "horizontal" path.
- **CTC (7 Jul 2026):** default to value optimization with a minimum ROAS or cost cap, plus an "inflated budget". Raising the ROAS target or cost cap is "the last lever". Duplicating evergreen campaigns into lowest-cost, cost cap or bid cap versions with the same creatives widens the "bid surface". Ads that spent under 3x the CPA target are "underspent", not losers.
- **Vertical vs horizontal.** Vertical means more budget on what works. Horizontal means new campaigns, bid surfaces, audiences or creative families. Meta's docs avoid the terms; for goal-based bidding Meta's equivalent is consolidation plus new creative when the goal binds.

## Minimum data before judging

| Source | Rule |
|---|---|
| Meta | "Analyze performance over at least a full week". About 50 results a week to exit learning. Goal-based: a window with 50 to 100 conversions, 7 days after a goal change, 3 weeks before scaling. A/B tests: at least 7 days, at most 30 |
| Practitioners | Foxwell: 5 to 7 days of data before cutting either way. CTC: under 3x CPA target spend is "underspent". Kill lines in vendor guides: no purchase after about 3x target CPA (some use 2x); read only as search excerpts |

## Marginal ROAS check (made-up numbers)

> Spend goes from $2,000 to $2,500 a day. Store-verified new-customer revenue goes from $4,400 to $5,000 a day. Average new-customer ROAS falls from 2.2x to 2.0x, which looks close to a 2.0x break-even. Marginal ROAS on the extra $500 is $600 / $500 = 1.2x. The best estimate says the step lost money even though the average still looks fine, so the rollback set before the step applies. At $80 an order, one week per side and an order-value spread of 1.0, the 95% range is about -0.6x to 3.0x: a planned rollback, not proof. The will-it-scale skill sizes a step that can be read.
