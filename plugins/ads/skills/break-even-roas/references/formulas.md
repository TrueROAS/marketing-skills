# Formulas and definitions

Every formula here uses one revenue basis: net revenue, meaning order totals minus VAT or sales tax, minus discounts, minus refunds (and minus shipping charged, if you treat it as pass-through). If you use another basis, use it on both sides of every ratio.

## Margin

| Metric | Formula | Notes |
|---|---|---|
| Gross margin | (net revenue - COGS) / net revenue | Too narrow for ad decisions: leaves out shipping, fulfilment, fees and returns |
| Contribution margin (CM) | net revenue - all variable costs | Variable costs: COGS, shipping you pay, pick and pack, packaging, payment fees, returns cost. Practitioners call this "fully loaded" contribution |
| CM1 / CM2 / CM3 | CM1 = revenue - COGS. CM2 = CM1 - fulfilment, shipping, payment fees (often returns). CM3 = CM2 - marketing | Not standardised. Vendors disagree on whether ads sit in CM2 or CM3, and some take refunds and VAT off before CM1. Always list the costs you included |

## Return ratios

| Metric | Formula | Break-even |
|---|---|---|
| ROAS (channel, campaign, ad) | credited revenue / spend | 1 / CM% on the same basis |
| Google target ROAS | conversion value / ad spend x 100% | Google's example: "$5 in sales for each $1 spent" is 500% |
| MER (blended ROAS) | total store revenue / total ad spend, all channels | 1 / CM% if new and returning orders share one CM% |
| aMER | first-time-customer revenue / total ad spend | 1 / CM% for a first-order target |
| New-customer ROAS (per channel) | new-customer revenue credited to a channel / that channel's spend | Same as aMER, per channel |
| POAS | contribution before ads / ad spend | 1.0 |

Variants to watch for:

- **aMER windows.** Some practitioners add repeat revenue to aMER, for example a "60-day aMER". Say which you use.
- **POAS.** Some define profit as gross profit (revenue minus COGS only), which overstates POAS. No independent standard definition was found.

## Targets

```
Target ROAS for profit P%       = 1 / (CM% - P%)
Break-even CPA                  = contribution per order
Target CPA for profit P%        = net revenue per order x (CM% - P%)
Break-even on another basis     = revenue per order on that basis / contribution per order
Platform target from a lift test = business target / incrementality factor
```

The incrementality factor (IF) is the share of platform-attributed revenue that a lift test shows was caused by the ads. A practitioner example: an IF of 50% and a 2.0 aMER target means a 4x platform ROAS target.

## Customers

| Metric | Formula | Notes |
|---|---|---|
| nCAC, blended | total ad spend / new customers | Charges all spend to new customers. Strict on purpose |
| nCAC, per channel | channel spend / new customers credited to that channel | Needs a de-duplicated count of new customers |
| Blended CAC | total ad spend / all customers or orders | Flatters acquisition because returning buyers are in the denominator |
| Contribution LTV | cumulative contribution margin per customer over a stated window (60, 90, 180, 365 days) | Never revenue LTV |
| LTV:CAC | contribution LTV (window) / CAC | The 3:1 benchmark is a SaaS guideline. Practitioners in DTC propose other ranges and many argue payback is the better guide |
| Payback period | time until cumulative contribution per new customer is at least CAC | A SaaS writer calls profitability "anemic" when CAC takes more than 12 months to recover. That is a SaaS benchmark; pick the window your cash allows |

## Marginal ROAS

```
Marginal ROAS = (revenue at new spend - revenue at old spend) / (new spend - old spend)
```

Measure both levels over the same number of days with the same weekday mix. The average ROAS falls slowly as spend rises, but the marginal ROAS falls faster. Meta explains why: "The delivery system seeks the highest volume opportunities first. When those lower cost opportunities run out, the system may move on to more expensive options." When marginal ROAS drops below break-even, the extra spend loses money even if the average still looks fine. The cut-keep-or-scale skill has the full scaling check.

## First-order vs LTV-based objectives

A practitioner forecasting method offers three objectives:

1. Maximise first-time-customer contribution this month.
2. Maximise lifetime contribution over an LTV window.
3. Maximise first-time revenue, constrained by break-even first-order profit.

In each, spend continues until the return on the last unit of spend reaches the threshold you accept. Pick the objective first, then the target follows.

Two cautions from practitioners on LTV:

- LTV forecasts are guesses dressed as maths: "Just because its math, doesn't mean its good math."
- Organic customers "shouldn't be included in the spend calculus".

## Platform-reported value vs net revenue

Ad platforms bid on the value your pixel or server sends. Check what that value includes (VAT, shipping, discounts) in your store's integration settings before comparing with a net-revenue break-even. If you cannot change it, compute break-even on the platform's basis instead (Step 3 of the skill).
