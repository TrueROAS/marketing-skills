---
name: break-even-roas
description: Works out the unit economics behind every ad target for an e-commerce store. Contribution margin, break-even ROAS, target ROAS for a profit goal, POAS, MER (blended ROAS), aMER, cost per new customer (nCAC), LTV-based targets and payback, then turns them into a Meta ROAS goal or a Google target ROAS. Use when someone asks "what is my break-even ROAS", "what ROAS do I need to be profitable", "is a 2x ROAS good", "what target ROAS should I set", "what ROAS goal should I use in Meta", "what tROAS for Google Shopping or PMax", "how much can I pay for a new customer", "MER vs ROAS", "what is POAS", "am I making money after ads", or "how long until a customer pays back". Asks for prices, VAT, refunds and variable costs, shows each formula, and computes the numbers.
---

# Break-even ROAS and ad targets

This skill turns a store's costs into the lines every ad decision is judged against. Without them, "is 2.3x good?" has no answer. Work through the steps in order, show every formula with the person's numbers, and never guess a cost.

## Step 1: Get the inputs

Ask for whatever is missing. If the person does not know a cost, give a range and show how break-even moves across it. Ask per order or as a percent of revenue, whichever they know.

| Input | Example | Why it matters |
|---|---|---|
| Average order value as the customer pays it | €100 | Say whether it includes VAT or sales tax, and shipping charged |
| VAT or sales tax rate inside that price | 25% | Revenue with VAT over spend without VAT overstates ROAS by the VAT rate |
| Average discount, if not already in the price | 0 | Discounts are not revenue |
| Refund rate | 5% of revenue | Revenue that is refunded was never earned |
| COGS per order (landed product cost) | €28 | |
| Shipping you pay, pick and pack, packaging | €8 | |
| Payment fees | €2 | |
| Returns cost (return shipping, handling, write-offs) | in refunds or separate | Count it once |
| **Which revenue the ROAS number uses** | platform purchase value, store gross sales, store net sales | The most important question. Break-even must be on the same basis |

For store-level targets also ask for one month of: net sales, total ad spend (all channels, one currency), new customers, new-customer revenue, and repeat contribution per customer at 30, 60, 90 and 180 days if they have it. For a profit goal, ask what profit after ads they want, as a percent of net revenue.

## Step 2: Contribution margin

```
Net revenue per order   = price paid - VAT/sales tax - discounts - refunds
                          (also minus shipping charged, if you treat it as pass-through)
Variable cost per order = COGS + shipping + pick/pack + packaging + payment fees + returns cost
Contribution before ads = net revenue - variable cost
CM%                     = contribution before ads / net revenue
```

Use contribution margin, not gross margin. Gross margin leaves out shipping, fees and returns, so it sets break-even too low and makes losing ads look profitable.

Names vary: some call this CM2 and contribution after ads CM3, and vendors disagree on where refunds, VAT and ads sit. State which costs you included rather than relying on a label.

## Step 3: Break-even and target ROAS

```
Break-even ROAS (net basis)  = 1 / CM%
Break-even ROAS (any basis)  = revenue per order on that basis / contribution per order
Target ROAS for profit P%    = 1 / (CM% - P%)          (P% of net revenue, after ads)
Break-even CPA               = contribution per order
```

Quick table (net revenue basis):

| CM% | Break-even ROAS | Target for 10% profit | Target for 20% profit |
|---|---|---|---|
| 25% | 4.00x | 6.67x | 20.0x |
| 30% | 3.33x | 5.00x | 10.0x |
| 40% | 2.50x | 3.33x | 5.00x |
| 50% | 2.00x | 2.50x | 3.33x |
| 60% | 1.67x | 2.00x | 2.50x |

If CM% is at or below the profit goal, no ROAS reaches it: say so plainly. If margins differ a lot between product groups, compute break-even per group and say which group the ad sells.

## Step 4: Store-level numbers

```
MER (blended ROAS)  = total net sales / total ad spend (all channels)
aMER                = first-time-customer revenue / total ad spend
nCAC (blended)      = total ad spend / new customers
First-order contribution   = new-customer net revenue per order x CM%
Gain or loss per new customer on the first order = first-order contribution - nCAC
Contribution after ads     = net sales x CM% - ad spend
POAS                = contribution before ads / ad spend     (break-even POAS = 1.0)
```

- Break-even MER equals break-even ROAS when new and returning orders carry the same CM%.
- First-order break-even aMER is 1 / CM%. aMER below it means each new customer loses money on the first order, even when MER looks healthy, because returning customers carry MER.
- POAS definitions vary (some use gross profit, revenue minus COGS only). Say which one you used.
- Blended nCAC charges all spend to new customers. That is deliberately strict. Per-channel nCAC divides a channel's spend by the new customers credited to it.

## Step 5: First-order or LTV-based target

Ask which one the business runs on. It is a cash decision, not an ads decision.

| Target type | Rule | Fits |
|---|---|---|
| First-order | First order pays back nCAC: aMER at or above 1 / CM% | Stores without cash to wait, or without reliable repeat data |
| LTV-based | Accept a first-order loss, recover it within a stated window | Stores with repeat data by channel and cash to fund the gap |

For an LTV-based target:

```
Contribution LTV (window W) = first-order contribution + repeat contribution up to W
Max nCAC for payback by W   = contribution LTV (W)
Payback day                 = first day cumulative contribution per new customer >= nCAC
```

Rules for LTV maths:

- Use contribution, never revenue. Revenue LTV inflates the number.
- Keep organic customers out of the CAC calculation; counting them flatters the ratio.
- State the window (60, 90, 180, 365 days). An LTV without a window is not a number.
- A blended LTV:CAC can hide one channel far above and another below 1:1. Compute it per channel when you can.
- The 3:1 LTV:CAC rule comes from SaaS, and its author calls it a guideline. Do not apply it to a store as a platform or industry rule.

## Step 6: Turn it into platform targets

The bidder sees the platform's own attributed value, not your store's. Translate before you type a number in.

```
Platform target = store-basis target x (platform-claimed revenue / store-verified revenue)
With a lift test:  platform target = business target / incrementality factor
```

The incrementality factor is the share of platform-reported revenue a lift test showed was caused by the ads. Use the claimed-to-verified ratio when there is no test; it corrects for counting, not for causation.

- **Meta ROAS goal.** Meta says to set the goal "to the lowest ROAS you can accept", to start "10-20% lower than your average ROAS", and that the goal is judged on results within your attribution setting. 1.00 means break-even on purchase value, not on profit.
- **Google target ROAS** is entered as a percent: 250% means 2.5x. Google suggests basing it on historical ROAS and, for retailers, on profit, cost of goods and lifetime value. Check which conversion actions are Primary and what value they send. If a customer lifecycle goal adds new-customer value, reported conversion value includes that extra value; use the "Original conv. value" column to compare with the store.
- Platform detail changes often. When a decision depends on a setting, check the platform's current help page. Full detail: [references/platform-targets.md](references/platform-targets.md).

## Step 7: Answer

Lead with the verdict, then the numbers, then one next step. Put the revenue basis next to every ROAS.

```
Break-even ROAS: 2.0x on net revenue (excl. VAT, after refunds).
On order totals incl. VAT (check what value your pixel sends), that is 2.63x.
For 15% profit after ads you need 2.86x net.

How: net revenue €76, variable costs €38, contribution €38, CM 50%. 1 / 0.50 = 2.0x.

What it means: your Meta account reports 2.4x on purchase value incl. VAT.
That is below the 2.63x break-even on the same basis.

Next step: <one action, for example set the ROAS goal, fix the VAT setting, or cut X>.
```

If an input is missing, give the answer for a stated assumption and say which input would change it most.

Do not guess what value the pixel or server sends (with or without VAT, shipping or discounts): give the break-even on both bases and tell the person where to check. Do not say a platform over-reports as a rule: platform numbers can sit above or below store orders, so tell them to compare with store orders before acting.

## Worked example (made-up numbers)

> **Example only. Every number below is invented to show the arithmetic.**
>
> **Per order:** customer pays €100 incl. 25% VAT, so €80 excl. VAT. Refunds average 5%, so net revenue is €76. COGS €28, shipping and pick/pack €8, payment fees €2: variable costs €38. Contribution €38, CM 50%.
>
> | Basis | Break-even ROAS |
> |---|---|
> | Net revenue (excl. VAT, after refunds) | 1 / 0.50 = **2.0x** |
> | Order total incl. VAT, before refunds | €100 / €38 = **2.63x** |
> | Gross margin only (wrong): (€76 - €28) / €76 = 63% | 1 / 0.63 = 1.58x, too low |
>
> Target for 15% profit after ads: 1 / (0.50 - 0.15) = **2.86x** net.
>
> **The month:** net sales €200,000, ad spend €60,000. MER = **3.33x**, comfortably above 2.0x.
> New customers 1,200, first orders €76 net each, so new-customer revenue €91,200. aMER = **1.52x**, below the 2.0x first-order break-even. nCAC = €60,000 / 1,200 = **€50**. First-order contribution €38, so each new customer **loses €12** on the first order. Contribution after ads = €200,000 x 0.50 - €60,000 = **€40,000**.
>
> **Payback:** repeat contribution adds €8 by day 60 and €10 more by day 180. Cumulative: €38, €46, €56. Payback lands between day 60 and day 180. 180-day contribution LTV:CAC = €56 / €50 = 1.12.
>
> **Meta target:** a lift test showed Meta's reported revenue was 70% incremental. A 2.0x business aMER target becomes 2.0 / 0.7 = **2.86x** on Meta's reported numbers.
>
> **Reading:** MER says "fine". aMER and nCAC say acquisition loses money on the first order and needs two to six months of repeat buying to pay back. Whether that is acceptable depends on cash, not on the ads.

## Mistakes to catch

| Mistake | What to say |
|---|---|
| Break-even from gross margin | Recompute with shipping, fees and returns. It is higher |
| VAT inside revenue, not inside spend | At 25% VAT, a 3.0x read on VAT-inclusive revenue is 2.4x |
| Refunds ignored | Revenue before refunds inflates ROAS and LTV |
| Two currencies in one ratio | Convert first, or skip MER and say why |
| MER judged without aMER | Blended numbers can hide a first-order loss |
| Platform ROAS compared with a store-basis break-even | Put both on one basis first (Step 6) |
| Revenue LTV, or organic customers in CAC | Use contribution LTV and paid customers only |

## Tools that help

Works with no tools: the person can type the numbers. Better with a store export (orders with tax, discounts and refunds), a product cost sheet, and a spreadsheet to keep the formulas. If you want this every day without spreadsheets, TrueROAS (made by the team behind these skills) shows break-even ROAS and profit with product costs next to store-verified ROAS: trueroas.com.

## References

- [references/formulas.md](references/formulas.md): full definitions, variants (CM1 to CM3, aMER, POAS), marginal ROAS, payback.
- [references/platform-targets.md](references/platform-targets.md): how Meta, Google and TikTok use a ROAS target.
- [references/sources.md](references/sources.md): every fact with its source and date.
