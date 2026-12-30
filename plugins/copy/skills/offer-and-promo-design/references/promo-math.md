# Promo maths and offer levers

All prices below are net of VAT or sales tax unless stated. Every number in the examples is invented to show the arithmetic.

## Discounts

```
CM% after discount           = (CM% - d) / (1 - d)
Break-even ROAS after        = 1 / CM% after discount
Orders needed to stand still = CM% / (CM% - d)
Discount cost                = d x net revenue at full price, for every order that gets it
```

Why: with net price P and variable cost V per order, contribution is P - V. After a discount it is P(1 - d) - V, which is (CM% - d) x P. Divide by the new price P(1 - d) for the new CM%; divide the old contribution by the new one for the orders needed.

A discount code also goes to people who would have bought at full price. Their discount is pure cost. That is why narrow scope (new emails only, lapsed list only) often beats a deeper public cut.

## Free shipping threshold

**Method**

1. Export order values for the last 90 days.
2. Note what shipping costs you per order and what customers pay now.
3. Pick a candidate threshold above today's average order, at a level one more typical item would take a common basket.
4. Cost: shipping fees you stop collecting from orders already above the threshold, plus fees you stop collecting from orders that rise to it.
5. Gain: contribution from the extra items in orders that rise to the threshold.
6. The gap between cost and gain has to come from extra orders. Work out how many, and judge whether that is plausible.

**Worked example (invented):** 3,000 orders in 90 days, average order €58, CM 40%. Customers pay €5 shipping today. Candidate threshold €70.

| Line | Number |
|---|---|
| Orders already at €70 or more, now not paying €5 | 600 x €5 = €3,000 lost |
| 900 orders between €50 and €70; assume 30% add a €15 item to reach €70 | 270 orders |
| Shipping fees lost on those 270 | 270 x €5 = €1,350 lost |
| Contribution from their extra item (€15 x 50% CM on that item, assumed above the store's 40% because the order's shipping and packing are already paid) | 270 x €7.50 = €2,025 gained |
| Net before any new orders | €2,025 - €4,350 = -€2,325 |
| Extra orders needed to cover it (contribution about €23.20 each) | about 100, or 3.3% more orders |

Reading: the threshold pays only if free shipping brings about 3.3% more orders over the 90 days. That is a question for a test, not a guess. Set the threshold higher, or keep it and test, then check after four weeks.

## Gift with purchase

```
Cost per qualifying order = landed cost of the gift (+ any extra packing or shipping)
Compare with              = the discount that would cost the same
```

Example (invented): a gift that costs you €4 on orders over €80, against 10% off those orders (average €90, so €9). The gift costs less than half as much, but works only if buyers want it. Ask the quote bank whether they would.

"Worth €20" is a price claim: true only if the gift is sold on its own for €20. Do not raise the price of what they buy to pay for the gift; that breaks the "free" rules (see price-and-urgency-rules.md).

## Bundles

```
Bundle contribution = bundle price - sum of item costs - shipping, packing and fees for one order
Bundle CM%          = bundle contribution / bundle price
```

Keep bundle CM% above the floor. Bundle items that are used together, so the bundle makes sense to the buyer, and count the saving when one parcel replaces several. "Save €10" must be true against the prices the items are actually sold for separately.

## Buy one get one

Example (invented): item €40, cost €12 per unit, shipping and packing €6 per order.

| Offer | Revenue | Costs | Contribution | CM% |
|---|---|---|---|---|
| One unit, full price | €40 | €12 + €6 | €22 | 55% |
| Buy one get one free | €40 | €24 + €6 | €10 | 25% |
| Buy one, second half price | €60 | €24 + €6 | €30 | 50% |

Buy one get one free is a 50% discount on two units; the store needs 2.2 times the orders to stand still. "Second one half price" often keeps the margin and still raises the order.

## Spend-and-save tiers

"€10 off €80, €25 off €150" is 12.5% off at €80 and 16.7% off at €150. The effective discount is highest right at each threshold. Check each against the discount table in SKILL.md.

## Subscriptions

Subscribe-and-save trades a discount on every order for more orders per customer. Judge it on contribution per subscriber over 6 to 12 months, net of churn, against the same customers buying one-off. Terms before payment, consent, and a simple cancel are legal duties in the US (see price-and-urgency-rules.md).

## The four offer questions, for products

Score each from 1 to 10 and fix the lowest first.

| Question | What raises it in a store |
|---|---|
| How much do they want the result? | Name the result in the buyer's words, not the product's features. Show the moment it matters (from the quote bank) |
| How sure are they it will work for them? | Reviews from buyers like them, specific proof near the price, a guarantee that covers their exact doubt, a size or shade finder |
| How long until they have it? | Delivery dates, not "fast shipping"; express options; for slow-result products, what they notice first and when |
| How much hassle? | Free exchanges, prepaid returns, no account needed to check out, a starter kit that removes choices |

Prefer raising these to cutting the price: a better guarantee or clearer delivery dates cost little margin, and a discount costs margin on every order, including the ones that would have happened anyway.
