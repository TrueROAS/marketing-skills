# Flow library

Message plans for each core flow. Delays are described as starting points ("same day", "next day"); take the exact delays from the platform's pre-built flow, then test one change at a time. Every message has one job. Lines in quotes are made-up examples of shape, for made-up stores.

## Welcome

| # | When | Job | Notes |
|---|---|---|---|
| 1 | Right away | Deliver what the sign-up promised (the code, the guide, the quiz result) | If the pop-up promised a code, the code is in the subject or the first line. Nothing else competes with it |
| 2 | Next day or two | Why this store: the founder's reason, how the product is made, what makes it different | Facts only. A real photo beats a stock lifestyle shot |
| 3 | A few days later | Bestsellers, with the review line that sells each one | Use real review sentences and real counts |
| 4 | Later | The doubt most new customers have (fit, how to choose, shipping), answered | Pull it from tickets and 3-star reviews |
| 5 | Before the code expires | Reminder that the welcome offer ends, if it really does | Only if the code has a real end date |

Exit on first order. SMS welcome: one message confirming the subscription and what they get, then nothing until there is something worth texting.

## Browse abandonment

| # | When | Job |
|---|---|---|
| 1 | Same day | The product they looked at, its main reason to buy, one review line |
| 2 | Next day or two (optional) | The doubt for that product (fit, use, compare with a sibling product) |

Keep it light: they did not add to cart, so a hard push reads as surveillance. Exit on add to cart.

## Cart and checkout abandonment

| # | When | Job | Discount |
|---|---|---|---|
| 1 | Same day, a few hours after | The exact items, the answer to the likely doubt, the way back | Never |
| 2 | Next day | Proof: a review from a similar buyer, how it is made, how it is used | No |
| 3 | A couple of days later | Last reminder; an incentive only if margin allows and it has real rules | Optional |
| SMS | Same day, inside quiet hours, consent given | One line: store name, what is saved, the link, opt-out | Never in the first text |

Checkout abandoners gave an email address in checkout; check the platform's consent setting for whether they may receive marketing.

## Post-purchase

| # | When | Job |
|---|---|---|
| 1 | Right away | Order confirmed, what happens next, when it ships (transactional; keep it free of promotions where the law or platform requires) |
| 2 | When it ships | Tracking, delivery window |
| 3 | Around delivery | How to use, care or set up the product; what to do if something is wrong |
| 4 | After they have used it | Ask for a review: one question, one click. Ask everyone, not only happy buyers |
| 5 | Later | A product that goes with what they bought, chosen from what other buyers bought next |

Review requests go to every buyer, and incentives for reviews are disclosed (see `customer-language-research` and `copy-check` for review rules).

## Replenishment

For consumables. Time the message from how long the product lasts: a few days before a typical customer runs out. Get that period from the product (a 30-day supply) or from the store's own reorder data (median days between orders of the same product). One message, maybe one reminder. Subject names the product and the timing: "Your coffee is probably running low".

## Win-back

- "Lapsed" means longer than the store's usual gap between orders. Compute it from the order export: for customers with two or more orders, the median days between first and second order. Send the win-back after that gap has passed, plus some margin.
- Message 1: what is new or restocked since their last order.
- Message 2: their favourite, or what buyers like them bought.
- Message 3: an incentive if the margin allows, with a real end date.
- After the series, people who still do not engage move to sunset.

## Sunset

- Who: no clicks, no site visits and no orders for a long period (choose it from the store's own data; opens are not reliable because of Apple Mail Privacy Protection).
- Message 1: "Do you still want to hear from us?" with one button to stay.
- Message 2 (optional): what they will miss, the same button.
- Then suppress the ones who did not click. A smaller list that engages protects delivery for everyone else.

## Sale campaigns

| Send | Job | Audience |
|---|---|---|
| Early access (optional) | Subscribers or past buyers first | Engaged subscribers, VIPs |
| Open | What is on sale, how much, until when | Engaged subscribers |
| Reminder | Bestsellers in the sale, stock or sizes left if true | Engaged, not yet bought |
| Last day | "Ends tonight at [time and time zone]", once, only if true | Engaged, not yet bought |

Exclude anyone who bought in the sale from the later sends. Copy for the offer comes from `offer-and-promo-design`.
