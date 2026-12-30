# The math behind a scale decision

Every number in a box marked **Example** is invented to show the arithmetic. Arithmetic is ours; the sources for the ideas are in [sources.md](sources.md). The calculator in `scripts/scale_math.py` does all of this from the command line.

## 1. Average vs marginal

- Profit after ads = contribution margin rate x revenue - spend. It is highest where the last euro returns exactly break-even: **marginal ROAS = break-even ROAS** (break-even = 1 / contribution margin). This is the ad-spend form of the Dorfman-Steiner condition from economics.
- At that point the average ROAS is still well above break-even. So "keep scaling while average ROAS is above break-even" scales until the channel's profit is close to zero.
- Google defines marginal ROAS as "the additional value or revenue you get from additional spend" and says average ROAS per segment "can be misleading". Google's MMM documentation says that when marginal ROI "is much lower compared to the ROI, then the channel is beginning to saturate".
- Why returns fall: Meta says delivery takes the "lower cost opportunities" first, then "may move on to more expensive options". Both Meta's and Google's open-source MMMs build diminishing returns in as an assumption.

## 2. The identity that links two averages to the margin

From spend S0 at average ROAS A0 to spend S1 at average A1, over equal-length windows:

```
Marginal ROAS = (S1 x A1 - S0 x A0) / (S1 - S0)
              = A1 + (A1 - A0) x S0 / (S1 - S0)
```

The drop in the average is multiplied by old spend / extra spend. A small step with a small drop in the average means a large drop at the margin, and noise is magnified the same way.

> **Example.** €2,000 to €2,500 a day, average 2.2x to 2.0x. Marginal = 2.0 + (-0.2 x 2,000 / 500) = **1.2x**.
>
> **Example (lowering a target).** A Google campaign at Target ROAS 4.0x spends €100 a day. The target goes to 3.6x and spend rises to €110. Marginal = 3.6 + (-0.4 x 100 / 10) = **-0.4x**: the extra €10 bought nothing. Had spend risen to €150, marginal = 3.6 - 0.8 = 2.8x. Google warns "a major change in targets can have a similarly sized impact on spend or volume", so check how far spend moved before calling a lower target a win.

## 3. A curve through two points (an assumption, not a measurement)

A power curve, revenue = a x spend^b, is the simplest shape with diminishing returns. From two spend levels:

```
b               = ln(R1 / R0) / ln(S1 / S0)
Marginal ROAS   = b x average ROAS
Spend where marginal ROAS reaches break-even = S1 x (b x A1 / break-even)^(1 / (1 - b))   for 0 < b < 1
Average ROAS at the profit peak               = break-even / b
```

> **Example.** Break-even 2.0x. If b = 0.5, profit peaks where average ROAS = 2.0 / 0.5 = **4.0x**. A campaign "still at 3.0x average" has marginal 0.5 x 3.0 = 1.5x: past the peak. If b = 0.8, the peak sits at 2.5x average.

Cautions, from the MMM documentation and Google's MMM research:

- Response curves assume "a constant cost per media unit that equals the historical average". CPMs often rise as you push spend, so curves can be optimistic at the top.
- Estimates are "based on the observed range of media data"; beyond it, interpret "with an appropriate level of caution". Extrapolation risk "increases the further out you go".
- Advertisers spend in a narrow range, so several curves fit the data equally well and disagree most on "what if I double my ad spend". Near current spend, the marginal estimate can still be reasonable.
- Reach flattening is not the same as sales flattening ("a gap between saturation of reach and business outcome").
- b from a step under about 30% is too noisy to project with. Use it to pick a direction and the size of the next measured step, never to set a budget far beyond what you have tried.

## 4. How precise a read can be

Orders in a window behave roughly like a Poisson count, and order values vary with spread c (standard deviation / mean of order value, from a store export; use 1.0 when unknown). Real weeks vary more (seasonality, promos), so these are **best-case** ranges.

**Range on an average ROAS from revenue** (95%, +/- as % of the ROAS):

| Orders in window | c = 0 | c = 0.5 | c = 1.0 |
|---|---|---|---|
| 20 | 44% | 49% | 62% |
| 50 | 28% | 31% | 39% |
| 100 | 20% | 22% | 28% |
| 200 | 14% | 15% | 20% |
| 500 | 9% | 10% | 12% |

Relative half-width = 1.96 x sqrt((1 + c^2) / orders). For order-count-only factors (the Garwood table), see the cut-keep-or-scale skill or run `scale_math.py range`.

**Range on marginal ROAS from a measured step** (revenue R and orders n in each window, spend step ΔS):

```
SE(marginal ROAS) = sqrt((R0^2 / n0 + R1^2 / n1) x (1 + c^2)) / ΔS
95% range         = marginal ROAS +/- 1.96 x SE
```

**Planning a step before you make it** (current average ROAS A0, n0 orders per window, step p as a fraction, assuming the extra spend brings orders at half the current rate):

```
SE = A0 x sqrt((n0 + n1) x (1 + c^2)) / (p x n0),   with n1 = n0 x (1 + p / 2)
```

95% half-width on marginal ROAS, at A0 = 3.0x (it scales in proportion to A0):

| Orders per window | c | +20% step | +50% step | +100% step |
|---|---|---|---|---|
| 100 | 0 | +/-4.3x | +/-1.8x | +/-0.9x |
| 300 | 0 | +/-2.5x | +/-1.0x | +/-0.5x |
| 1,000 | 0 | +/-1.4x | +/-0.6x | +/-0.3x |
| 100 | 1.0 | +/-6.0x | +/-2.5x | +/-1.3x |
| 300 | 1.0 | +/-3.5x | +/-1.4x | +/-0.8x |
| 1,000 | 1.0 | +/-1.9x | +/-0.8x | +/-0.4x |

Orders per window needed for +/-1.0x (A0 = 3.0x, c = 1): about 3,600 for a 20% step, 620 for a 50% step, 170 for a doubling. For +/-0.5x: about 14,500, 2,500 and 690.

What follows: **a single 20% step cannot be read at normal e-commerce volumes.** It is unlikely to disturb delivery and invisible to measurement. Ways out: judge several steps together against the pre-scale baseline (three 20% steps = +73%); take one bigger step where the platform allows it; lengthen the windows; or add a control (section 6). Google's geo-experiment team makes the same point: precision improves as the spend difference grows.

## 5. Readable: our proposed line

A step is readable when the planned 95% half-width on marginal ROAS is at most half of break-even ROAS (for example +/-1.0x at a 2.0x break-even). This is a proposal for this skill, chosen so that a point estimate on either side of break-even usually lands clear of it. Tighten it when the stakes are large.

## 6. Adjusting for the calendar

A before/after read blames the step for anything else that moved: a sale, a holiday, a slow week. If a series you did not touch is available (store sales from channels you left alone, or the same campaign in regions where budget stayed flat), scale the "before" revenue by how much that series moved:

```
g                      = untouched series after / untouched series before
Calendar-adjusted marginal ROAS = (R1 - g x R0) / (S1 - S0)
```

Caveats: the untouched series must not be affected by the step (money moved out of it, or spillover into brand search and direct, breaks this), and its own noise widens the range. It is better than no control and weaker than a randomised one.

## 7. Shrinking small rows before ranking

**Why high ROAS on small spend usually falls when scaled.** Four mechanisms:

1. Winner's curse. Picking the best of many noisy rows picks luck. "The largest estimates tend to overstate their underlying means" (Efron). Gelman and Carlin show the exaggeration gets serious when power is under 0.5.
2. Diminishing returns. Small spend sits on the steep start of the curve.
3. Audience mix. Small rows skew to people already close to buying (retargeting, warm audiences, brand), where selection bias is worst.
4. Extrapolation. Curves fit to a narrow spend range disagree most about doubling.

> **Example (simulation, 20,000 runs).** 20 ads, all with the same true ROAS of 2.0x, each expected to get about 10 orders. The ad that looks best shows **3.3x** on average. With 30 expected orders each, the best still shows about 2.7x. With 10 ads and 5 expected orders each, about 3.5x. Nothing is better about the "winner".

**The fix: add k phantom orders at the group average** (empirical Bayes, Poisson-Gamma form):

```
Shrunk ROAS = (row revenue + k x group AOV) / (row spend + k x group CPA)
```

Group AOV and CPA come from all comparable rows together (same job, same platform). When a row's AOV equals the group's, this is the same as AOV x (orders + k) / (spend + k / r), with r = group orders per euro.

**Choosing k.** With 8 or more rows: k = r^2 / (variance of true rates), where variance of true rates = observed variance of orders-per-euro across rows minus r x the average of 1 / spend. If that comes out at zero or below, the rows differ no more than noise: treat them all as the group average. With fewer rows, k = 10 to 20 is a judgement call, not a sourced number. `scale_math.py shrink` does this.

> **Example.** Group ROAS 2.0x, AOV €80, CPA €40, k = 10, so 10 phantom orders add €800 of revenue and €400 of spend.
> Ad A: €150, 6 orders, ROAS 3.2x. Shrunk = (480 + 800) / (150 + 400) = **2.3x**.
> Ad B: €6,000, 210 orders, ROAS 2.8x. Shrunk = (16,800 + 800) / (6,000 + 400) = **2.75x**.
> Raw ROAS ranks A first; shrunk ROAS ranks B first. Scale B, give A more data.

Shrinkage changes the ranking, never the totals. Do not shrink a prospecting row toward a group that includes retargeting and brand: shrink within comparable rows.

## 8. When the store, not the budget, is the limit

Under a power curve, better conversion rate or AOV raises a, and the profit-maximising spend scales with a^(1 / (1 - b)).

> **Example.** b = 0.5. A 10% lift in conversion rate raises the profit-maximising spend by 1.1^2 = **21%**. With b = 0.7, by about 37%. A site or offer fix can buy more room to scale than any bid or budget change.

Auction mechanics point the same way: Meta ranks ads on bid, estimated action rates and ad quality; Google's Ad Rank includes expected CTR, ad relevance and landing page experience, and "Higher quality ads can often lead to lower CPCs".

## 9. ROAS targets are averages

Google's Target ROAS "will try to keep your conversion value per cost equal to the target ROAS you set". Meta's ROAS goal aims "to keep return on ad spend near an average amount" and Meta says to set it "to the lowest ROAS you can accept". An average target at break-even lets the bidder buy marginal sales below break-even until total profit is near zero. To hold the margin near break-even, the average target has to sit above it (about break-even / b under a power curve). A target is a guardrail, not a scaling rule.
