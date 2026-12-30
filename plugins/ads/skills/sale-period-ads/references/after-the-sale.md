# Judging a sale afterwards

The arithmetic here is ours; platform facts are in [platform-tools.md](platform-tools.md) and sources in [sources.md](sources.md). Every number in an Example box is invented.

## Why sale days alone mislead

- **Pull-forward.** Buyers who would have bought anyway wait for the sale, and some stock up during it. Weeks before and after the sale can run below normal.
- **Mixed causes.** Discount, auction prices, buyer intent and ad changes all move together. Nothing measured in a sale week can be credited to one change.
- **Late numbers.** Google reports conversions on the click date, so late orders keep landing on pre-sale days. Microsoft reports an average holiday journey of 52 days on its network.
- **Refunds.** Revenue is not earned until the return window closes.
- **Platform numbers run high.** In sale weeks more people buy whatever they saw, so platform-reported ROAS rises with demand. Judge on store-verified sales.

## The read window

1. Pick a window that starts before buyers began waiting and ends after the post-sale dip: for a Black Friday to Cyber Monday sale, for example from 2 weeks before to 2 or 3 weeks after. Use last year's daily store sales to see where your dips start and end.
2. Baseline: average daily store sales in the 4 normal weeks before the window. If your season normally moves in that period, scale the baseline by last year's ratio for the same weeks (without a sale, if you had one).
3. Wait for the return window to close before the final read.

```
Expected sales without the sale = baseline daily sales x days in the window
Extra sales from the sale       = actual net sales in the window - expected sales without the sale
Extra contribution              = contribution on actual sales (at sale and normal margins)
                                  - contribution on expected sales (at normal margin)
                                  - extra ad spend over the window
```

> **Example (made-up).** Baseline €3,000 net sales a day at 50% contribution. The read window is 35 days: expected €105,000 and €52,500 contribution without a sale. Actual: €80,000 at normal prices over 31 days (the dips included) and €60,000 over the 4 sale days at 25% off, where contribution is 33.3%. Contribution: €40,000 + €20,000 = €60,000. Extra ad spend over the window: €8,000.
> Extra sales = €140,000 - €105,000 = **+€35,000**. Extra contribution = €60,000 - €52,500 - €8,000 = **-€500**.
> The sale days looked huge (€15,000 a day against a €3,000 baseline), and the window did add sales, but no profit: the discount and the extra spend ate it, and part of the sale came from the weeks around it. The case for the sale now rests on whether its new customers come back.

## New-customer quality

1. Share of sale orders from first-time customers, against a normal month.
2. Their repeat contribution at 60 and 90 days, against customers acquired in normal weeks.
3. If sale customers repeat much less, count their first order only; if they repeat as well, credit their contribution LTV, as in break-even-roas Step 5.

## Keep the sale out of other reads

- Do not use sale weeks as the "before" or "after" window for a budget step, a creative test or a weekly trend.
- Do not credit any account change made during the sale with the sale's results.
- Do not start a holdout or lift test that overlaps the sale.
- Mark the sale on the calendar used by weekly reports, so next year's comparison is like for like.

## The one-page note for next year

Dates and time zone, the offer and margin, spend by platform by day, store sales and new customers by day, refunds after 30 days, what sold out, what broke, and the three things to change.
