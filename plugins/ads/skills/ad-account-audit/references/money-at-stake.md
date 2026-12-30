# Sizing and ranking findings

The arithmetic below is plain algebra on the break-even definition, not a platform rule. All examples use made-up numbers.

## Why the formula works

Break-even ROAS = 1 / contribution margin (before ads), with ROAS and margin on the same revenue basis (excluding VAT, after discounts and refunds). Contribution after ads for a row is:

```
Contribution after ads = Revenue x CM - Spend
                       = Spend x (ROAS x CM - 1)
                       = Spend x (ROAS / Break-even ROAS - 1)
```

So a row below break-even loses `Spend x (1 - ROAS / Break-even ROAS)` per period.

Use the break-even-roas skill to get CM and break-even. Use store-verified ROAS (orders the store received, counted once), not the platform's claim, unless tracking is broken; if it is, fix tracking first and don't size waste yet.

## Formulas by finding type

| Finding | Money at stake per month | Confidence guide |
|---|---|---|
| Row below break-even | Spend x (1 - ROAS / break-even) | High if the cut-keep-or-scale verdict is "Cut" (high end of the noise range below break-even); otherwise it's not waste yet |
| Double counting or broken tracking | Show the platform's monthly spend as "spend steered by wrong data". Don't invent a loss | High when the evidence is a setting (two Primary actions, mismatched dedup IDs) |
| Brand search or retargeting never tested | Up to its monthly spend, labeled an upper bound | Low until a holdout or pause test |
| Unwanted placement or network | Spend there x (1 - ROAS there / break-even) when store data splits by placement or referrer; else the spend there as an upper bound | Medium; remember Meta's breakdown effect for in-platform breakdowns |
| Platform unproven (click-only below break-even, views above) | Spend x (1 - click-only ROAS / break-even), labeled "if views are worth nothing" | Medium or low |
| Spend outside markets the store sells to | That spend | High |
| Room to scale | Leave unquantified; give the step test that would measure marginal ROAS | n/a |

## Noise check before calling anything waste

Order counts are noisy. Before a "Cut", check the row against the noise table in the cut-keep-or-scale skill: with 10 orders the true rate could be roughly half to almost double what you saw; with 100 orders, about 20% either way. A row whose optimistic end is above break-even is "Keep" or "Too early", not waste.

## A floor next to the point figure

The formulas above give a best estimate. For a "lose at least" figure, put the high end of the row's ROAS range into the same formula: Spend x (1 - ROAS x high factor / break-even ROAS). For a row with zero orders, the floor is Spend - 3 x break-even CPA. The find-ad-waste skill has the factor table, the overlap rules (count each dollar once) and worked numbers.

## Ranking

1. Tracking and counting first, always.
2. Then money at stake x confidence (High = 1, Medium = 0.5, Low = 0.2 is a simple working weight; say you used it).
3. Then effort: minutes before days, reversible before irreversible.
4. Don't stack changes on one campaign inside one evaluation window. Sequence them.

## Example (made-up numbers)

Break-even ROAS 2.5x (CM 40%).

| Finding | Calculation | Money / month | Confidence | Weighted |
|---|---|---|---|---|
| Google tag and GA4 purchase both Primary | Spend steered: $25,000 | n/a, goes first | High | first |
| Three Meta prospecting ad sets at 1.4x, 60+ orders each | $9,000 x (1 - 1.4/2.5) | $3,960 | High | $3,960 |
| TikTok click-only 1.1x, platform 2.9x | $5,000 x (1 - 1.1/2.5) | $2,800 | Medium | $1,400 |
| Meta retargeting $8,000 at 6.0x, never tested | Upper bound | $8,000 | Low | $1,600 |
| Spend in two countries the store doesn't ship to | That spend | $600 | High | $600 |

Order: Google counting fix, Meta cuts, retargeting test, TikTok placement fix and holdout, country exclusion (a 2-minute fix, so do it in the same session as the first one).
