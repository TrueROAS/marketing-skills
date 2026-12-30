---
name: weekly-ads-report
description: Builds a weekly ads report for an e-commerce store from store and ad platform exports. Covers the seven numbers a founder should read each week (store sales, ad spend, MER, aMER or new-customer ROAS with cost per new customer, new vs returning customers, contribution after ads, and platform-claimed vs store-verified ROAS per channel with tracking health), how to compute each from exports, a ready-to-paste template, and rules for what to flag and what is only noise. Use when someone asks for "a weekly report", "a Monday ads report", "how did my ads do last week", "what numbers should I check every week", "week over week ROAS", "summarise my Meta and Google results", "a client report for my agency", "a KPI sheet for my ads", or pastes store and ad exports and wants a summary with decisions.
---

# Weekly ads report

A weekly report exists to make one or two decisions, not to show every number. It leads with the store's own sales, judges the ads against the store's break-even, and flags only what is real. Platform numbers appear, labelled, next to store numbers; they never replace them.

## Step 1: Get the inputs

Ask for what is missing. A report built on a guess is worse than a short one.

| Input | From | Needed for |
|---|---|---|
| Orders for the week and the four weeks before: date, total, tax, discounts, shipping, refunds, currency, and whether it was the customer's first order | Store order export | Sales, AOV, new vs returning |
| Same week last year, if the store is seasonal | Store order export | Seasonal comparison |
| Per platform and campaign: spend, purchases, purchase value, attribution setting | Ads manager exports | Spend, platform claims |
| Orders credited per channel by click (UTMs or click IDs), one order counted once | GA4, the order export, or a tracking tool | Store-verified ROAS |
| Contribution margin % (or break-even ROAS) | The break-even-roas skill | Every judgement |
| Notes: promotions, launches, stock-outs, site or tracking changes, setting changes | The person | Explaining moves |
| Change history for the week: edits, new ads, bid or goal changes | Each ads manager | The false-alarm gate (Step 4) |

## Step 2: Set the period

- Use the last complete week (for example Monday to Sunday) in the store's time zone. Compare with the week before, the four-week average, and the same week last year for seasonal stores.
- Same weekdays, same length. Never compare a partial week.
- Platform numbers for the last few days are still filling in: Google reports conversions on the click date and they can arrive up to 90 days later. Mark recent platform numbers as provisional.

## Step 3: Compute the seven numbers

| # | Number | Formula | Line to judge it against |
|---|---|---|---|
| 1 | **Sales (store)** | Order totals - tax - refunds (- shipping, if pass-through) | Last week, 4-week average, same week last year |
| 2 | **Ad spend** | Sum of all platforms, in one currency; also per channel | The plan |
| 3 | **MER** | Sales / total ad spend | Break-even MER (1 / CM%) |
| 4 | **aMER and cost per new customer** | New-customer sales / total ad spend; total ad spend / new customers | First-order break-even (1 / CM%); first-order contribution per new customer |
| 5 | **New customers** | Count, and new-customer share of sales | Last week, 4-week average |
| 6 | **Contribution after ads** | Sales x CM% - ad spend (in money) | Zero, and the profit goal |
| 7 | **Platform-claimed vs store-verified, per channel** | Gap ratio = platform-claimed revenue / store-verified revenue; plus one line on tracking health | The channel's own range over the last four weeks |
| 8 | AOV (optional) | Sales / orders | Show only when it moved |

Rules for the numbers:

- One revenue basis everywhere: excluding VAT, after refunds. Revenue with VAT over spend without VAT overstates ROAS by the VAT rate.
- Two currencies never share a total. If spend and sales are in different currencies, convert first or skip MER and say why.
- If costs are missing, skip number 6 and show MER against break-even MER with the assumed CM% stated.
- Label every platform number with the platform and its attribution setting. Never call a platform's number "sales".
- Per-channel detail and how to pull each number from each export: [references/metrics-from-exports.md](references/metrics-from-exports.md).

## Step 4: Decide what to flag

Rank flags in this order. Tracking always comes first, because every number below a broken tracker is wrong.

| Priority | Flag when | Say |
|---|---|---|
| 1 | A channel's gap ratio is outside its four-week range; or store orders and platform purchases moved in opposite directions; or a platform shows sales the store does not | Tracking or a setting may have changed. Check before judging that channel |
| 2 | MER below break-even MER | Sales did not cover ad spend after variable costs: contribution after ads was negative |
| 3 | aMER below first-order break-even, or cost per new customer above first-order contribution | Each new customer cost more than the first order earned. Fine only if the store has a payback plan |
| 4 | MER steady or up while aMER falls | Returning customers are carrying the week; acquisition got weaker |
| 5 | Spend above plan | Meta may spend up to 75% over a daily budget on some days, but not more than 7 times the daily budget in a week; check the week, not the day |
| 6 | An attribution setting, model or platform measurement change inside the window | Numbers before and after are not comparable |
| 7 | A promotion, launch, holiday or stock-out | Explain the move; compare with the same week last year |

**The false-alarm gate.** Before any flag goes in the report, run six checks. If one applies, hold the flag back, write one line saying which check stopped it and when the number becomes readable. Flags that train a founder to ignore the report cost more than a late flag.

| # | Hold the flag when | Why |
|---|---|---|
| 1 | Spend is above plan on some days but the week is within the platform's allowance | Meta may spend up to 75% over a daily budget on some days, but not more than 7x the daily budget in a week: judge spend by the week |
| 2 | A first or last day in either window is partial, or a week has no tracked data at all | A partial day reads as a drop; a week with no data is a tracking gap, not a collapse |
| 3 | The base is tiny | Inside the noise band below; under 5 orders in either week; under 5,000 impressions or 100 clicks for a CTR read (these three are starting values, not rules) |
| 4 | The campaign or ad is too young | Under 7 days old (a starting value), or still learning: Meta needs about 50 results in the week after the last significant edit; TikTok's volatility declines after about 25 results or 7 days |
| 5 | An edit landed inside the window | Meta: adding an ad, changing targeting, creative, optimization event or bid strategy restarts learning. Google: a new bid strategy or goal triggers learning of up to 7 days, and results converge over 1 to 2 conversion cycles |
| 6 | The number is not final yet | Google reports conversions on the click date and they can arrive up to 90 days later; the newest platform days are still filling in |

A check delays the flag; it never deletes it. Tracking flags (priority 1) still go first, because a tracking break can look like any of the six.

**Do not flag noise.** A week-over-week change in order count smaller than this is within counting noise alone:

| Orders a week | Change that is only noise |
|---|---|
| 50 | about ±40% |
| 100 | about ±28% |
| 200 | about ±20% |
| 400 | about ±14% |
| 1,000 | about ±9% |

Revenue and ROAS move more than order counts, so treat these as the minimum.

## Step 5: Write the report

Lead with the verdict and the decision. Keep it to one screen. Full template with optional sections: [references/templates.md](references/templates.md).

```
Weekly ads report: <store>, <start> to <end> (sales excl. VAT, after refunds)

Verdict: <one sentence: what happened and why>.
Decision: <one action, with who and when>.

| Number                      | This week | Last week | 4-wk avg | Line            |
|-----------------------------|-----------|-----------|----------|-----------------|
| Sales                       |           |           |          |                 |
| Ad spend                    |           |           |          | plan            |
| MER                         |           |           |          | break-even x.xx |
| aMER                        |           |           |          | break-even x.xx |
| Cost per new customer       |           |           |          | first-order €xx |
| New customers (share sales) |           |           |          |                 |
| Contribution after ads      |           |           |          | €0 / goal       |

| Channel | Spend | Platform ROAS (setting) | Store-verified ROAS | Gap ratio (4-wk range) | New-customer ROAS |

Flags (ranked): 1. ... 2. ...
Held back by the false-alarm gate: <flag, check, readable on date>.
Notes: promotions, launches, changes.
Missing: <inputs not available and which numbers they affect>.
```

For ad-level calls (cut, keep, scale), use the cut-keep-or-scale skill and list its verdicts under the flags. For a drop that needs explaining, use the diagnose-ad-performance-drop skill.

## Cadence

A suggested rhythm, not a rule:

| When | What |
|---|---|
| Daily, a glance | Yesterday's sales vs the trailing 7 days, spend pacing, tracking health. No budget decisions on one day |
| Weekly | This report, and cut, keep or scale calls |
| Monthly | Contribution after ads for the month, next month's budget by objective, repeat-purchase cohorts |
| Quarterly or twice a year | An incrementality test, a returns review, LTV by channel |

## Worked example (made-up numbers)

> **Example only. All numbers are invented.** CM 50%, so break-even MER and first-order break-even aMER are 2.0x. First-order contribution €40 per new customer (AOV €80).
>
> | Number | This week | Last week | Line |
> |---|---|---|---|
> | Sales | €52,000 (650 orders) | €48,000 (600 orders) | |
> | Ad spend | €16,000 | €15,000 | plan €16,000 |
> | MER | 3.25x | 3.20x | 2.0x |
> | aMER | 1.50x | 1.76x | 2.0x |
> | Cost per new customer | €53 | €45 | €40 |
> | New customers (share of sales) | 300 (46%) | 330 (55%) | |
> | Contribution after ads | €10,000 | €9,000 | €0 |
>
> | Channel | Spend | Platform ROAS | Store-verified ROAS | Gap ratio (4-wk range) |
> |---|---|---|---|---|
> | Meta (7-day click, 1-day view) | €10,000 | 3.8x | 2.2x | 1.73 (1.6 to 1.8) |
> | Google (data-driven) | €5,000 | 4.0x | 2.8x | 1.43 (1.3 to 1.5) |
> | TikTok (7-day click, 1-day view) | €1,000 | 3.0x | 0.6x | 5.0 (2.0 to 2.5) |
>
> **Verdict:** a profitable week overall (MER 3.25x, €10,000 after ads), but new customers got more expensive and returning customers carried it.
>
> **Flags:** (1) TikTok's gap ratio jumped to 5.0 from its usual 2.0 to 2.5: check pixel and Events API deduplication before judging TikTok. (2) aMER 1.50x is below the 2.0x first-order break-even; each new customer cost €53 against €40 earned on the first order. (3) Sales rose 8% on about 600 orders a week, inside the ±11% noise for that volume: not a real change yet.
>
> **Decision:** hold total spend flat this week, fix TikTok tracking, and move prospecting budget toward the campaigns with the best new-customer ROAS.

## Tools that help

Works with pasted exports and a spreadsheet; the formulas above fit in one sheet. An ads MCP server or scheduled exports save the copy-paste. If you want this every week without spreadsheets, TrueROAS (made by the team behind these skills) shows store-verified ROAS next to what each platform reports, with new vs returning customers per channel: trueroas.com.

## References

- [references/metrics-from-exports.md](references/metrics-from-exports.md): how to pull each number from the store and each platform.
- [references/templates.md](references/templates.md): the full template, client version and daily glance.
- [references/sources.md](references/sources.md): every fact with its source and date.
