# Reconciliation worksheet

Use this when someone asks why the platforms and the store disagree. Work top to bottom. Stop and fix tracking the moment a check fails; every number below a broken tracker is wrong.

## 1. Pick the window

- Complete days only, in the store's time zone.
- At least one full week, so weekday mix matches.
- End the window before the newest days. Google says recent days are incomplete and conversions can arrive up to 90 days after the click; for Google, measure your own delay with the "Days to conversion" segment (Google's page on it was read only as a search excerpt).
- Note any promotion, launch, stock-out, site change or attribution setting change inside the window.

## 2. Store side

| Line | Value |
|---|---|
| Orders | |
| Sales, excluding VAT or sales tax | |
| minus refunds | |
| minus discounts (if not already out) | |
| minus shipping charged (if you treat it as pass-through) | |
| **Net sales** | |
| New-customer orders and net sales | |
| Orders with a paid click (UTM or click ID), per platform, one order counted once | |

## 3. Platform side, one row per platform

| Platform | Attribution setting | Spend | Purchases | Purchase value | of which view or engaged view | of which modelled (if shown) | Value includes VAT? Shipping? | Currency |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

Where to find the splits:

- **Meta:** Compare Attribution Settings (1-day click, 7-day click, view, engage-through side by side). Use the same attribution model for every ad set you compare.
- **Google:** Conversions vs All conversions; Segment, Conversions, Ad event type for engaged views; conversion-time columns for dates; Original conv. value when lifecycle goals are on.
- **TikTok:** custom columns for click-through, view-through and engaged view-through.

## 4. The checks

| # | Check | Pass | Fail means |
|---|---|---|---|
| 1 | Same revenue basis on both sides (VAT, refunds, shipping, currency) | Yes | Fix the basis before anything else |
| 2 | Sum of click-based platform claims vs store orders with a paid click | Claims at or below paid-click orders | The difference is the minimum number of orders claimed by more than one platform |
| 3 | Each platform's gap ratio this week vs the last four weeks | Inside its usual range | A tracking break, duplicate events, a setting change or a platform change |
| 4 | Meta: pixel and server purchase events share event_id and event name | Yes | Possible double counting. Events Manager "Total events" are not a dedup check |
| 5 | Google: one purchase action Primary; GA4 imports secondary; no non-purchase actions Primary with values | Yes | Inflated conversions or value |
| 6 | TikTok: pixel and Events API share event_id | Yes | Possible double counting |
| 7 | Store orders and platform purchases moved in the same direction this week | Yes | If the platform fell and the store did not, suspect tracking. If both fell, look at the ads or the store |
| 8 | No attribution setting or model change inside the window | None | Compare like with like, or re-benchmark |

## 5. Read the result

- **Platforms together claim more than the store sold.** Normal when views and overlap are included. Report the overlap floor and the view share, not "the platform is wrong".
- **One platform's gap ratio jumped.** Treat as a tracking or setting problem until checked.
- **The store sees much less than a platform for a slow, view-led channel** (TikTok, Pinterest, YouTube). Click data under-credits these. Judge over weeks, and use a holdout before cutting.
- **The store sees more than the platform.** The platform is missing orders: ad blockers, consent, lost click IDs, checkout script changes, or purchases outside its window. Server-side events help the platform see more: Meta says its Conversions API is "less impacted than the Meta Pixel by browser loading errors, connectivity issues and ad blockers". They do not change the store's number.

## 6. Split the gap

Only after every check in section 4 passes. One row per platform, in orders or in revenue:

| Line | Orders or revenue | How to get it |
|---|---|---|
| Platform claim | | Platform report, chosen window |
| minus timing | | Sales in the window by click date vs by order date (Google's conversion-time columns; the store's click dates), time zone shift, last days still filling in |
| minus definitional | | View-through and engaged view, modelled conversions, VAT and shipping in the value, refunds, added new-customer value, a different window or model, orders also claimed by another platform |
| **= Explained claim** | | |
| Store-verified | | One order counted once, by click |
| **Unexplained residual** | | Explained claim minus store-verified |

Rules:
- Never force the residual to zero, and never spread it across the other buckets to make the table close. A perfect match usually means something was adjusted or hidden.
- A residual can be positive or negative. Track it per platform each week, like the gap ratio. A stable residual is the account's normal; a growing one is the next thing to investigate.
- If a bucket cannot be measured, write MISSING in it rather than an estimate, and say the residual includes it.

## 7. Write it down

One line per platform, kept week to week:

```
<week> | <platform> | claimed €X | store-verified €Y | ratio X/Y | view share Z% | timing / definitional / unexplained | note
```

A stable ratio is the account's normal. Explaining the gap once and then tracking the ratio saves the same conversation every week.
