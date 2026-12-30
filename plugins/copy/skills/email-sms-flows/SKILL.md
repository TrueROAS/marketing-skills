---
name: email-sms-flows
description: Plan, audit and write email and SMS flows and campaigns for an e-commerce store. Covers welcome, browse, cart and checkout abandonment, post-purchase, replenishment, win-back and sunset flows, sale campaigns, checking overlap between flows before writing, judging flows on revenue per recipient instead of opens, no discount in the first recovery message, subject and preview text as a pair, SMS segment math, consent and quiet hours, and Gmail's sender rules. Use when someone says "abandoned cart emails", "write my welcome series", "post-purchase flow", "win-back emails", "Klaviyo flows", "SMS for my store", "Black Friday email calendar", "my flows make no money", "audit my email flows", or pastes flow stats or an email. Works with any email platform, from pasted stats, exports or screenshots. To design the discount or promo itself use offer-and-promo-design.
---

# Email and SMS flows for e-commerce

A procedure for deciding which flows a store needs, finding what is broken in the ones it has, and writing messages that sound like the store and only promise what is true. Platform and legal facts are dated (last checked 5 Nov 2026, see `references/sources.md`). Email platforms and inbox rules change: when a decision depends on a detail, tell the person to check the page listed there. Nothing here is legal advice.

Labels, keep them in your answers: **Google says** / **Klaviyo says** / **Twilio says** / **Apple says** = their own pages. **FCC rule** = the US regulation text. **Practitioners** = habits. **Made-up** = example numbers and lines.

## 1. Step 0: inventory

| Input | Detail |
|---|---|
| Platform | Klaviyo, Omnisend, Shopify Email, Mailchimp, Attentive, Postscript or other; email, SMS or both |
| Flows today | Each flow's trigger, filters, number of messages, delays, and last 90 days of recipients, placed orders, revenue, unsubscribes and spam complaints per message |
| List | Size, growth source (pop-up, checkout, quiz), share engaged recently, SMS consent status |
| Store facts | Bestsellers, how long a product lasts (for replenishment), the median days between a first and second order (from the order export) |
| Money | AOV, contribution margin, the discount policy and the most the store can give (from `offer-and-promo-design` or `break-even-roas` if installed) |
| Customer words | Reviews, tickets, survey answers; `customer-language-research` if run. Voice from `store-voice` if set up |

Name the source and date range of every number. Revenue in email platforms is attributed by the platform's own window; it is credit, not proof the flow caused the order.

## 2. Audit before writing

Fix the plumbing before the words. In this order:
1. **Overlap.** Browse, cart and checkout abandonment can all fire on one visit. Check that a shopper in the checkout flow is filtered out of cart and browse flows, and that every recovery flow exits when the person places an order.
2. **Re-entry.** How often one person can re-enter each flow. Someone who abandons every week should not get the full series every week.
3. **Smart sending.** Klaviyo says its default Smart Sending window is 16 hours for email and 24 hours for SMS, that it is on in many pre-built flows, and that messages marked transactional are never skipped. Know whether it is suppressing flow messages behind campaigns.
4. **Metrics.** Judge each flow and message on revenue per recipient and placed order rate, with unsubscribe and spam complaint rates as the cost. Not on opens: Apple says Mail Privacy Protection "downloads remote content in the background by default, regardless of whether you engage with the email", which inflates open rates.
5. **Size of the finding.** Skip findings that touch only a handful of people. A fix that affects 3% of a small flow is noise next to a missing flow.

## 3. The flow map

| Flow | Trigger | Its one job | Exit when |
|---|---|---|---|
| Welcome | Signs up | Deliver what the sign-up promised, show why this store, get the first order | Places an order |
| Browse abandonment | Viewed a product, no cart | Bring back the product they looked at, answer the likely doubt | Adds to cart or orders |
| Cart abandonment | Added to cart, no checkout | Remind, answer the doubt that stopped them | Starts checkout or orders |
| Checkout abandonment | Started checkout, no order | Remind with the exact items, remove the last obstacle | Orders |
| Post-purchase | Places an order | Confirm, set expectations, help them use it, then ask for a review after use | Fixed length |
| Replenishment | Days since order of a consumable | Reorder just before it runs out, timed from the product's own usage | Reorders |
| Win-back | No order for longer than the store's usual repeat gap | A reason to come back: new product, a favourite restocked, an offer if the margin allows | Orders |
| Sunset | No clicks, visits or orders for a long period | Ask if they still want emails, then stop sending | Engages, or is suppressed |

Timings: start from your platform's pre-built flow delays and change one at a time. Base replenishment and win-back timing on the store's own order data, not on a generic number. Message-by-message plans for each flow are in `references/flow-library.md`.

## 4. Recovery messages: no discount first

- The first cart or checkout message never carries a discount. Practitioners warn it teaches shoppers to abandon on purpose. Lead with the items, the answer to the doubt and the way back.
- Match the doubt to the price, then replace this guess with the store's own survey and ticket data:

| Product price for its category | Usual doubt | First message answers |
|---|---|---|
| Low | "Is shipping worth it?" | Total with shipping, delivery time, the free-shipping threshold if real |
| Middle | "Will it work for me, will it fit?" | Fit and use, one review from a similar buyer, returns terms |
| High | "Is it worth it, what if I regret it?" | What it replaces or how long it lasts, guarantee as written, payment options, a person to ask |

- A later message may carry an incentive if the margin allows and the offer has rules (one per customer, an end date that is real).

## 5. Writing an email

- **One email, one job, one main button.** If an email needs two buttons of equal weight, it is two emails.
- **Subject and preview text work as a pair.** The preview continues the subject, never repeats it. Klaviyo says the number of preview characters shown varies by device and inbox (its example chart runs from 34 in Gmail on iOS to 236 in Outlook.com), so put the point in the first 30 or so characters. If preview text is left empty, inboxes pull the start of the email, which can be image alt text or the navigation.
- **Sender name** is the store, or a real person at the store if the voice is personal.
- **Body**: the item or the point first, the reason second, proof third, the button. Short paragraphs, readable on a phone without zooming.
- **Plain or designed**: test both on the store's list. Neither wins everywhere.
- Every claim, rating and deadline comes from the proof inventory or the offer terms. `[NEED: source]` where it does not.

## 6. Writing an SMS

- **Segment math.** Twilio says one GSM-7 message holds 160 characters, or 153 per segment when split. A single UCS-2 character, such as an emoji or a curly quote, switches the whole message to UCS-2: 70 characters, or 67 per segment. Twilio bills per segment; check your SMS platform's pricing. Use straight quotes and count before sending. Twilio suggests staying under 320 characters.
- **Who is texting** in the first words: the store name.
- **One link**, one action.
- **Opt-out instructions** as the SMS platform and carriers require.
- **Consent.** In the US, the FCC rule (47 CFR 64.1200) requires prior express written consent for marketing calls made with an autodialer to mobile numbers, and US SMS platforms apply consent rules to marketing texts. The same rule bars telephone solicitations before 8 a.m. or after 9 p.m. local time; some states are stricter. Outside the US the rules differ. Use the platform's quiet-hours and consent settings, and have the merchant confirm with counsel.
- **Fewer texts than emails.** Practitioners keep SMS for the moments that matter most to the buyer: checkout abandonment, shipping updates, a real launch or sale.

Examples with segment counts in `references/sms-rules.md`.

## 7. Campaigns and sale calendars

- Plan the sale's sequence before writing: announce, open, a reminder, the last day. Use "last chance" once, on the last day, and only when the offer really ends then.
- Exclude people who just bought, and people inside a recovery flow, from sale blasts where the platform allows.
- Send sale campaigns to engaged subscribers first. Practitioners do this to keep spam complaints down, since Gmail's spam rate limit (section 8) applies to every send.
- The promo itself (depth, threshold, gift, dates) is designed in `offer-and-promo-design`; ad timing around big sale periods in `sale-period-ads` in the ads set.

## 8. Deliverability basics

Google says every sender to Gmail must set up SPF or DKIM and keep the spam rate in Postmaster Tools below 0.3%. Senders of more than 5,000 messages a day must also set up SPF, DKIM and DMARC, and support one-click unsubscribe in marketing messages with a visible unsubscribe link in the body. Google's own target is a spam rate below 0.10%. Treat the bulk-sender rules as the floor for every store, whatever its size. Detail in `references/email-rules.md`.

## 9. Final pass

Load and run the `copy-check` skill (not optional) on every subject, preview, email and SMS. One customer's experience never becomes a claim about customers in general ("most people...", "customers love...") without data behind it. If it is not installed, at least check: no sentence shapes that read as AI (the "it's not X, it's Y" reveal, questions the email answers itself, three-adjective lists, empty intensifiers); every number, deadline and stock claim is true; each subject and preview fits its first 30 or so characters; each SMS is GSM-7 and its segment count is known.

## 10. How to answer

1. **Verdict** for an audit: the flow that loses the most money and why, in two sentences.
2. **Flow map**: a table of flows with trigger, filters, exits, messages and delays, marking what is missing or overlapping.
3. **Messages**: for each one, name, delay, condition, subject (with character count), preview (with character count), body, button, and for SMS the text with its encoding and segment count.
4. **What to measure**: revenue per recipient, placed order rate, unsubscribe and spam rates, per message. Read it on orders, not recipients: revenue per recipient moves with a handful of orders, so with fewer than about 100 orders per version a difference under roughly 20% is noise (order-count noise alone is about plus or minus 20% at 100 orders, more with uneven order values). If the ads set is installed, the noise table in cut-keep-or-scale gives the exact range.
5. **Three short lists** for audits: facts (with source), hypotheses (with what would confirm them), missing data.
6. **Change plan**: one change at a time, with the metric, the read date and the rollback condition. Make no change in the platform yourself unless the person asks.

## 11. Worked example (made-up store and numbers)

> Checkout abandonment, linen bedding, AOV \$140. Today: one email after 4 hours with 15% off. 90 days: 2,400 recipients, \$9,600 attributed revenue, \$4.00 per recipient. The cart flow also fires for the same people (no filter), so many get two reminders, one with a code.
>
> **Fix the plumbing:** exclude people who started checkout from the cart flow; exit on order.
> **Rewrite:** email 1 without a discount, answering the top return reason (fit):
> Subject: "Your duvet cover is still in your cart" (38 characters). Preview: "Check the size guide first. Returns are free for 30 days" (56 characters; the point sits in the first 30) `[NEED: confirm returns terms]`.
> Body: the item with its photo, one review line about fit, delivery time, button "Back to your cart".
> SMS 1 (consent given): "Acme Linen: your duvet cover is saved. Back to checkout: example.com/c/8Kx Reply STOP to opt out" (96 characters with a placeholder link, GSM-7, 1 segment).
> Email 2, the next day: proof and the care guide. Email 3, two days later: 10% off with a real 48-hour end, only if margin allows.
>
> **Read:** revenue per recipient for the flow after 4 weeks, against \$4.00, with unsubscribe rate as the cost. Rollback, decided before the change: if revenue per recipient and placed orders per recipient are both below the old flow's, restore the old email 1.

## References

- `references/flow-library.md`: each flow message by message, with what each message does and what to avoid.
- `references/email-rules.md`: subject and preview, Gmail sender rules, Apple Mail Privacy Protection, Smart Sending, consent outside the US.
- `references/sms-rules.md`: segment math, characters that switch encoding, consent and quiet hours, examples with counts.
- `references/sources.md`: every fact with its URL and date read, and the skills this one borrows ideas from.
