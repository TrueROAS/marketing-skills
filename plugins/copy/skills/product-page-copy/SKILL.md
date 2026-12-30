---
name: product-page-copy
description: Writes product page copy for Shopify and WooCommerce stores from the product's real facts and the customer's own words. Covers the title, the one-line promise, benefit bullets, the description, specs and size help, FAQ, shipping and returns lines, where reviews go, image callouts for shots to add, the SEO title and meta description, and Google Merchant Center feed titles and descriptions within their limits. Every fact comes from the product record or a document, and a value that only seems likely is left blank and asked for. Works one product at a time or in bulk. Use when someone asks "write my product description", "product page copy", "PDP copy", "rewrite these product descriptions", "bulk product descriptions", "Google Shopping titles", "improve my feed titles", "SEO title and meta description", "my product page doesn't explain why it costs more", or "customers keep asking the same questions before buying". For why a page does not convert, use store-page-cro.
---

# Product page copy

A product page gives a buyer who already wants something like this every fact they need to choose this one and buy it now. Most of those facts already sit in the product record, the policies and the reviews. The copy puts them in the order buyers need them, in the words buyers use.

## Step 0: Data inventory and the fact sheet

Gather these and ask for what is missing:

- **Product record:** name, variants, price, materials or ingredients, dimensions and weight, care, origin, certifications, what is in the box, what it works with.
- **Documents:** supplier spec sheet, test or lab reports, certificates, safety information.
- **Store facts:** shipping times and costs per market, returns, guarantee (from the `store-voice` profile if there is one).
- **Customer language:** the quote bank, objections, word gap list and proof inventory from `customer-language-research`. Without it, ask for 20 to 50 reviews or the ten questions support hears most before purchase. With none of these, say the page will answer the questions we guess, not the ones buyers ask.
- **Voice profile and claims ledger**, if they exist.
- **Traffic:** which ads, emails or searches send people here.
- **Markets and category:** regulated categories carry extra claim rules.
- **Platform:** Shopify has one description field (themes may add tabs or extra fields); WooCommerce has a main description and a short description, which WooCommerce says typically appears next to the product images.

Build a fact sheet before writing a word: fact, value, source. Then hold to these rules:

- A value that only seems likely for this kind of product is made up. Leave it blank, write `[NEED: <fact>]` and ask.
- Praise in reviews stays a review. "Doesn't pill" in reviews can be quoted as a review; the store's own "pill-resistant" needs a test or a spec.
- Image callouts describe a shot to add. Never write as if a photo exists.
- Units are given every time and match across the page and the feed.

## Step 1: Who lands here, and what they need first

| Arriving from | What they know | Lead with |
|---|---|---|
| Cold social ad | The problem, maybe not this product | The problem in their words, then the promise and the proof |
| Search for the product type or brand | They are comparing | What it is, price, delivery, the fact that sets it apart, proof |
| Retargeting or a returning visit | The product, and a doubt | The answer to the doubt, then the offer |

Rank the objections by how often they come up in tickets, reviews and return reasons. The page answers them in that order, and the first two sit near the buy button.

## Step 2: Write the units, top to bottom

| Unit | Job | Rules |
|---|---|---|
| Title | Say what it is, as buyers search it | Product name plus the key variant detail; consistent with the feed title |
| Promise line | What it does for whom, in one sentence | In the customer's words. Passes three questions: can they picture it, can it be shown true, could a competitor sign it unchanged? |
| Near the buy button | Remove the last doubts | Price and any real offer; rating and review count from the review app; delivery in days or dates per market; the returns line from the policy |
| Benefit bullets | Give the reasons to choose it | As many as there are facts. Each pairs what the buyer gets with the fact that makes it true. The first answers the top objection |
| Description | Explain and justify | Who it is for and who it is not for, how it works or what it is made of, what justifies the price, use and care. As long as the facts need |
| Specs, size and fit | Let them choose without asking | A table with exact numbers. Size advice from reviews only with a count ("most of the 212 reviews that mention size say it runs small") |
| FAQ | Answer what buyers really ask | Questions taken from tickets and reviews, answered with policy and spec facts. No filler questions |
| Reviews | Prove it at the point of doubt | Place them next to the objection they answer. Never edit them. Show every rating. Label reviews that came with an incentive |
| Image callouts | Tell the photographer what is missing | "Close-up of the heel seam. Overlay: Double-stitched heel" |
| Shipping and returns lines | State the terms | Exact days and costs from the policy; "free returns" only if returns are free |
| Pairs with | Suggest what it is used with | Only real pairings |

Bullet pattern, with a made-up fact: "Stays put on a long run: a silicone strip inside the waistband grips without pinching." The benefit comes first, in the buyer's words, then the fact.

More examples and the full layout: [references/page-template.md](references/page-template.md).

## Step 3: Message match

The promise in the ad, email or search that brought the visitor appears above the fold, in the same words. If the ad says "cooling sheets for hot sleepers", the page does not open with "premium linen bedding". If several ads with different promises point here, write one line that covers them truthfully, or suggest separate landing pages (`store-page-cro`).

## Step 4: When it costs more than the alternatives

Name what the money buys, in facts: materials, how it is made, how long it lasts (from a test), the guarantee. A cost-per-use line ("about €1 a wear over 100 wears") needs a stated basis and the word "about". Naming a competitor needs facts you can show and keep current; check the comparative advertising rules in your markets first.

## Step 5: Feed titles and descriptions (Google Merchant Center)

- **Title:** 1 to 150 characters. Google says shoppers usually notice only the first 70 or fewer, so the words buyers search for go first. Google's spec asks for the product name, the brand when it sets the product apart, and variant details such as colour or size. No promotional text, capitals for emphasis or symbols, and it must match the landing page.
- **Description:** 1 to 5,000 characters. No links, no promotional text (price, sale, shipping), no capitals for emphasis, no comparisons with other products.
- **Short title:** 5 to 65 characters recommended; Google suggests under 40 for best results.
- **Word tiers:** the main search words go in the title; secondary attributes and uses go in the description; benefits stay on the page. Take the words from the search terms report, Search Console queries and the quote bank, not from guesses.

Feed health, diagnostics and Merchant Center settings belong to `google-ads` in the ads set. Patterns per category: [references/page-template.md](references/page-template.md).

## Step 6: SEO title and meta description

- **Shopify:** the page title field takes up to 70 characters and Shopify suggests keeping it to 60. For the meta description, Shopify's SEO page recommends 160 characters and its product page says text over 320 may be cut off. Write about 150 to 160 so it shows in full.
- **WooCommerce:** these fields usually come from an SEO plugin. Follow its length guide.
- **Title:** product name, the key attribute, the brand. **Meta description:** the promise, one proof point, one delivery or returns fact.

## Step 7: Bulk mode

1. Agree the pattern on one simple and one complex product first, and get approval.
2. Write the rest in batches of 10 to 20, each from its own fact sheet. Flag every product with missing facts instead of filling the gap.
3. For variants that differ only in colour or size, write one description and change only the facts that differ.
4. Output a table, or a CSV that matches the platform's import file: export one product first and copy its header row. Never guess column names.
5. Run `copy-check` on the whole batch. Bulk copy is where one opening line ends up on 40 products: scan for repeated openings and phrases.

## Step 8: Regulated categories

Supplements, food, cosmetics, kids' products and environmental claims carry extra rules. Write each claim at the strength the evidence supports, and list it with that evidence for review by someone who knows the category. Two dated examples: in the EU, food health claims must use authorised wording, and from 27 Sep 2026 generic environmental claims such as "eco-friendly" are banned without recognised excellent environmental performance; in the US, health claims need competent and reliable scientific evidence. More rows in `copy-check`.

## Step 9: Answer

Give the copy in page order, in blockquotes, with character counts for fields that have limits. Then the fact sheet with sources, the `[NEED: ...]` list, the image callouts, and one line on anything left out and why.

```
> Title: Linen Sheet Set, Stonewashed, King (34)
> Promise: Cool, soft linen for people who wake up hot. (44)
> - Sleeps cooler than cotton: [NEED: test or source for the comparison]
> - Soft from the first night: stonewashed before it ships (supplier spec)
> Shipping: Ships in 1 to 2 business days from our Lyon warehouse (policy page)

Feed title (66): Brand Linen Sheet Set King Stonewashed Natural 100% Linen 4 Pieces

Needs from you: [NEED: shrinkage after washing at 40 degrees, from a wash test]
Image callouts: close-up of the stonewashed texture in daylight
```

Every fact in that block is invented to show the format. Then run `copy-check` before it goes live.

## References

- [references/page-template.md](references/page-template.md): the full page layout, bullet and FAQ patterns, image callout format, feed title patterns by category, and a filled example with a made-up product.
- [references/sources.md](references/sources.md): every limit and rule with its page and date read, and the skills this one borrows ideas from.
