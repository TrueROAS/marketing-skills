---
name: copy-check
description: The last pass on any e-commerce copy before it goes live, and the final step of every other copy skill. Checks claims with no proof behind them, countdowns, stock badges, was prices and review claims with no fact behind them, AI tells by sentence shape and by word, the store's own banned words, and text over a platform's character limit or against its editorial rules. Returns a verdict, one fix per failing line, and the revised copy with character counts. Use when someone asks "check this copy", "does this sound like AI", "make it sound less like ChatGPT", "de-slop this", "is this claim OK", "can I say this in an ad", "is this too long for a Google headline", "review my ad before launch", "proofread my product page", "can I use a countdown timer" or "is my was price allowed". Works on ads, product pages, feed titles, emails, SMS and landing pages. Not legal advice.
---

# Copy check

One pass before anything ships. Work in this order: facts first, because a good line that says something false still has to go; then pressure elements; then AI tells; then voice; then limits. Change only what fails a check, and give every change a reason.

## Step 0: What you have

List what the person gave you and ask for what is missing. Do not guess any of it.

| Item | Why it matters |
|---|---|
| The copy exactly as it will run | Check the real text, not a summary of it |
| Where each piece runs (Meta Feed primary text, Google RSA headline, product page, email subject, SMS, feed title) | Limits and rules are per field |
| Markets sold into (US, EU, UK, other) | Price, urgency and review rules differ |
| Category (supplements and health, cosmetics, food, kids, environmental claims, finance) | These carry extra claim rules |
| Proof on hand: review app numbers with date, test results, certificates, shipping, returns and guarantee policies, price history for any "was" price, the real end of any deadline, the source of any stock count | Every claim is checked against this |
| The store's voice profile (from the `store-voice` skill) with its banned words and claims ledger | Without it, the voice check uses only the samples given, or is skipped, and the answer says so |
| The quote bank and proof inventory (from `customer-language-research`) | Customer words and proof that lines may lean on |

## Step 1: Decide how much to change

| Case | Signs | What to do |
|---|---|---|
| A. Generated or empty | Fits any store, no facts, tells in most lines | Rebuild each line from the facts and the customer's words. Keep nothing that has no source |
| B. A real voice | Specific, uneven, has opinions, a few rough edges | Keep the writer's words and angle. Fix only what fails: false or unproven claims, pressure without a fact, limits, banned words. Leave quirks that are the brand |
| C. A point request | "Is this headline OK?" "Shorten this." | Change only that line. Mention any false claim elsewhere in one line, without rewriting it |

Leave-alone rule: before answering, go through every change. If you cannot name the check it failed, put the original back.

## Step 2: Claims and facts

Read line by line and put every statement of fact in one bin.

| Bin | Example (made up) | Action |
|---|---|---|
| Sourced fact | "Ships in 1 to 2 business days" and the shipping policy says so | Keep. Note the source |
| Customer words | A review line, quoted and attributed | Keep as a quote, never as the store's own claim. Do not change its wording; trim only with "..." and only if the meaning stays |
| Needs proof | "Our best-selling serum", "4.8 stars", "lasts all day" | Replace with `[NEED: <evidence>]` and name what would allow it: a sales report for a stated period, the review app's count and average with a date, a wear test |
| Category claim | "Helps you sleep", "eco-friendly", "clinically proven", "safe for babies" | Keep the claim only at the strength the evidence supports, and list it for review by someone who knows the category rules. See [references/claims-and-pressure.md](references/claims-and-pressure.md) |
| Invented | A number, result or testimonial nobody gave you | Delete it. Never swap a vague claim for an invented precise one |

Checks that catch most problems:

- **One customer becomes "most people".** A single review ("took a week to get used to it") stays a quote. "Most people need about a week" or "customers love" needs data covering those customers; otherwise it is Needs proof.
- **Numbers.** Each traces to a source and a date. Round numbers with no source ("10,000 happy customers") are the usual invention.
- **Best, number one, fastest, better than a named rival.** Needs proof covering the market and period claimed. Otherwise write the specific fact instead.
- **Ratings and review counts.** Take them from the review app with a date. The FTC's reviews rule bars showing reviews as if they were most or all of them while ones with low ratings are held back.
- **Guarantees and policies.** The words must match the written policy. EU law gives buyers 14 days to withdraw from most online purchases, and both EU and UK rules ban presenting a right the law already gives as a special feature of your offer. In the EU, "14-day returns" restates the law: offer more, or describe it as the legal right it is.
- **Meta ads.** Meta's standards bar ads that assert or imply a personal attribute of the viewer. Meta's own example of a breach asks viewers whether they want younger-looking skin; a line about what the cream does is allowed. Talk about the product, not the viewer's condition.

Never call copy "compliant", "approved" or "legal". Say which checks it passed and what still needs a person who knows the rules.

## Step 3: Pressure and price elements

Each element needs the fact that makes it true. If the fact is missing, rewrite the element to say only what is true, or drop it. Never write a fake one, not even as a placeholder.

| Element | True only if | Ask for |
|---|---|---|
| Countdown, "ends Sunday", "last chance" | The offer really ends then, for everyone, and the timer never restarts | End date and time with time zone; what happens after |
| "Only 3 left", "almost gone" | The number comes from live inventory and is current | The inventory source and how often it updates |
| "Selling fast", "trending" | A real sales rate backs it for a stated period | The sales data |
| "Was €80, now €60", "25% off" | EU: the "was" price is the lowest price of the previous 30 days and the percent is worked out from it. US: the old price was really offered, openly and regularly, for a reasonably long time. UK: the old price ran on the same site long enough, right before the sale and for no shorter than the sale, with real sales at it | The price history |
| RRP or "list price" | US: substantial sales at that price are being made in your area. A Shopify compare-at price is your own former price, so it follows the row above | Evidence of those sales |
| "Free gift", "free shipping" | It is really free, every condition is stated up front, and the price was not raised to pay for it | The terms |
| Stars, review counts, "loved by" | Real buyers, every rating shown, incentives disclosed, nothing paid for positive reviews | Review app numbers and how reviews were collected |
| "Limited edition", "back soon" | A real production limit, a real restock date | The production or restock fact |
| "Cancel anytime" on a subscription | Cancelling is simple and the terms come before payment details | The cancel steps |
| Creator, affiliate or influencer copy | The paid or gifted connection is disclosed | The relationship |

Rule rows by market, with the date each was read: [references/claims-and-pressure.md](references/claims-and-pressure.md).

## Step 4: AI tells

The full list, with search strings for a quick scan, is in [references/ai-tells.md](references/ai-tells.md). The shapes matter more than any word list: a draft can avoid every listed word and still read as generated.

**Bans (a tell even once):**

1. **Staged contrast.** Denies a claim nobody made, then gives the "real" one: "This isn't just a candle, it's a ritual." Say the second half plainly, with its fact.
2. **Absence list.** "No fillers. No nasties. Just results." Say what is in it. Keep one absence only when buyers ask about it ("fragrance-free" when reviews ask).
3. **Tail pile-up.** A finished sentence, then a comma and an "-ing" phrase or a string of extras. Stop at the claim; a new fact gets its own sentence.
4. **Answering its own question.** "The secret? Cold-pressed oil." State it.
5. **Drumroll.** "Here's the thing:", "One word: comfort." State it.
6. **Stock openers.** "Imagine...", "Whether you're X or Y...", "In a world where...", "Introducing...". Open with the product, the buyer's problem or the offer.
7. **Tidy closer.** A quotable last line that fits any brand: "Because you deserve to feel good." End on the offer, a fact or the call to action.
8. **Em dashes** in ads, subject lines, SMS, titles and buttons. Use a full stop, comma or colon.

**Caps (fine once in a piece, a tell when repeated):** groups of three when there were not three real things; runs of fragments ("Soft. Light. Yours."); empty intensifiers; inflated words that stand in for a fact; every bullet starting the same way or with a bold label; emoji as bullet points unless the voice profile uses them; calling one product a formula, a blend and a solution on one page; every sentence and section the same length.

**Three questions for each headline, hook and subject line:** Can the reader picture it? Could it be shown true or false? Could a competitor run it unchanged? If the last answer is yes, rewrite with the product's own fact, or mark `[NEED: what makes us different from <named competitor>]`.

**Second pass.** Fixes create new habits: every staged contrast turned into ", because...", every closer turned into a list of facts. Read the revised copy once more and break any pattern that now repeats three times.

**Still fine, do not over-correct:** customer quotes as written; a real list of three; one fragment chosen on purpose; FAQ questions; one plain absence buyers ask about ("No subscription needed"); quirks the voice profile records as the brand's own.

## Step 5: Voice and banned words

With a voice profile: check its never-use words (and their close variants), its mechanics (spelling, emoji, exclamation marks, capitals, how product names are written) and its traits. Report drift as "breaks <trait>; should sound like <sample line from the profile>". A banned word inside a customer quote stays: it is the customer's.

Without one: compare against any samples given, or skip this step and say so. Suggest the `store-voice` skill so the next check has a profile.

## Step 6: Limits and editorial rules

Count characters for every field that has a limit and print the count next to each line. Count with a tool when one is available (`=LEN(A2)` in a sheet), never by eye. Spaces and punctuation count.

| Field | Limit | Kind |
|---|---|---|
| Meta Facebook Feed (image or video): primary text, headline | 50 to 150, 27 | Recommended |
| Meta Instagram Feed image: primary text, headline | 125, 40 | Recommended |
| Google RSA: headline, description, path | 30, 90, 15 (up to 15 headlines, 4 descriptions) | Hard |
| Google sitelink text, callout | 25, 25 | Hard |
| Performance Max: long headline, business name | 90, 25 | Hard |
| Merchant Center title | 150; shoppers usually notice only the first 70 or fewer | Hard, plus advice |
| Merchant Center description, short title | 5,000; short title 5 to 65 recommended | Hard, recommended |
| Merchant Center promotion title | 60 | Hard |
| Shopify SEO title, meta description | Up to 70 accepted, 60 suggested; 160 recommended | Shopify advice |
| SMS | 160 per message (153 per part when split); 70 (67) once any emoji or non-GSM character appears | Encoding |

Google counts each Chinese, Japanese or Korean character as 2. One emoji or curly quote in an SMS switches the whole message to the shorter limit.

Editorial rules that copy most often breaks: Google rejects gimmicky capitals, repeated punctuation ("!!") and gimmicky symbols. Merchant Center titles and descriptions carry no promotional text (price, sale, shipping) and no capitals for emphasis; descriptions carry no links and no comparisons with other products. Meta requires weight loss, supplement and cosmetic ads to target people 18 or older, and bars statements of inferiority about appearance and promises of a specific result within a set time without qualifiers.

Sources, dates and the limits that could not be verified: [references/platform-limits.md](references/platform-limits.md). Platforms change limits without notice. When a launch depends on an exact number, check the platform's own page.

## Step 7: Answer

Lead with the verdict. Put copy in blockquotes and keep commentary outside them, so the copy can be lifted as is.

```
Verdict: Ready after 4 fixes. 2 claims need evidence before they run.

| # | Line | Check | Problem | Fix |
| 1 | Headline 2 | Pressure | "Ends tonight" but the sale has no end date | Use the real end date, or cut |
| 2 | Primary text | AI tell | Staged contrast | Say the claim with its fact |

Revised copy (characters in brackets)
> Headline 1: Stonewashed linen sheets (24)

Needs from you
- [NEED: review count and average from your review app, with today's date] for "4.8 stars"

Checks run: claims, pressure, AI tells, voice (profile given), limits (Meta Feed and
Google RSA, read 5 Nov 2026). Not legal advice.
```

Do not invent proof to fix a vague line, edit customer quotes, praise the draft, or touch lines that passed.

## Worked example (made-up product and copy)

> **Before (Meta primary text):** "This isn't just a water bottle, it's a lifestyle. Crafted with care, it keeps drinks cold for 24 hours, ensuring you stay refreshed all day. Only 3 left!"
>
> **Findings:** staged contrast (ban); "crafted with care" fills space with no fact (cap); tail pile-up after "24 hours" (ban); "24 hours" needs a test result; "Only 3 left" needs live stock.
>
> **After:** "Double-walled steel, 750 ml. Keeps drinks cold for [NEED: hours from your cold test, with the room temperature]." The stock line is dropped until the inventory feed backs it. A line like "ice still rattling at 5 pm" would read better, but it is a claim too, so it waits for the same test.

## References

- [references/ai-tells.md](references/ai-tells.md): every shape and word, with search strings and fixes, dated.
- [references/claims-and-pressure.md](references/claims-and-pressure.md): US, EU and UK rule rows for prices, urgency, reviews, subscriptions and category claims.
- [references/platform-limits.md](references/platform-limits.md): every limit with its page, the date read, and what is unverified.
- [references/sources.md](references/sources.md): sources, dates, and the skills this one borrows ideas from.
