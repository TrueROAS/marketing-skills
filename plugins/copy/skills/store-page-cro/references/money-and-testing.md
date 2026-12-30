# Money at stake and testing

All arithmetic here can be checked by hand. Example numbers are made-up.

## Money at stake per fix

```
extra orders per month    = visitors reaching the stage
                            x current stage rate
                            x assumed relative improvement
                            x rate of every later stage
extra contribution        = extra orders x AOV x contribution margin
```

- Use contribution margin (price minus product cost, shipping, payment fees, and other per-order costs, on revenue net of VAT, discounts and refunds), not gross margin, because the fix is worth only what each extra order leaves after its own costs.
- Show a range: a low and a high assumed improvement. Label both as assumptions. Never present them as forecasts.
- Fixes at the same stage do not add up. Two fixes that both raise add to cart share the same pool of visitors.

Worksheet (made-up numbers):

| Fix | Stage | Visitors at stage | Stage rate | Assumed lift (low to high) | Later stages | AOV | Margin | Money at stake per month |
|---|---|---|---|---|---|---|---|---|
| Size guide by selector | Add to cart, mobile | 18,000 | 4.0% | 5% to 15% | 48% x 70% | $140 | 40% | $680 to $2,030 |
| Delivery time by price | Add to cart, all | 24,000 | 4.9% | 3% to 8% | 50% x 70% | $140 | 40% | $690 to $1,840 |
| Shipping cost in cart | Cart to checkout | 1,180 | 48% | 5% to 10% | 70% | $140 | 40% | $1,110 to $2,220 |

(Second row: 24,000 x 4.9% x 0.03 to 0.08 x 0.35 x $140 x 0.40. Third row: 1,180 x 48% x 0.05 to 0.10 x 0.70 x $140 x 0.40.)

Priority: money at stake, then confidence (how many independent sources point at the cause: reviews, tickets, analytics, session recordings), then effort.

## Sample size for an A/B test

Math, 80% power, 5% two-sided error, two versions of equal size:

```
sessions per version ≈ 16 x p x (1 - p) / d²
p = current conversion rate of the stage, d = the absolute change you want to detect
```

| Current rate | Relative lift to detect | Absolute change | Sessions per version |
|---|---|---|---|
| 2% | 10% | 0.2 points | about 78,000 |
| 2% | 20% | 0.4 points | about 20,000 |
| 3% | 10% | 0.3 points | about 52,000 |
| 3% | 20% | 0.6 points | about 13,000 |
| 8% (add to cart) | 10% | 0.8 points | about 18,000 |
| 8% (add to cart) | 20% | 1.6 points | about 4,600 |

Rules that follow:
1. Test the stage closest to the change, not final orders: add to cart rate for a product page change has more events and reads sooner. Confirm on orders later.
2. Decide the length, the metric and the stop date before the start, and read once at the end. Checking every day and stopping when it "looks significant" inflates false winners.
3. Run full weeks, so weekdays and weekends are both in each version.
4. If the store cannot reach the sample in 2 to 4 weeks, test bigger changes or skip the test.

## Before and after, when a test is not possible

- Compare the same stage rate, same device, same traffic sources, for an equal number of days before and after, with whole weeks on each side.
- Write down everything else that changed in both periods: ads, promos, prices, stock, season, site apps.
- Expect noise: at 300 add to carts in a period, the 95% range of the true count is roughly 267 to 336 (exact Poisson), so a move of 10% can be chance.
- Call the result "consistent with" or "not consistent with" the fix, never "proved".
