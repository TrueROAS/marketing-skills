---
name: store-page-cro
description: Find why an e-commerce store's product, collection, landing or cart page does not convert, and rank the fixes by the money at stake. Covers reading the funnel to find the leaking stage, ruling out tracking, stock, price, traffic mix and speed first, reviewing the page for clarity, message match with the ad or email, objections and proof, honest urgency, stock and price claims, money at stake per fix, whether to ship or A/B test given the store's traffic, and a change plan with a rollback condition. Use when someone says "my product page isn't converting", "lots of add to carts but few checkouts", "people leave my landing page", "CRO audit", "why don't people buy", "what should I A/B test on my store", "my ads get clicks but no sales", or shares a page URL, screenshots or funnel numbers. To rewrite the product page copy itself use product-page-copy. To design the offer use offer-and-promo-design.
---

# Store page conversion for e-commerce

A procedure for finding where a store loses buyers between the click and the order, what on the page causes it, and which fix is worth the most. It works from screenshots and funnel numbers; it never promises a lift. Thresholds and rules are dated (last checked 5 Nov 2026, see `references/sources.md`).

Labels, keep them in your answers: **Google says** / **W3C says** = the standard's own page. **Practitioners** = habits. **Math** = arithmetic anyone can check. **Assumption** = a number the person or you chose, to be replaced by a test.

## 1. Step 0: data inventory

List what you have and what is missing before judging anything.

| Input | Detail |
|---|---|
| The page | URL or screenshots, on mobile first when most sessions are on phones (check the device split) |
| Funnel numbers | Sessions, product page views, add to cart, reached checkout, orders, for the same date range, split by device and by traffic source |
| Where the traffic comes from | The ad, email or post that sends people here, with its exact promise and offer |
| Money | AOV and contribution margin per order (from `break-even-roas` in the ads set if installed) |
| Customer words | Reviews (3-star first), return reasons, support tickets, site search terms, post-purchase survey answers. `customer-language-research` if it has been run |
| What changed | Price, theme, apps, shipping rules, stock, promos, tracking, in the period of the drop |

Name the source of every number (store analytics, GA4, ad platform), its date range, time zone and currency. Store analytics and GA4 count sessions differently; never mix them in one funnel. Ask for missing numbers instead of guessing.

## 2. Find the leaking stage

Compare each step with the store's own past and with its other devices and sources. Published benchmarks for these rates disagree widely; use them at most as a rough sense check.

| Where people drop | What it usually means | Look first at |
|---|---|---|
| Ad clicks to landing page views | Not the page copy: speed, broken tracking, accidental taps. Practitioners flag landing page views under 60 to 70% of link clicks | Speed, redirects, tracking |
| Land and leave fast | First screen does not match the promise that brought them | Message match, first screen |
| Product views to add to cart | The page does not settle "is this right for me, and worth it" | Clarity, objections, proof, price, variants, images |
| Add to cart to checkout | A surprise in the cart | Shipping cost, threshold, delivery time, total, cart clutter |
| Checkout to order | Cost, payment or trust at the last step | Shipping and taxes shown late, payment options, forced account creation |
| One device far worse | A layout or speed problem on that device | The page on that device |
| One source far worse | Wrong promise or wrong audience from that source | The ad or email; hand the traffic question to the ads skills |

A good ad click-through rate with a poor conversion rate after the click usually points at the page, the price or the offer. An ad that draws the wrong people can look the same, so check message match and the split by source before blaming the page.

## 3. Rule out what is not the page

Before any page change, check:
1. **Tracking.** Orders in the store match orders in the analytics tool for the period. If the ads set is installed, use `tracking-health-check`.
2. **Stock and variants.** Popular sizes or colours sold out show as a conversion drop.
3. **Price and shipping changes**, including a competitor's sale.
4. **Traffic mix.** A new campaign or a shift to colder audiences lowers conversion without the page changing.
5. **Season and day of week.** Compare with the same weeks last year where possible.
6. **Speed and stability.** Google's Core Web Vitals call a page good when, at the 75th percentile of page loads, Largest Contentful Paint is within 2.5 seconds, Interaction to Next Paint is 200 milliseconds or less, and Cumulative Layout Shift is 0.1 or less. Check with PageSpeed Insights on the mobile tab.

## 4. Review the page, in order of impact

1. **First screen clarity.** Without scrolling on a phone: what it is, who it is for, why this one, the price. If a visitor has to scroll to learn what the product is, fix that first.
2. **Message match.** The headline and the first image carry the same promise and offer as the ad or email that sent the visitor. A "20% off" ad landing on a full-price page loses the click.
3. **Objections answered where the doubt happens.** Size and fit next to the size selector, delivery time and cost next to the price, returns next to the button, "will it work for me" near the top.
4. **Proof at each point of doubt.** Reviews near the price and the button, specific results, photos from customers. Score each proof element (section 6).
5. **Friction.** Variant selection that hides the price or stock, a button that scrolls out of view, pop-ups that cover the product on mobile, text below the W3C contrast minimum (4.5:1 for normal text, 3:1 for large text), slow images.
6. **Honest pressure only.** Every countdown, stock badge and "was" price passes section 7.

Checklists per page type (product, collection, ad landing page, cart) in `references/page-checklists.md`.

## 5. Find the objections in the customer's words

The page answers the questions customers actually have, not the ones the brand imagines. Sources, best first:
- 3-star reviews and return reasons: the doubt that was not settled before buying.
- Support tickets and pre-sale chats: the question asked right before buying.
- Site search terms: what visitors looked for and maybe did not find.
- A post-purchase survey question, "What almost stopped you from buying?"
- Ad comments: objections from people who did not buy yet.

Count each theme and fix the most frequent first. Write the answer in the customer's own words.

## 6. Score each proof element

Score every proof element (review block, testimonial, rating, press, guarantee, number) from 0 to 2 on four checks, for a total of 0 to 8:

| Check | 0 | 1 | 2 |
|---|---|---|---|
| Specific | Vague praise | A result | A result with a number or time frame |
| Checkable | No source | A name | A source the visitor can check (verified review, linked article) |
| Like the reader | Unclear who | A type of person | Someone in the reader's situation |
| Placed at the doubt | Far from any decision | On the page | Next to the doubt it answers |

Low scores on strong proof mean a placement fix, which is cheap. Low scores because the proof does not exist mean collecting it: ask buyers for a review after they have used the product. Never write proof that does not exist.

## 7. Pressure elements: legitimate only if

| Element | Legitimate only if |
|---|---|
| Countdown timer | The offer really ends at that time, for everyone, and the timer does not reset on reload or return |
| "Only X left" | X comes from live inventory |
| "X people viewing" or "X sold today" | The number is real and current |
| "Was" price | It is a price the store really offered, openly and for a real period before the sale; in the EU and UK, specific rules decide which earlier price may be shown. Check with `offer-and-promo-design` or `copy-check` |
| Reviews and ratings | All reviews are shown, including negative ones, incentives are disclosed, none are bought or written by the brand |
| "Free shipping" | No condition is hidden; the threshold is stated next to the claim |

If an element fails, remove it or make it true. Never write a fake one. The `copy-check` skill runs the same test on the copy.

## 8. Rank fixes by money at stake

For each fix, estimate the monthly money at stake as a range, never as a promise:

> Math: extra contribution per month = visitors who reach the stage x current stage rate x assumed relative improvement x rate of the later stages x AOV x contribution margin.

Use a low and a high assumed improvement (for example 5% and 15% relative) and show both ends. Then rank by money at stake, confidence in the cause (how many evidence sources point at it) and effort. Rank a cheap, well-evidenced fix above a redesign. Formulas and a worksheet in `references/money-and-testing.md`.

## 9. Ship it or test it

- **Ship without a test**: broken things, missing information (no delivery time, no size guide), slow pages, false or unclear claims. Fixing them is not a judgment call.
- **Test**: judgment calls (a new headline, a new layout, a different offer framing), when traffic allows.
- **Math**: to detect a change between two versions at 80% power and 5% error, each version needs about 16 x p x (1 - p) / d² sessions, where p is the current conversion rate and d the absolute change. At 3% conversion, detecting a 10% relative lift (0.3 points) needs about 52,000 sessions per version; a 20% lift needs about 13,000.
- If the store cannot reach that in 2 to 4 weeks, ship the change, watch the stage rate against the same days before, and write down what else changed that week. Say plainly that a before-and-after comparison is weaker than a test.

## 10. How to answer

1. **Verdict**: the stage that leaks most and the most likely cause, in two sentences.
2. **Numbers**: the funnel with the leaking stage marked, each number with its source.
3. **Ranked fixes**: a table with fix, stage, evidence, money at stake (low to high), effort, and ship or test.
4. **Three short lists**: facts (with source: store, analytics, calculation), hypotheses (with what would confirm each), missing data.
5. **Change plan**: one change at a time, each with the metric to watch, the date to read it, and the rollback condition decided before the change. Make no change yourself unless the person asks.

Copy rewrites go to `product-page-copy`, offer changes to `offer-and-promo-design`, and every new line through `copy-check`.

## 11. Worked example (made-up store and numbers)

> Linen bedding store, last 30 days, store analytics. Mobile: 18,000 product page sessions, 4.0% add to cart, 48% of carts reach checkout, 70% of checkouts order. Desktop: 6,000 sessions, 7.5% add to cart. AOV \$140, contribution margin 40%.
>
> **Verdict:** mobile add to cart is about half of desktop's; the product page on phones is the leak. Tracking matches store orders and stock is full, so it is the page. On a phone, the size guide sits below 4 screens of photos, and 11 of 30 recent 3-star reviews say the duvet cover "runs small".
>
> **Fix 1:** size guide link next to the size selector, plus one line on fit in the customers' words. Money at stake (math, assumption of 5% to 15% relative lift on mobile add to cart): 18,000 x 4.0% x 0.05 to 0.15 x 48% x 70% x \$140 x 40% = about \$680 to \$2,030 a month. Effort small. Ship: missing information.
> **Fix 2:** move two fit-related reviews next to the price (proof score from 3 to 6 of 8). Ship.
> **Fix 3:** new mobile headline. Judgment call; 18,000 sessions a month cannot read a 10% lift in a reasonable time, so ship after fixes 1 and 2 have been read, not alongside them.
>
> **Plan:** fix 1 on Monday, read mobile add to cart after 14 days against the 14 days before; roll back if it falls below 3.6%. (Math: 14 days is about 8,400 mobile sessions and 336 add to carts at 4.0%; chance alone moves that between about 3.6% and 4.5%, so a rollback line at 3.8% would fire on noise.)

## References

- `references/page-checklists.md`: what to check on product, collection, ad landing and cart pages.
- `references/money-and-testing.md`: money at stake worksheet, sample size table, before-and-after rules.
- `references/sources.md`: every standard with its URL and date read, and the skills this one borrows ideas from.
