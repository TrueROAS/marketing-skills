# Noise in small numbers

## Why a range, not a point

Order counts behave roughly like a Poisson count: if an ad's true rate is 10 orders a fortnight, you will often see 6 or 14. The table below gives exact 95% intervals (the Garwood method) for the true count behind what you saw. Multiply a row's ROAS or order count by the factors to get its range. CPA ranges invert: true CPA low = CPA / high factor, true CPA high = CPA / low factor.

| Orders seen | 95% range of the true count | Low factor | High factor | As % of what you saw |
|---|---|---|---|---|
| 1 | 0.03 to 5.6 | 0.03 | 5.57 | -97% / +457% |
| 2 | 0.2 to 7.2 | 0.12 | 3.61 | -88% / +261% |
| 3 | 0.6 to 8.8 | 0.21 | 2.92 | -79% / +192% |
| 5 | 1.6 to 11.7 | 0.32 | 2.33 | -68% / +133% |
| 10 | 4.8 to 18.4 | 0.48 | 1.84 | -52% / +84% |
| 15 | 8.4 to 24.7 | 0.56 | 1.65 | -44% / +65% |
| 20 | 12.2 to 30.9 | 0.61 | 1.54 | -39% / +54% |
| 30 | 20.2 to 42.8 | 0.67 | 1.43 | -33% / +43% |
| 40 | 28.6 to 54.5 | 0.71 | 1.36 | -29% / +36% |
| 50 | 37.1 to 65.9 | 0.74 | 1.32 | -26% / +32% |
| 75 | 59.0 to 94.0 | 0.79 | 1.25 | -21% / +25% |
| 100 | 81.4 to 121.6 | 0.81 | 1.22 | -19% / +22% |
| 150 | 127.0 to 176.0 | 0.85 | 1.17 | -15% / +17% |
| 200 | 173.2 to 229.7 | 0.87 | 1.15 | -13% / +15% |
| 300 | 267.0 to 335.9 | 0.89 | 1.12 | -11% / +12% |

To compute any other count: low = chi-square quantile (0.025, 2n) / 2, high = chi-square quantile (0.975, 2n + 2) / 2. In a spreadsheet: `=CHISQ.INV(0.025, 2*n)/2` and `=CHISQ.INV(0.975, 2*n+2)/2`.

This is the floor of the uncertainty. Revenue, and so ROAS, is noisier, because order values vary too. Even large retailers' experiments produce wide ranges: a study of 25 retail field experiments found the median 95% confidence interval on ROI was more than 100 percentage points wide.

**Example (made-up):** an ad spent €400 and got 5 orders of €80, ROAS 1.0x. The range on orders is 1.6 to 11.7, so true ROAS could be anywhere from about 0.3x to 2.3x. Against a 2.0x break-even, this ad cannot be judged yet.

## Zero orders

If the true CPA equals your target CPA, the expected number of orders after spending k times target CPA is k, and the chance of seeing zero is e^-k.

| Spend as a multiple of target CPA | Chance of zero orders if the ad is really on target |
|---|---|
| 1x | 37% |
| 2x | 14% |
| 3x | 5% |
| 4x | 2% |
| 5x | 0.7% |

So "no sale after 3x target CPA" is roughly a 95% signal that the ad is worse than target. It does not say how much worse.

## Ranking many rows: shrink first

Picking the best of many noisy rows picks luck. "The largest estimates tend to overstate their underlying means" (Efron). Small spend also sits on the steep start of the returns curve, and small rows lean to warm audiences, so a small row's high ROAS usually falls when it gets more money.

**Simulation (our arithmetic, 20,000 runs):** 20 ads with the same true ROAS of 2.0x, each expected to get about 10 orders. The ad that looks best shows 3.3x on average. With 30 expected orders each, the best still shows about 2.7x.

**The fix (empirical Bayes):** add k phantom orders at the group's average before ranking.

```
Shrunk ROAS = (row revenue + k x group AOV) / (row spend + k x group CPA)
```

- Group = comparable rows only: same job (prospecting, retargeting, brand) and platform. Group AOV and CPA come from their totals.
- **Estimating k** with 8 or more rows: r = group orders / group spend. Observed variance = the variance of orders per euro across rows. Noise = r x the average of 1 / spend. k = r^2 / (observed variance - noise). If the bracket is zero or negative, the rows differ no more than noise: treat them all as the group average. With fewer rows, k = 10 to 20 is a judgement call, not a sourced number.
- Shrinkage changes the ranking, never the totals, and big rows barely move.

**Example (made-up):** group ROAS 2.0x, AOV €80, CPA €40, k = 10. Ad A: €150, 6 orders, ROAS 3.2x, shrunk (480 + 800) / (150 + 400) = 2.3x. Ad B: €6,000, 210 orders, ROAS 2.8x, shrunk (16,800 + 800) / (6,000 + 400) = 2.75x. Raw ROAS ranks A first; shrunk ranks B first. Give B the money and A more data.

The will-it-scale skill includes a calculator that estimates k and ranks a CSV of rows.

## Comparing two ads

To tell two ads apart at 95% confidence and 80% power, when their CPAs differ by a ratio R, each ad needs roughly 16 / (ln R)^2 conversions:

| CPA ratio you want to detect | Conversions needed per ad |
|---|---|
| 3x | about 13 |
| 2x | about 33 |
| 1.5x | about 97 |
| 1.25x | about 321 |

Most "winners" called on 10 conversions each are not proven. On Meta, only the A/B test tool splits people into randomised, non-overlapping groups; ads competing inside one ad set are not a controlled test, because delivery decides who sees which ad.

## Peeking

Checking a test every day and stopping the first time it "looks significant" inflates false winners. In Evan Miller's simulation, checking after every observation gave a 26.1% false-positive rate, "more than five times" the nominal 5%; he calls that "sort of a worst-case scenario". Decide the sample size or end date first, then read the result once.

## Practical rules that follow

- Below about 20 orders, most rows cannot be separated from break-even unless they are far away from it.
- Comparing two windows, both counts are noisy, so the band for a real change is wider than the single-count range above. At 50 orders in each window, a move of 30% either way is within counting noise.
- Combining two windows doubles the data and narrows the range. That is why the scale rule asks for two windows.
