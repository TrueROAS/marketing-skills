# Headline jobs, patterns and layouts

All examples are made-up, for a made-up store selling cast iron cookware and a made-up store selling linen bedding. Character counts in brackets.

## Example headlines per job

| Job | Made-up examples | Notes |
|---|---|---|
| Query echo | 12-Inch Cast Iron Skillet (25), Linen Duvet Cover Queen (23) | Use the search term as typed, including size words. One line can echo a close variant |
| Product specifics | Pre-Seasoned, Ready to Cook (27), Stonewashed French Flax (23) | Facts from the product page only |
| Difference | Smooth Milled Cooking Surface (29), Sewn With Corner Ties (21) | What the store does that the top 3 competitor ads do not say |
| Proof | Rated 4.8 by 1,240 Cooks (24) | Only the rating and count the site shows today. Update when they change |
| Offer and price | $89, Free US Shipping (21), 15% Off Bedding Until Sunday (28) | Only when the landing page shows it. Remove when the promo ends |
| Risk and delivery | 30-Day Free Returns (19), Ships in 1 Business Day (23) | Exactly as the policy says |
| Call to action | Shop the 12-Inch Skillet (24), Find Your Size (14) | Say what they get, not only "Buy now" |
| Brand | Acme Iron Co. (13) | Brand ad groups need it; non-brand groups need one at most |

## Patterns by ad group type

**Non-brand product search** (someone typed the product):
- 3 query echoes, 3 specifics, 3 differences, 1 to 2 proof, 1 to 2 risk and delivery, 1 offer if real, 1 to 2 calls to action.
- Descriptions: specifics plus difference; delivery plus returns; proof plus call to action; a fourth that answers the most common doubt from reviews or tickets.

**Problem or research search** (someone typed a problem, "best", "vs", or "how to"):
- Echo the problem in the searcher's words, then explain why this product fits it. Proof matters more than offer here.
- A softer call to action: "Compare Sizes", "See How It's Made".
- If the landing page is a product page, check it answers the research question. If not, flag a landing page gap to the `store-page-cro` skill.

**Brand search** (someone typed the store's name):
- The name in several headlines, "Official Store" if true, reasons to buy direct (returns, full range, warranty, delivery), the current promo if real.
- Brand searchers already know the store, so the copy's job is to look like the store and answer "is this the real shop", not to persuade from zero.

**Category search** ("cast iron cookware", "linen bedding"):
- Range and choice: sizes, sets, colours. Sitelinks to sub-categories matter more than headline cleverness here.

## Writing for any order

Test each headline set before handing it over:
1. Read headlines 1, 2 and 3 together. They should form a sensible ad.
2. Read 5 random pairs. No pair should repeat a word pattern ("Free Shipping" next to "Ships Free").
3. Read each headline alone. It should make sense with no other line next to it.
4. Read each description alone. It should not start with "It" or "They" that refers to a headline.

## Performance Max notes

- Write one set per asset group, and keep each asset group to one product theme so text, images and products agree.
- Headlines must make sense on YouTube, Discover and Gmail with no search behind them: name the product.
- Long headlines (up to 90) carry the difference and the proof in one sentence.
- The 15-character headline is required; make it the product or category name, which reads well anywhere.
- Business name: the domain or the verified legal name, no promo.

## CSV for bulk upload

Google Ads Editor imports CSV files with columns named after the fields. Take the exact column names from an export of the person's own account, since Editor versions differ. A common layout: Campaign, Ad group, Headline 1 to Headline 15, Description 1 to Description 4, Path 1, Path 2, Final URL. Leave pin columns empty unless a pin has a reason.
