# Headroom signals by platform

What each platform shows that hints at room to scale, how reliable it is, and how it misleads. Read on 5 Nov 2026; platforms change these screens and pages often, so check the current help page before acting on a detail. Sources in [sources.md](sources.md).

No signal here is a marginal ROAS. Use them to decide where to look and to score E4; measure the step itself on store numbers.

## Meta

| Signal | What Meta says or shows | Use it as | How it misleads |
|---|---|---|---|
| Bid constrained, weekly budget left (cost or ROAS goal) | Meta: raise the cost goal or lower the ROAS goal 5 to 10%. A bigger budget "may not be enough" if the goal limits delivery | Strong sign the budget is not the constraint | Loosening the goal lowers marginal ROAS |
| Creative limited, Creative fatigue | Cost per result above your past ads (limited), or 2x or more (fatigue) | Creative, not budget, is the limit: make new, different ads before adding budget | Fatigue is judged on cost per result, not frequency |
| Spending the full budget | Delivery columns | Needed for "budget is the constraint" | Says nothing about the margin |
| Cost per result on the last step | Compare equal windows before and after a step | Strongest Meta-native read | Needs enough conversions (math.md section 4) |
| Reach growth vs spend growth | Reach column | Reach elasticity = % change in reach / % change in spend on the last step. Near 0 means the step bought repeats | Reach saturating is not sales saturating |
| New-customer share | Audience segments breakdown (new, engaged, existing), once segments are set up | If the existing-customer share rises with spend, extra spend reaches people who would buy anyway | Needs customer lists defined |
| Weekly volume | Meta's Peak Season 2026 post, as reported by PPC Land: ad sets under about 50 conversions a week "ran about 28% more expensive per purchase" | Weak: no sample, period or method published; an association | Do not read as "add budget to reach 50 and costs fall 28%" |
| Budget recommendations | In-product "add $X" with a projected result. A practitioner reports Meta says the estimate comes from advertisers who took the recommendation (search excerpt, unverified) | A hint where to look | Advertisers who accept recommendations are not a random group |
| Opportunity Score | 0 to 100, based on how many recommendations you apply | Not a performance signal | Meta: it "does not reflect your actual or future performance, even if your score is high" |
| Delivery estimate curve | Spend vs estimated reach and results | Rough shape only | No accuracy published; results, not revenue |
| Estimated audience size | Eligible accounts for the targeting | Weak | Not a delivery forecast; barely binds with broad or Advantage+ audience |
| CPM | Standard column | Context | Meta: with conversion optimisation, CPM "may not be a good indicator of performance"; CPMs also rise seasonally |
| Frequency thresholds ("3 to 4") | None from Meta | Context only | Unsourced. Google researchers found "no tipping point" in exposure response |
| Breakdowns (placement, age, hour) | Breakdown columns | Never for scale decisions | Meta's "breakdown effect": a segment with a higher average cost can be the cheapest at the margin |

## Google

| Signal | What Google says or shows | Use it as | How it misleads |
|---|---|---|---|
| Search lost impression share (budget) | "The percentage of time that your ads weren't shown on the Search Network due to insufficient budget." Campaign level | The most direct headroom signal Google gives | Search only. Performance Max impression share counts Search and Shopping. The missing impressions are not equal to the ones you get: the bidder already took the best |
| Search lost impression share (rank) | Lost "due to poor Ad Rank" | High rank loss means budget is not the lever: bids, ad and landing page quality, feed and price are | Raising budget here mostly buys nothing |
| Limited by budget | Shown when "our simulations show you may miss out on 5% or more of your future weekly traffic" | Good, if the campaign is profitable at the margin | Since the 17 to 27 Aug 2026 rollout, budget-limited Target CPA and Target ROAS campaigns aim at the target instead of beating it, so "beating target while limited" no longer signals headroom |
| Target-limited | Spending well under budget on a target. Google: "If volume of sales is your goal ... lower your ROAS target" | Strong: the target, not the budget, binds | A lower target lowers marginal ROAS (math.md section 2) |
| Spend ceiling | Current spend / (1 - Search lost IS (budget)) | The most a budget raise can buy on Search at today's settings | A ceiling, not a forecast; extra impressions rarely convert at the same rate |
| Bid, budget and target simulators | What the last 7 days "would have" looked like at other settings, "assuming everything else ... stayed the same" | Directional | A look-back, not a forecast. Not shown when the campaign is Limited by budget, which is when you want to scale |
| Performance Planner | Forecast based on the last 7 to 10 days, adjusted for seasonality | Where to look | No accuracy figures published. Not for campaigns with a bid strategy change in the last 10 days |
| Optimization score, "raise budget" recommendations | Score from recommendations applied | Weak | Evidence on whether it tracks results is mixed and mostly vendor-run |
| "Missed growth" estimates, PMax budget report | Seen in trade press only | Unverified: do not use until confirmed on Google's own help page | |

## TikTok

| Signal or rule | TikTok's wording | Use it as |
|---|---|---|
| Learning | Volatility "typically declines after about 25 campaign results or 7 days" (June 2026 page) | Read nothing before this |
| Budget step limits | Budget page (July 2026): change no more often than every two days, at most +40% per change during learning and +30% after. Best-practices page (Aug 2026): keep budget "within the 50% range" of the previous budget after learning, wait at least 2 days | TikTok's own pages disagree; use the stricter 30% |
| GMV Max budget consumption | "Keep budget consumption below 80% and increase budgets when performance improves" | Consumption at or above 80% at your ROI target means the budget binds |
| GMV Max ROI target | "Lower ROI targets boost delivery and GMV, while higher targets may limit spend"; keep each setting at least three full days | Same trade-off as Google targets |
| GMV Max recommended budget | 2 x historical non-LIVE GMV / ROI target | A formula meant to keep the budget from binding, not a forecast |
| Recommendations | Budget-limited reminders and new-creative prompts, no method or impact numbers | Directional |
| Audience size tags | Estimate "does not represent the actual traffic your ad will receive" | Only flags very narrow targeting |
| Lagged lift | A Haus analysis of TikTok tests found "an additional 68% lift" after the test window | Do not judge a TikTok step on one week |

## What to trust, across platforms

| Trust more | Trust less |
|---|---|
| Measured cost per result or ROAS change after a deliberate step, on store data | Platform scores (Opportunity Score, Optimization score) |
| Google lost IS (budget) high with lost IS (rank) low | Simulators and planners when scaling beyond recent spend |
| Underspend on a target (the target binds) | Recommendation lift estimates from self-selected advertisers |
| TikTok GMV Max consumption at or above 80% at target | Frequency or CPM thresholds with no source |
| Reach still growing in step with spend | Estimated audience size |
| Stable new-customer share as spend rises | Segment and placement breakdowns |

## Scoring E4 from these

- **2:** the platform's own constraint points at budget. Google lost IS (budget) high and (rank) low, or Limited by budget; TikTok GMV Max consumption at or above 80% at target; Meta spending the full budget with reach growing on the last step and no Creative limited or fatigue.
- **1:** mixed signals.
- **0:** signals point to saturation or another constraint (lost IS mostly rank, target-limited, reach flat while spend rose, creative fatigue), or no signal was available (write MISSING).
