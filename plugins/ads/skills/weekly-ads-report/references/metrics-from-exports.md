# Pulling each number from exports

Column names differ by platform, language and export tool, and platforms rename them. Match by meaning, and ask the person when a column is ambiguous. Read on 5 Nov 2026; check the platform's help page when a detail matters.

## Store (the source of truth for sales)

From an order export for the week:

| Number | How |
|---|---|
| Orders | Count of orders, excluding test and fully cancelled orders |
| Sales (net) | Sum of order totals - tax - refunds issued for these orders - shipping charged (if you treat shipping as pass-through). Decide once whether discounts are already out of the total |
| New-customer orders and sales | Orders that were the customer's first order. Match guest checkouts to earlier orders by email where you can; otherwise count them as new and say so |
| Returning sales | Sales - new-customer sales |
| AOV | Sales / orders |
| Store-verified orders per channel | Orders whose landing visit carried that channel's click ID or UTM tags, one order counted once (pick one rule, for example last paid click, and keep it) |

If refunds arrive weeks later, say whether the report uses refunds issued this week or refunds on this week's orders, and keep that choice.

## Meta

| Number | How |
|---|---|
| Spend | Amount spent |
| Platform-claimed purchases and value | The purchases and purchase conversion value columns, under the account's attribution setting. Note the setting (for example 7-day click, 1-day view, 1-day engage-through) |
| View and engage-through share | Compare Attribution Settings shows 1-day click, 7-day click, view and engage-through side by side |
| New vs existing customers | The audience segments breakdown (new, engaged, existing). You define existing customers yourself in Advertising settings, Audience segments |

Notes:

- Meta says results "cannot be compared" across ad sets with different attribution models.
- From March 2026 click-through counts link clicks only. A week spanning a settings change is not comparable with the weeks before.
- Events Manager "Total events" are not deduplicated and include organic traffic. Use Ads Manager for the report.

## Google Ads

| Number | How |
|---|---|
| Spend | Cost |
| Platform-claimed purchases and value | Conversions and Conv. value. These count Primary conversion actions only; "All conv." includes secondary ones |
| Platform ROAS | Conv. value / cost |
| Fair date comparison | Conversion-time columns report on the day the conversion happened; the default columns use the click date (check the column name in your account) |
| New customers | New customer reporting with customer lifecycle goals. Since Oct 2025 Google estimates new vs existing for "Unknown" customers |
| Value without lifecycle bonus | Original conv. value, when lifecycle goals add new-customer value |

Notes:

- Engaged-view conversions from YouTube sit inside Conversions. Separate them with Segment, Conversions, Ad event type.
- Consent mode modelled conversions also sit inside Conversions.
- Conversions can arrive up to 90 days after the click, so last week's Google number will grow.

## TikTok

| Number | How |
|---|---|
| Spend | Cost |
| Platform-claimed purchases and value | Conversions and value, under the ad group's attribution setting |
| Split | Custom columns for click-through, view-through and engaged view-through (6-second view) conversions; engaged view-through is included in Conversions |

TikTok Shop (GMV Max) reports GMV that can include organic sales; TikTok warns this can inflate reported ROI.

## Other platforms

Pinterest, Snapchat, Reddit and ChatGPT ads count views inside or alongside their main number with 28 or 30-day click windows. Note each platform's setting in the channel table. Microsoft Ads keeps view-through out of Conversions; it shows under "View-through conversions" and "All conversions".

## The derived numbers

```
MER                     = sales / total ad spend
aMER                    = new-customer sales / total ad spend
Cost per new customer   = total ad spend / new customers
First-order contribution = new-customer sales per new customer x CM%
Contribution after ads  = sales x CM% - total ad spend
Gap ratio (per channel) = platform-claimed revenue / store-verified revenue
Store-verified ROAS     = store-verified revenue for the channel / channel spend
New-customer ROAS       = store-verified new-customer revenue for the channel / channel spend
```

Divide only when both sides are in one currency. Show "-" instead of 0 when a denominator is zero.

## Spreadsheet layout

One tab per source (store, Meta, Google, TikTok), one row per week, and a summary tab that pulls the seven numbers with the formulas above. Keep the CM% and the break-even lines in named cells so every judgement updates when costs change.
