# The metric tree: splitting a drop into its parts

All of this is arithmetic. The identities are exact, not a model, so the parts always add up to the whole.

## The identities

```
Impressions = Spend / CPM x 1,000
Link clicks = Impressions x CTR
Purchases   = Link clicks x CVR
Revenue     = Purchases x AOV

ROAS = CTR x CVR x AOV x 1,000 / CPM
CPA  = CPM / (1,000 x CTR x CVR)
```

CVR can be split further when landing page views are available: CVR = (landing page views / link clicks) x (purchases / landing page views). The first part catches page speed, tracking and accidental taps; the second catches the page, price and checkout.

Search and Shopping (Google) use clicks and cost per click instead of impressions and CPM:

```
ROAS = CVR x value per conversion / CPC
CPA  = CPC / CVR
```

Impressions themselves move with impression share; read lost impression share (budget) and (rank) for that.

## Splitting a ROAS change into shares

1. For each factor, compute the ratio new / old. For CPM and CPC use old / new, because a higher cost lowers ROAS.
2. The product of the factor ratios equals the ROAS ratio.
3. Share of each factor = ln(factor ratio) / ln(ROAS ratio). Shares add to 100%.
4. A factor with a negative share moved the other way (it helped).

Spreadsheet layout (one row per factor):

| | A: old | B: new | C: ratio | D: ln | E: share |
|---|---|---|---|---|---|
| CPM | 12.50 | 13.75 | `=A/B` | `=LN(C)` | `=D / D_roas` |
| CTR | 0.0150 | 0.01425 | `=B/A` | `=LN(C)` | `=D / D_roas` |
| CVR | 0.025 | 0.020 | `=B/A` | `=LN(C)` | `=D / D_roas` |
| AOV | 100 | 100 | `=B/A` | `=LN(C)` | `=D / D_roas` |
| ROAS | 3.00 | 2.07 | `=B/A` | `=LN(C)` = D_roas | 100% |

With these numbers: CPM 26%, CTR 14%, CVR 60%, AOV 0%.

## Example: a pure auction drop (made-up numbers)

> Week A: spend $7,000, CPM $10, CTR 1.2%, CVR 2.5%, AOV $80. That is 700,000 impressions, 8,400 clicks, 210 orders, $16,800 revenue, ROAS 2.4x.
> Week B: everything the same except CPM $12.50. That is 560,000 impressions, 6,720 clicks, 168 orders, $13,440, ROAS 1.92x.
>
> The whole 20% drop is CPM: the auction got pricier. The creative and the store are fine.
>
> Contrast: if CTR were flat and CVR fell from 2.5% to 2.0%, and the store's conversion rate for all traffic fell too, the cause is the store, not the ads.

## Scope before depth

Before walking the tree, find where the drop lives: one ad, one ad set, one campaign, one channel, or everything. A drop in every channel at once points to the store, the season or tracking. A drop in one campaign points to that campaign's changes, creative or auction.

## Mix shift

ROAS can fall with nothing broken if the mix changes:

- **New vs existing customers.** More spend reaching existing customers inflates reported ROAS; less of it lowers ROAS with nothing broken. On Meta, read the audience segment breakdown (new, engaged, existing). In the store, compare new vs returning orders.
- **Product mix.** A best seller out of stock or a promotion ending lowers AOV.
- **Placement or channel mix.** On Google Performance Max, the channel performance report shows spend moving between Search, YouTube, Display and others (data from 6 Jun 2025 onward).

## Marginal ROAS after a spend change

If spend went up, compare the extra revenue with the extra spend, not the averages:

```
Marginal ROAS = (revenue after - revenue before) / (spend after - spend before)
```

> Example (made-up): spend goes from $2,000 to $2,500 a day and store revenue from $4,400 to $5,000 a day. Average ROAS falls from 2.2x to 2.0x, which looks close to a 2.0x break-even, but the extra $500 bought $600: marginal ROAS 1.2x. The increase lost money.

Use store revenue for this when you can. Meta says "The delivery system seeks the highest volume opportunities first. When those lower cost opportunities run out, the system may move on to more expensive options."

## Fair comparison checklist

- Same length and weekday mix, complete days only.
- Same revenue definition (VAT, refunds, shipping), same currency.
- Same attribution model and window, same reporting date basis (Google: click date in Conversions, conversion date in "(by conv. time)" columns).
- Promotions, launches and holidays noted in both periods.
- Year on year for seasonal stores.
