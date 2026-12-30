# Pacing

Read on 5 Nov 2026. Check the platform's current help page before relying on a detail. Sources in [sources.md](sources.md).

## How each platform spends a daily budget

### Meta

- A daily budget is "an approximate amount to spend per day over the course of the week starting Sunday and ending Saturday".
- Meta "may spend up to 75% over your daily budget on some days". "On a weekly basis, we won't spend more than 7 times your daily budget." Meta says this is rolling out gradually.
- **Changing the budget mid-day:** Meta sets a new target for the rest of the day; the day's spending limit is 75% more than the highest daily budget in place that day.
- **Changing the budget mid-week:** the limit for the rest of the week = new daily budget x days left + up to 25% of the daily budget. Meta's example: from $100 to $50 at the start of Wednesday, it won't spend more than $212.50 from Wednesday to Saturday. The days before the change are treated separately.
- **Lowering a budget late in the day:** the system "may not have enough time" to slow down, so the day can already be over the new budget.
- **Lifetime budgets:** when lowering one, keep it at or above what has been spent plus 10% of the last 2 days' spend.
- **Budget scheduling** (daily budgets only) raises the budget for set periods and reverts afterwards; detail in the sale-period-ads skill.

### Google

- A campaign "might spend up to twice your average daily budget" on a day.
- "At the end of the month, you will have spent no more than 30.4 times your average daily budget."
- Campaign total budgets (a fixed amount over set dates) exist for Search, Standard Shopping, Performance Max, Demand Gen and YouTube. Google "tries to spend your budget evenly over the duration"; minimum duration recommended 3 days (7 for Demand Gen and YouTube), maximum 90 days for Search, Shopping and PMax.
- Budget changes take effect immediately and do not trigger Learning.

### TikTok

- Change a budget no more often than every two days; at most +40% per change during learning and +30% after (budget page, July 2026). The best-practices page (Aug 2026) says "within the 50% range". Use the stricter.
- You cannot switch between daily and lifetime budget once live. Campaign budget should not be lower than ad group budget.

## Formulas

```
Daily budget             = monthly campaign budget / days in the month
Planned to date          = monthly budget x days elapsed / days in the month
                           (or the sum of the planned weekly amounts, if weeks differ)
Pace                     = actual spend to date / planned to date
Required daily from now  = (monthly budget - spent to date) / days left
Projected month          = spent to date + current daily run rate x days left
```

Judge Meta pace by its Sunday-to-Saturday week and Google pace by the month. A single day says little on either.

> **Example (made-up).** Google campaign, €600 average daily budget, 30-day month. On day 10, spend is €7,300 against €6,000 planned (122%). Days of up to €1,200 are allowed, and the month is capped at 30.4 x €600 = €18,240. At the current run rate the month lands near €21,900, above the cap, so Google will slow down on its own; the real question is whether the extra early spend was profitable.

## The false-alarm gate in detail

Run before any pacing or performance flag. Hold the flag back, say which check applied and when the number becomes readable. A check delays a flag; it never deletes it.

| # | Check | Hold the flag when |
|---|---|---|
| 1 | Platform allowance | The deviation fits the platform's own rule judged over its own period: Meta day up to 75% over, week within 7x; Google day up to 2x, month within 30.4x |
| 2 | Partial day | The number covers today, or the first or last partial day of the period |
| 3 | Tiny base | Fewer than about 5 orders in either period, or a percentage change on a very small amount (our start value) |
| 4 | Too young | Under 7 days since launch or the last significant edit; on Google, under 2 conversion cycles or 2 weeks after a change |
| 5 | Recent edit | A budget change or significant edit landed inside the settling window, so the period mixes two settings |
| 6 | Not final | Recent days whose conversions are still arriving (Google reports conversions on the click date), intra-day numbers, or data not yet restated |

If a flag survives: the number, the period, how far outside its normal range, the likely cause, and one action.

| Pattern | Look at first |
|---|---|
| Underspend on a target-based strategy | The target binds: Google target-limited, Meta Bid limited. Loosening the target raises spend and lowers the margin |
| Underspend everywhere | Disapprovals, billing or payment failures, Learning limited, a paused catalogue or feed |
| Overspend beyond the allowance | A budget edit, a new or reactivated campaign, a shared budget, a currency mix-up, or a unit slip (cents vs units; Google API `cost_micros` divided by 1,000,000) |
| Spend on pace, sales down | Not a pacing problem: use the diagnose-ad-performance-drop skill |
