# Bidding, learning and scaling

As of 5 Nov 2026. URLs in `sources.md`. "Unverified" means seen only in a search summary.

## Strategies

**Maximize conversion value (no target).**
- "Tries to fully spend your average daily budget". If you spend well below budget today, it "could significantly increase your spend" (Google).
- Needs transaction-specific values. For Search and Shopping, put the values in the Conversions column and wait 1 to 2 conversion cycles before switching.
- Device -100% adjustments still apply. Other bid adjustments are bypassed.

**Target ROAS.**
- "Will try to keep your conversion value per cost equal to the target ROAS you set" (Google). Entered as a percentage: "$5 in sales for each $1 spent" is 500%.
- Search and Shopping need at least 15 conversions in the past 30 days.
- Report values for "4 weeks or 1-2 conversion cycles, whichever is longer" before setting a target, and base the first target on historical ROAS.
- Target changes apply immediately. Give each one 1 to 2 conversion cycles, and leave the latest conversion-delay period out of the evaluation.
- PMax cannot use a portfolio strategy.
- Lower the target for more volume, raise it for efficiency (Google).

**Target CPA.** For e-commerce, use it when order values are flat or unknown. Optmyzr's 2024 study found Maximize conversion value gave better ROAS and Maximize conversions better CPA (practitioner).

**Names.** In Jun 2026 Google renamed "Maximize conversions with a Target CPA" to **Target CPA** and "Maximize conversion value with a Target ROAS" to **Target ROAS**. "The underlying bidding behavior remains exactly the same."

**Bid Target Adjustment Tool** became available 6 Jul 2026 (Google).

## How much data before judging

| What | Google says |
|---|---|
| Evaluate Smart Bidding | Over "at least 30 conversions", "50 conversions for Target ROAS", over "a month or longer". This is an evaluation window, not a start requirement |
| Start Target ROAS (Search, Shopping) | 15 conversions in the past 30 days |
| After a change | "2 conversion cycles or a 2 week window (whichever is longer)" |
| One-click Target ROAS experiments (Shopping) | 30 days if conversion delay is under 7 days, 60 days if over 21 |
| New PMax | At least 6 weeks |
| Demand Gen | 50 conversions; about a month without changes |
| Recent days | Leave out the latest conversion-delay days |

## Learning

From Google's "Duration of the learning period" page:

- Learning status "never lasts more than 7 days".
- Triggers: a new bid strategy, a change in composition, a goal change.
- Budget, target, creative and targeting changes "never remove your historical data or trigger 'Learning' status".
- Performance "typically converges ... within 1 to 2 conversion cycles".
- "Ensure daily budgets are sufficient so the system has room to optimize."

So "my campaign is learning again because I raised the budget 30%" is wrong for Google. A big budget or target change still changes spend and volume, and that is what to watch.

## How far to move a target

- Google gives no percentage. It says "a major change in targets can have a similarly sized impact on spend or volume", and to avoid "multiple target changes within a single conversion cycle unless there is a clear business need".
- Practitioners: raise gradually when beating target by about 20% and wait two weeks between steps (Practical Ecommerce, unverified); treat changes over 30% with care, split them and watch 30 days (Smarter Ecommerce, unverified).
- Any "20% per step" rule is practitioner, not Google. A 48 to 72 hour wait is shorter than many stores' conversion cycle, so on Google wait at least one conversion cycle.

## The August 2026 change to target bidding

- From 17 to 27 Aug 2026, budget-limited Target CPA and Target ROAS campaigns (and Demand Gen Target CPC) "optimize more consistently toward their set target" instead of beating it. Applies to Search, Shopping, PMax, Demand Gen and Travel.
- Campaigns not limited by budget keep their current behavior.
- Google will not change budgets or targets for you. Don't add data exclusions or bid limits "solely in response" (Google FAQ).
- Smarter Ecommerce (sample size not disclosed): before the change about 55% of budget-limited campaigns beat their ROAS target, by a median of about 20%. By 31 Aug the median surplus was about zero (practitioner).
- One advertiser reported a Shopping campaign with a 300% target, which had been returning far more than that, lost sales after 17 Aug (PPC Land, practitioner).
- What to do, as practitioners list it: raise the budget until the campaign is no longer limited; reset the target to the ROAS the campaign actually delivers (for a campaign that was beating its target, that means a higher target); switch to Maximize conversion value without a target; or accept the drift.

## Smart Bidding Exploration

- A Target ROAS setting. "Start with a 10% ROAS tolerance" (Google).
- Needs broad targeting (non-brand broad, DSA or AI Max).
- "Will not be effective if campaigns are limited by budget."
- Test it with a campaign experiment. Google's own test figures (18% more converting query categories, 19% more conversions) are reported second-hand.

## Seasonality adjustments

- For "short events of 1-7 days"; they "may not work as well" for events of "more than 14 days" (Google).
- Available for Search, Shopping, Demand Gen and Display on Target CPA or ROAS, and for PMax on any strategy.
- Google's retail guide: use one when you expect a conversion-rate change of "more than 30%" within "less than 7 days", and only on campaigns with conversion history. For longer promotions, adjust targets by hand.
- Before peaks, a lower ROAS target "can help products get more views" (Google).

## Data exclusions

- Only for conversion data outages: a broken tag or failed uploads. Not for promotions or bad weeks (Google).
- Exclude by click date and cover the conversion delay. Google's example: an upload issue from 15 to 18 Oct with a 5-day delay means excluding 10 to 18 Oct.
- Adjust targets afterwards. Don't remove the exclusion. Backfill only for reporting, and only 5+ days after applying.

## Budgets and scaling

| Signal | Limited by | Lever |
|---|---|---|
| Status "Limited by budget", high Search lost IS (budget) | Budget | Raise the budget |
| Spends well under budget on Target ROAS or CPA | Target | Lower the ROAS target, or raise the CPA target. Google: "If volume of sales is your goal ... lower your ROAS target" |
| High Search lost IS (rank) | Rank | Bids, ad and landing page quality, feed, price |

- PMax impression share counts Search and Shopping impressions (Google). Exact lost IS definitions were read only in search summaries (unverified).
- Budget changes do not trigger Learning, and Google gives no percentage cap on a budget step.
- Use Performance Planner and the PMax budget report to model a change first.
- Campaign total budgets (a fixed spend over 3 to 90 days) opened to Search, Shopping and PMax in Jan 2026 as a beta (unverified).
- AI Max and Smart Bidding Exploration "won't be effective" while budget-limited.
- Set the ROAS target from margin: break-even ROAS uses contribution margin on the same revenue basis the ROAS uses (see the break-even-roas skill). Gross margin alone leaves out shipping, fees and returns and makes losing campaigns look profitable.
- When to split a campaign: different country or language, budget, ROAS target, or product group (new, bestseller, high margin). Otherwise keep one budget (Google). Brand gets its own Search campaign so it can be measured and capped.
