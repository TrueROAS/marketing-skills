---
name: meta-ads
description: Set up, scale and check Meta (Facebook and Instagram) ads for an e-commerce store under Meta's 2026 rules. Covers Advantage+ sales campaigns and account structure, new vs existing customers, the learning phase, budgets and scaling, cost per result goal (cost cap), ROAS goal and bid cap, placements and account-level controls, creative diversity, attribution settings after the March 2026 click change, and Conversions API, deduplication and Event Match Quality. Use when someone asks "how should I structure my Meta ads", "should I use Advantage+", "my ad set is stuck in learning limited", "how fast can I scale this campaign", "should I use a ROAS goal", "cost cap or bid cap", "why did Meta spend more than my daily budget", "how do I exclude Audience Network now", "my Meta ROAS dropped in March", "is my Conversions API set up right", or wants a Meta account checked. For a waste sweep across platforms use find-ad-waste. Works from pasted numbers, Ads Manager exports or screenshots.
---

# Meta ads for e-commerce

A procedure for structuring, scaling and checking Meta ads for an online store. Meta changes features often and rolls them out gradually, so every platform fact here is dated: last checked 5 Nov 2026 (see `references/sources.md`). When a decision depends on a detail, tell the person to confirm it on the Meta Help Center page listed there.

Labels used below, and keep them in your answers: **Meta says** means Meta's Help Center, developer docs or Meta for Business. **Practitioners** means named agencies, buyers or vendors. Their numbers are habits, never platform rules.

## 1. Ask for these first

Ask only for what the question needs. If a number is missing, ask for it. Never guess it.

| Input | Why | Detail |
|---|---|---|
| Ads Manager export, campaign and ad set level, last 28 days and the 28 before (weekly rows if possible) | Every rule below is judged on weeks | Columns: Delivery, Attribution setting, Bid strategy, Budget, Amount spent, Impressions, CPM, Link clicks, CTR (link click-through rate), Landing page views, Frequency, Results, Cost per result, Purchases conversion value, Purchase ROAS, Last significant edit |
| Store numbers for the same dates | Meta grades its own homework | Orders, net sales (after VAT, discounts and refunds), new-customer orders, and sales from orders with Meta UTMs if available |
| Contribution margin or break-even ROAS | Sets the floor for any ROAS goal | Use the `break-even-roas` skill. Break-even uses contribution margin on the same revenue basis as the ROAS, because gross margin ignores shipping, fees and returns and makes losing ads look profitable |
| Screenshots | Settings exports do not show | Campaign setup (Advantage+ on or off per lever), Advertising settings (audience segments, account controls), Events Manager Purchase event (Pixel, Conversions API, Event Match Quality) |
| Monthly spend, AOV, purchases per week | Decides what structure the account can feed | |

With tools: if an ads MCP server or the Marketing API is connected, pull the same fields yourself. Since 12 Jan 2026 the Ads Insights API no longer returns 7-day view or 28-day view windows.

## 2. Route the question

| The person asks about | Section |
|---|---|
| Structure, Advantage+, new vs existing customers | 3 |
| Learning, "Learning limited" | 4 |
| Budget, scaling, overspend | 5 |
| Bid strategy, ROAS goal, cost cap, bid cap | 6 |
| Placements, Audience Network | 7 |
| Creative volume, creative diversity | 8, then the `ad-creative-testing` skill |
| Attribution, "reported ROAS changed" | 9, and `diagnose-ad-performance-drop` for a full drop diagnosis |
| Conversions API, match quality, duplicate purchases | 10 |
| "Check my account" | 3 to 10 in order, then the mistakes table in `references/mistakes-and-changes.md` |

## 3. Structure

Meta says Advantage+ sales campaigns replaced Advantage+ shopping campaigns (ASC) and are "the most efficient way for advertisers using the sales objective to drive online sales". The most advanced optimizations are on when Advantage+ audience, placements and campaign budget are all on.

Advantage+ is now a state per lever, not a campaign type (Meta):

| Lever | Stays on when | Turns off when |
|---|---|---|
| Budget | Campaign budget is used, with one or several ad sets, spending limits allowed | Several ad sets without campaign budget |
| Audience | Your inputs are suggestions. You may raise minimum age up to 25 or exclude a custom audience | "Further limit the reach of your ads" with "Use as a suggestion" unticked |
| Placements | No ad set placement exclusions | Any ad set placement exclusion, or opting out of mobile or desktop |

Account-level controls do not change the Advantage+ state. Manual features are still available.

Default build for a store:
1. One prospecting Advantage+ sales campaign with campaign budget, broad audience, and many different ads in few ad sets. Meta says "By combining similar ad sets, you also combine learnings" and advises breakdowns instead of ad sets split by audience, small geographic areas, placement or language.
2. Make a separate campaign only for a reason Meta's docs give: a different bid strategy (one per campaign), different budget schedules, a business constraint account controls cannot express, or retargeting (Meta does not recommend Advantage+ audience for retargeting). Practitioners also split acquisition from retention, and run a separate cost cap or bid cap campaign with the same proven ads.
3. Each ad set must be able to reach about 50 results a week (section 4). If it cannot, merge.

Advantage+ vs manual, sources disagree. Meta reports 9% better cost per conversion on average. Haus, which sells incrementality tests, ran 640 of them from 2024 to mid-2025: Advantage+ reported 2.4% higher ROAS than manual but drove 12% lower DTC incremental ROAS, and 58% of brands saw higher incremental ROAS on manual. Both sides have an interest. Default to Advantage+; if spend allows, test it against manual on store sales or a lift test, not on Meta's reported ROAS.

New vs existing customers (Meta):
- The existing customer budget cap is gone: "no longer available. You can still do the same thing manually."
  - Spend nothing on existing customers: campaign budget plus a custom audience exclusion under Controls.
  - Cap the share: two ad sets under one campaign budget. Ad set 1 includes the existing-customer audiences ("Use as a suggestion" unticked) and has an ad set spending limit. Ad set 2 excludes them and runs the same creative.
- Define "existing" in Advertising settings, Audience segments (new, engaged, existing customers). Segments now apply to all sales campaigns. Read the audience segment breakdown to see where spend goes.
- Customer lifecycle strategy, ad set level: "Acquire new customers", optionally excluding existing and engaged audiences. Meta warns it "may increase your cost per result" and says: "We recommend evaluating performance using your new customer metrics (new customer CPA) from your measurement tools." A 180-day definition of "new" seen online comes from a vendor, not Meta.
- API users: legacy ASC creation fails from Marketing API v25.0; in v26.0 legacy campaigns cannot be edited and campaigns using `existing_customer_budget_percentage` are paused. "Migration resets learning." The release dates of v25 and v26 are not verified here.

Detail: `references/structure-and-budgets.md`.

## 4. Learning phase

Meta says an ad set exits learning "as soon as they can deliver stably. This usually occurs after about 50 results in the week after the ad set's last significant edit." Also: "You shouldn't try to avoid the learning phase completely."

| Always significant (Meta) | Significant only if large (Meta) | Not a reset (Meta, campaign budget) |
|---|---|---|
| Any change to targeting, ad creative or optimization event; adding a new ad; pausing the ad set 7 days or longer; changing bid strategy | Budget amount, ad set spending limit, bid control, cost per result goal or ROAS goal amount. Meta's example: \$100 to \$101 "isn't likely" to reset; \$100 to \$1000 "one or more ad sets may reenter" | Campaign budget shifting money between ad sets; adding an ad set; a significant edit to one ad set does not reset the others. But changing the campaign budget or the campaign bid strategy "might cause multiple ad sets ... to reenter the learning phase" |

"Learning limited" means the ad set "is unlikely to receive about 50 optimization events in the week after your last significant edit". Meta says it "isn't a penalty". Meta's causes: small audience, low budget, low bid or cost control, high auction overlap, an infrequent optimization event, "running too many ads at the same time". Meta's fixes, try in this order: combine ad sets and campaigns, expand the audience, raise the budget or bid control, then move to a more frequent event ("move from purchases to add to cart"). After the last one, check that purchases still follow, because Meta then optimizes for that event.

Rule: batch edits into one change, since each significant edit restarts the count.

## 5. Budgets and scaling

Meta says a daily budget is a weekly average: it "may spend up to 75% over your daily budget on some days" and "On a weekly basis, we won't spend more than 7 times your daily budget" (rolling out gradually). Judge spend and results by the week, never one day.

What Meta says about scaling:
- Goal-based bidding (cost per result goal or ROAS goal): "Before you scale, run your ... campaigns for at least 3 weeks." "Gradually increase budget. Change bids only after 1 week." "Wait at least 7 days after changing your goal before evaluating performance." Use weekly averages, on a window with 50 to 100 conversions.
- Meta gives no percentage for "gradually". **There is no Meta 20% rule.** Practitioner Jon Loomer has also shown Meta in-product messages such as "You can increase your daily budget up to \$179 without reentering the learning phase" on a \$100 budget.
- Why cost rises with spend: "The delivery system seeks the highest volume opportunities first. When those lower cost opportunities run out, the system may move on to more expensive options."

What practitioners do (say it is a habit):
- Foxwell Digital: raise 20 to 25% at a time and wait a full day; 20 to 30% a week only while contribution margin, new-customer CAC, payback and the new/returning split are healthy; 10 to 15% with one weak metric; hold with two or more; stop if margin or payback is red.
- Common Thread Collective (CTC): value optimization with a minimum ROAS or cost cap and an inflated budget; widen the "bid surface" by duplicating proven campaigns into cost cap or bid cap versions with the same creative.

Procedure:
1. Scale only what beats target on store numbers, not only Meta's, for two straight weeks with tracking healthy.
2. For goal-based campaigns, diagnose first (Meta's guidance):

| What you see | Meta's suggested move |
|---|---|
| Bid constrained, significant weekly budget left | Loosen the goal 5 to 10% (raise cost per result goal or lower ROAS goal) |
| Budget fully spent, CPA above target | Tighten the goal 5 to 10% |
| Underspending, CPA worse than target | Consolidate ad sets to reach 50 to 100+ weekly conversions |
| More budget does not spend | The goal binds: loosen it, update creative or expand the audience |

3. Pick a step size and say it is a practitioner habit (Foxwell's 20 to 30% a week is one example).
4. After each step, compute marginal ROAS on store revenue: (revenue after minus revenue before) divided by (spend after minus spend before), per week. Stop stepping when the best estimate of marginal ROAS falls under break-even, even if the average still looks fine; if its range spans break-even, hold and extend the window. The `cut-keep-or-scale` skill has the full verdict rules. The will-it-scale skill has the range on that number and the step size you can actually measure.

## 6. Bid strategies

| Strategy (Meta's name) | Meta's description | Meta's guidance |
|---|---|---|
| Highest volume | Spend the full budget for the most results | Only strategy that supports the built-in creative test |
| Highest value | Spend the full budget for the most purchase value | When "ROAS per sale doesn't matter" |
| Cost per result goal (cost cap) | Average cost near your goal | Start "10–20% higher than your average cost per result"; set "the most you're willing to pay per result" |
| ROAS goal (minimum ROAS) | Keep ROAS near an average | Start "10–20% lower than your average ROAS"; set "the lowest ROAS you can accept" |
| Bid cap | Maximum bid in every auction | "Recommended only for advanced advertisers who can accurately predict conversion rates" |

Meta recommends "50–100 or more weekly conversions" for goal-based bidding, and says adherence "is not guaranteed". With no history, run Highest volume or Highest value for about 2 weeks first. Do not bid lower on your best audiences (Meta: it "doesn't improve cost efficiency"); use value rules instead.

Setting a ROAS goal from break-even:
- In Meta's ROAS goal, 1.00 means purchase value equals spend. Profit break-even is higher.
- Meta measures the goal on its own attributed value within the attribution setting.
- Meta-basis floor = store break-even ROAS x (Meta-reported purchase value / store-matched net revenue for the same ads and days). Without matched store revenue, say the floor is approximate. With a lift test, CTC's version is the same arithmetic: platform target = business target / incrementality factor.
- If Meta's start hint (10 to 20% under average ROAS) lands below that floor, use the floor and expect underspend: goal-based bidding "prioritizes respecting your target over additional scale".

## 7. Placements and account-level controls

- Meta says that for Sales, Leads and App promotion, "you no longer choose placements manually at the ad set level" (rolled out gradually). Meta's page says Awareness, Traffic and Engagement are not affected; Jon Loomer reported on 27 Oct 2026 that Engagement lost it too. Check the account.
- Meta's replacements: media per placement (up to 10 images and videos per ad), placement value rules to raise or lower bids by placement, and account-level placement exclusions by objective covering Audience Network, Facebook Marketplace and Facebook right column.
- Account-level controls also set locations, minimum age, brand-protection exclusions and employee exclusion. Changes reach existing campaigns within up to 48 hours and do not turn Advantage+ off.
- So "exclude Audience Network" now happens in account controls, not the ad set. Decide from a placement breakdown judged on cost per result over a week, and remember the breakdown effect (section 9).

## 8. Creative, in short

- Meta (22 Apr 2025, on its Andromeda retrieval engine): creative diversification is "creating a wide range of ad creatives with different themes, messages, and visuals", and "The biggest constraint you can put on your Meta strategy is the constraints you place on your creative process."
- Meta for Business (19 Nov 2024): at least 20 diversified ads in ASC, 20 to 30% of budget on testing new ads, new ads weekly. The Help Center also says "avoid high ad volumes". They fit if the count is ads, not ad sets.
- The "Creative diversity" column (from about 26 Aug 2026, per CTC) rates ad sets Low, Medium or High; Meta calls it "estimated and in development" and has not published the method.
- One ad holds up to 10 creative assets. Dynamic creative is gone for Sales ad sets (since June 2024); flexible ad format replaces it.
- Advantage+ creative enhancements: Meta says some "may be turned on by default" and "Add product browsing" may send people to an experience on Facebook and Instagram before your site. PPC Land reports Meta's notices that product browsing was added to existing ads from 28 Oct 2026 (switch off per ad in "Advantage+ Creative and Destination settings") and that terms from 30 Oct 2026 make advertisers "solely responsible" for AI changes. Audit each ad's settings and screenshot them.

## 9. Attribution and reported numbers

Meta's options now: Standard, Incremental and Custom models. Standard windows: click-through 1 or 7 days after a link click, view-through 1 day, engage-through 1 day after a non-link click (including a 5-second video play). The default for website conversions is 7-day click, 1-day engage-through, 1-day view (per Jon Loomer).

| Date | Change | What it does to numbers |
|---|---|---|
| 12 Jan 2026 | Ads Insights API stops returning 7-day view and 28-day view | Tools that pulled those windows change. Default Ads Manager numbers do not |
| Announced 3 Mar 2026, rollout from about 18 Mar | Click-through counts link clicks only. Other clicks move to 1-day engage-through. Conversions 2 to 7 days after a non-link click are no longer reported | CTC, 50 accounts: reported 7-day-click ROAS fell 13% on average. CTC: "A pre-change target of 2.0x should become approximately 1.74x" |

Rules:
- Meta says results "cannot be compared" across ad sets with different attribution models; use Compare Attribution Settings. Re-benchmark any target set before mid-March 2026.
- Meta says: "If using external analytics tools, evaluate performance in those tools." See `platform-vs-store-roas` for reconciling.
- Breakdown effect (Meta): an ad or placement with a higher average cost per result may be the cheapest at the margin. Judge at campaign level with campaign budget, ad set level with ad set budgets.
- Incremental attribution predicts whether an ad caused a conversion. Haus found it beat Standard in 43% of tests in 2024 to 2025, then 1.26x pooled from Jul 2025 to Jun 2026 (DTC 1.38x, omnichannel 1.02x), and says "test for yourself".
- Custom attribution (may not be available yet): you share per-purchase credit through the Conversions API or a partner (Adobe, Northbeam, Rockerbox, Triple Whale); new campaigns only; 1 to 2 weeks of signals first.

Detail: `references/measurement-and-capi.md`.

## 10. Conversions API and match quality

Check in this order (Meta's best practices unless labeled):
1. Pixel and Conversions API both send Purchase, the same events, when they happen.
2. Deduplication: the browser `eventID` equals the server `event_id`, with the same event name. Meta deduplicates only within 48 hours of the first event.
3. Website server events carry `client_user_agent`; all events carry `external_id` and `event_id`; `em`, `ph`, `client_ip_address`, `fn`, `ln` improve matching; refresh `fbp` and `fbc`.
4. Event Match Quality (out of 10) on Purchase. Practitioners: CTC says keep it at 7 or higher; Jetfuel (29 accounts) found it "did not predict ROAS" past about 7. The Poor/OK/Good/Great bands on vendor blogs are not confirmed as Meta's.
5. Completeness: compare purchases Meta receives per day with store orders per day. CTC: "Receiving only 80% of purchases means optimizing on incomplete data." Meta says Events Manager "Total events" are not deduplicated and include organic traffic, so they are not a dedup check; Ads Manager counts are.

## 11. How to answer

1. **Verdict** in one sentence: what to do.
2. **Numbers** that prove it, each labeled Meta-reported or store, with dates.
3. **Next step**: one action and the date to re-check.
4. **Watch**: what would change the verdict.
Label every rule as Meta's or a practitioner's. Name missing numbers and ask for them.

## 12. Worked example (made-up numbers)

> Advantage+ sales campaign, Highest value, campaign budget \$1,000 a day, live 5 weeks, out of learning, 7-day click / 1-day engage-through / 1-day view. Last 7 complete days: spend \$7,000, 140 Meta purchases, \$21,000 Meta purchase value (Meta ROAS 3.0x). Store orders with this campaign's UTMs: \$16,800 net (store ROAS 2.4x). Contribution margin 50% on net sales, so break-even ROAS is 2.0x. Question: "Can I scale, and should I switch to a ROAS goal?"
>
> **Verdict:** scale in steps on Highest value; a ROAS goal is optional. **Numbers:** store ROAS 2.4x vs break-even 2.0x; 140 purchases a week is well past Meta's ~50. **If they want a ROAS goal:** Meta claims 1.25x what the store matched (\$21,000 / \$16,800), so the Meta-basis floor is 2.0 x 1.25 = 2.5. Meta's start hint is 10 to 20% under 3.0 = 2.4 to 2.7, so 2.5 to 2.7. Switching bid strategy is a significant edit, and Meta says run goal-based campaigns 3 weeks before scaling, so it delays scaling. **Next step:** \$1,000 to \$1,200 a day (20%, a practitioner habit), judged after 7 days. Expect some days near \$2,100 (up to 75% over). **Watch:** if week 2 shows \$19,320 store revenue on \$8,400 spend, marginal ROAS is \$2,520 / \$1,400 = 1.8x, under break-even: go back to \$1,000 and work on creative instead.

## Tools that help

- Any spreadsheet works for every step above. If you want store-verified numbers every day without spreadsheets, TrueROAS (made by the team behind these skills) matches every order to the visits and ads behind it, counts each order once, and shows it next to what Meta reports, including new vs returning customers and break-even ROAS: trueroas.com. It tracks clicks, so it cannot see view-only conversions.
- For server-side events, TrueROAS (made by the team behind these skills) can send your store orders to Meta's Conversions API.

## References

- `references/structure-and-budgets.md`: Advantage+ detail, existing customers, ad limits, campaign vs ad set budget, practitioner structures.
- `references/learning-and-scaling.md`: learning phase, bid strategies, Meta's scaling guidance next to practitioner rules.
- `references/measurement-and-capi.md`: attribution models and windows, 2026 changes, why Meta differs from the store, Conversions API, lift tests.
- `references/mistakes-and-changes.md`: money-wasting mistakes and a dated 2024 to 2026 change log.
- `references/sources.md`: every fact with its URL and date read.
