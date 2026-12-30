# Money and confidence: the arithmetic

Plain algebra on the break-even definition and exact Poisson counts. None of it is a platform rule. All examples use made-up numbers.

## 1. Why "spend x (1 - ROAS / break-even ROAS)" is the loss

Break-even ROAS = 1 / CM, where CM is contribution margin before ads, on the same revenue basis as the ROAS (ex VAT, after discounts and refunds).

```
Contribution after ads = Revenue x CM - Spend
                       = Spend x (ROAS x CM - 1)
                       = Spend x (ROAS / Break-even ROAS - 1)
```

A row below break-even loses `Spend x (1 - ROAS / Break-even ROAS)`. A row between break-even and target still adds contribution: it is short of the profit goal, not waste.

Equivalent in orders: loss = Spend - Orders x Break-even CPA, because each order brings Net AOV x CM = Break-even CPA of contribution.

## 2. Point and floor

- **Point** (best estimate): the formula with the row's observed ROAS.
- **Floor** (at least, 95%): the formula with the high end of the row's ROAS range, ROAS x high factor. If the high end is at or above break-even, the floor is 0 and the row is not confirmed waste.

High factors (exact Garwood intervals; for other counts use `=CHISQ.INV(0.975, 2*n+2)/2 / n` in a spreadsheet):

| Orders | 1 | 2 | 3 | 5 | 10 | 15 | 20 | 30 | 50 | 75 | 100 | 150 | 200 | 300 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| High factor | 5.57 | 3.61 | 2.92 | 2.33 | 1.84 | 1.65 | 1.54 | 1.43 | 1.32 | 1.25 | 1.22 | 1.17 | 1.15 | 1.12 |

Revenue varies with basket size, so the true range on ROAS is wider than this: the floor is generous to the row, which is the safe direction for a waste call.

## 3. Zero-sale rows, terms and products

If a row were truly at break-even, the orders expected after spending k times break-even CPA would be k, and the chance of seeing none is e^-k: 37% at 1x, 14% at 2x, 5% at 3x, 2% at 4x. So zero orders at 3x break-even CPA or more is waste at about 95%.

- Point: all of its spend.
- Floor: Spend - 3 x Break-even CPA (the most contribution it could plausibly have brought: 3 orders' worth).

In clicks: zero conversions in N clicks rules out a conversion rate above about 3 / N at 95%. With break-even conversion rate = CPC / break-even CPA, the threshold "clicks x break-even conversion rate reaches 3" is the same as spend of 3x break-even CPA.

## 4. Per 30 days

Scale every figure from the window to 30 days: x 30 / days in the window. Say the window. Don't scale a window that held a sale or a launch, and don't scale up a row that only ran part of the window: use the days it ran.

## 5. Count each dollar once

Items nest: search terms and products sit inside campaigns; placements inside ad sets. Rules:

1. Size the biggest losing unit you would actually cut. If the whole campaign is waste, don't add its terms or placements.
2. If the campaign stays (it is above break-even overall), its waste lives in parts: terms, products, placements, out-of-stock items. Add those.
3. Spend that cannot sell (out of stock, wrong country, dead page) inside a campaign already counted: count it in one place only.
4. "Up to" items can overlap each other (a brand campaign that is also mostly existing customers). Don't add overlapping upper bounds; take the larger.

## 6. Confidence and ranking

| Confidence | When | Working weight |
|---|---|---|
| High | A setting or stock fact; a row past the evidence gate on store-verified numbers with healthy tracking | 1 |
| Medium | Past the gate but on platform numbers, partial ad-level coverage, a marginal step, a placement or network without a clean split | 0.5 |
| Low | Needs a test: brand, retargeting, existing customers, view-led platforms, a PMax channel | 0.2 |

Rank: counting fixes first; then money x weight; then effort and reversibility. The weights are a working convention: say you used them.

## 7. Marginal steps

```
Marginal ROAS = (revenue after - revenue before) / (spend after - spend before)
Waste on the step = extra spend x (1 - marginal ROAS / break-even ROAS)
```

Compare equal windows with the same weekdays, on store-verified revenue (new-customer revenue for prospecting). Both windows are noisy, so the difference is noisier. Put a range on it (will-it-scale has the formula: 95% range = marginal ROAS +/- 1.96 x sqrt((R0^2 / n0 + R1^2 / n1) x (1 + c^2)) / extra spend, with R and n the revenue and orders in each window and c the order-value spread, 1.0 if unknown). The floor uses the high end of that range, and is 0 when the high end reaches break-even.

Example (made-up): spend went from $2,000 to $2,500 a day; store-verified new-customer revenue from $4,400 to $5,000 a day. Marginal ROAS = $600 / $500 = 1.2x against a 2.0x break-even. Waste on the step: $500 x (1 - 1.2/2.0) = $200 a day, about $6,000 per 30 days, Medium. The average (2.0x) hides it. At $80 an order and one week per side, the range is about -0.6x to 3.0x, so the floor is $0: report the $6,000 as a point figure and roll the step back as planned, but don't count it as confirmed waste.

## 8. A full sizing example

Break-even ROAS 2.5x (CM 40%), net AOV $100, break-even CPA $40. Window 28 days, so x 30/28.

| Item | Window numbers | Point / 28 days | Floor / 28 days | Per 30 days (point, floor) | Confidence |
|---|---|---|---|---|---|
| Ad set at 1.5x, 50 orders | Spend $3,333, revenue $5,000 | $3,333 x 0.40 = $1,333 | High end 1.5 x 1.32 = 1.98x: $3,333 x (1 - 1.98/2.5) = $693 | $1,428, $743 | High |
| 12 zero-conversion terms, each over $120 | Spend $2,100 | $2,100 | $2,100 - 12 x $120 = $660 | $2,250, $707 | High |
| Sold-out items | Spend $700 | $700 | $700 | $750, $750 | High |
| Ad at 0.9x, 6 orders (another ad set) | Spend $667, revenue $600 | $667 x (1 - 0.9/2.5) = $427 | High end 0.9 x 2.18 = 1.96x: $667 x (1 - 1.96/2.5) = $144 | $457, $154 | High |

Totals per 30 days: point about $4,885, floor about $2,354. The last row passes the gate on 6 orders only because it sits far below break-even (2.18 is the high factor for 6 orders). A row at 2.2x on 6 orders would not: its high end, about 4.8x, is far above 2.5x.
