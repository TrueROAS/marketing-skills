---
name: google-ads-copy
description: Write Google Ads text for an e-commerce store from the search terms people actually use and the facts on the landing page. Covers responsive search ad headlines, descriptions and display paths, sitelinks, callouts and structured snippets, Performance Max asset group text, Merchant Center promotion titles, character limits from Google's own help pages, pinning, Ad Strength, brand vs non-brand ad groups, and AI Max text customization that can rewrite the copy. Use when someone says "write RSA headlines", "Google ad copy", "write my search ads", "PMax headlines", "asset group text", "sitelinks", "callouts", "ad strength is poor", "my Google ads all say the same thing", or pastes a search terms report and asks for ads. For bidding, campaign structure, brand exclusions and the feed use google-ads. For product feed titles use product-page-copy. For Meta ads use meta-ad-copy.
---

# Google Ads copy for e-commerce

A procedure for writing search and Performance Max text that matches what people type, says something a competitor cannot, and only promises what the landing page delivers. Limits are from Google's help pages, read 5 Nov 2026 (see `references/sources.md`). Google changes formats and limits: when a number decides something, tell the person to check the page listed there.

Labels, keep them in your answers: **Google says** = Google's help pages or API reference. **Practitioners** = buyers, agencies or tool vendors; their rules are habits. **Made-up** = example numbers and lines written for this skill.

## 1. Start from facts

| Input | What you need |
|---|---|
| Search terms | The search terms report for the ad group or campaign, last 30 to 90 days, with clicks, conversions and value. The words people type are the raw material |
| Ad group map | Ad groups, their keywords and the landing page each one sends to |
| The landing page | What it shows: product, price, shipping cost and threshold, delivery time, returns terms, any promo and its end date |
| Product facts | Material, sizes, what makes it different, from the product page or the merchant |
| Proof you can show | Review rating and count as displayed on the site, awards, press, with where each lives |
| Current ads | The running RSAs and asset report if any, so you replace weak lines instead of duplicating strong ones |
| Brand or not | Whether the ad group serves searches for the store's own name |
| Competitors | Their current ads, from the Google Ads Transparency Center |

If the `customer-language-research` skill has been run, use its words for the problem and the product. If `store-voice` has a claims ledger, only make claims it allows.

Rules:
- Never invent a rating, review count, "number 1", award, delivery promise or price. Write `[NEED: source]` and name what would allow the claim.
- State a price, discount, free shipping or a promo only when the landing page shows it, so the ad never promises what the page does not deliver.
- Ask for the search terms report before writing non-brand copy. Without it, the copy guesses at the words people use.

## 2. The limits

Google says (read 5 Nov 2026):

| Asset | Limit | Count |
|---|---|---|
| RSA headline | 30 characters | 3 required, up to 15 |
| RSA description | 90 characters | 2 required, up to 4 |
| RSA display path | 15 characters each | 2 fields |
| Sitelink text | 25 characters (12 in double-width languages) | At least 2 to show; up to 6 on desktop, 8 on mobile; Google recommends at least 6 with descriptions for high-volume ad groups |
| Sitelink description lines | 35 characters each; set both or neither (API reference) | 2 lines |
| Callout | 25 characters (12 double-width) | Up to 10 can show |
| Structured snippet values | 25 characters each (Google Ads API reference) | 3 to 10 values per header, Google suggests 4+ |
| PMax headline | 30 characters, at least one of 15 or fewer | 3 to 15, Google recommends 11+ |
| PMax long headline | 90 characters | 1 to 5, Google recommends 2+ |
| PMax description | 90 characters | 2 to 5, Google recommends 4+ (its PMax best-practices page says at least 3, so write 3+) |
| PMax business name | 25 characters, no extra symbols or promo text | 1 |
| Merchant Center promotion title | 60 characters | 1 per promotion |

Double-width characters (Chinese, Japanese, Korean) count as 2. Full table and notes in `references/limits.md`.

## 3. Map the ad group before writing

For each ad group, write down:
1. The theme in one line ("12-inch cast iron skillets").
2. The 5 to 10 search terms with the most conversions or clicks, word for word.
3. What the searcher is trying to do: buy a named product, compare options, solve a problem, or find the store.
4. What the landing page shows above the fold.

If the search terms in one ad group mean different things (a skillet buyer and a "how to clean cast iron" reader), the copy cannot serve both. Flag it and hand the structure question to the `google-ads` skill.

## 4. Headlines: an inventory with jobs

Write 12 to 15 headlines. Each has one job. Spread them so Google always has a choice for each job:

| Job | How many | What it says |
|---|---|---|
| Query echo | 2 to 4 | The search term, close to word for word |
| Product specifics | 2 to 3 | Size, material, model, what is in the box |
| Difference | 2 to 3 | What this product or store does that others do not |
| Proof | 1 to 2 | Rating, review count, award, only if real and on the site |
| Offer and price | 0 to 2 | Price, threshold, promo, only if the landing page shows it |
| Risk and delivery | 1 to 2 | Returns, delivery time, warranty, exactly as the policy says |
| Call to action | 1 to 2 | What to do and what they get |
| Brand | 1 | The store name, where it helps |

Rules, from Google's help pages and from practice:
- Google says "Assets can be shown in any order, so make sure they make sense individually or in combinations." Read every headline next to every other: no line may depend on another to make sense, and no two may repeat each other.
- Google says to "Try writing the first 3 headlines as if they'll appear together in your ad."
- Google says a keyword must sit entirely within a single headline to count towards Ad Strength. Put the main search term, whole, in at least two headlines.
- Google says to avoid repeating the same content across assets; near-duplicates waste slots and Google avoids showing redundant text together.
- Mix lengths. Short headlines leave room for others to show, and PMax requires one of 15 characters or fewer.
- Google's editorial policy rejects capitalisation, punctuation or symbols not used for their intended purpose, gimmicky repetition and spacing, and ads that do not name what they promote. No "FREE!!!", no "S-A-L-E", no emoji (Google's punctuation page lists emoji as unsupported characters).

More examples per job, and brand vs non-brand patterns, in `references/headline-jobs.md`.

## 5. Descriptions and paths

- Write 4 descriptions. Each is complete on its own: what it is, why this one, and what to do. One can carry shipping and returns, one the proof.
- Display paths: two short category words that match the search ("cast-iron", "12-inch"). They do not need to be real URL folders.

## 6. Pinning

Pin only with a reason, and say the reason. Google says pinning "isn't recommended for most advertisers", limits the combinations it can test and can lower Ad Strength. Text pinned to headline 1 or 2 or description 1 always shows; headline 3 and description 2 are not guaranteed. Good reasons: a legal disclaimer, a trademark rule, a brand guideline that the name always shows. If you must pin, pin two or three different headlines to the same position, not one.

## 7. Sitelinks, callouts, snippets and promotions

- **Sitelinks**: real pages a searcher wants next: a category, sizes, the care guide, shipping and returns, a bestseller set. Text says where the link goes; the two description lines say what is there.
- **Callouts**: short, specific facts. Google contrasts "34 MPG max mileage" with "Great fuel economy" and "Free shipping" with "We have free shipping". Store-wide facts go at account or campaign level; product facts at ad group level.
- **Structured snippets**: pick the header from Google's fixed list (for stores, usually Brands, Models, Styles or Types). Values must be examples of the header, or the asset gets disapproved.
- **Promotions** (Merchant Center): title up to 60 characters; Google reviews each one. Use only for a real promo with real dates.

## 8. Brand and non-brand

| Ad group | Lead with | Avoid |
|---|---|---|
| Brand (searches for the store's name) | Official store, what buying direct gets them (returns, warranty, full range, delivery), current offer if real | Copy that only repeats the name; generic category lines |
| Non-brand product | The search term, the product specifics, the difference, proof | Store-wide slogans that could fit any shop |
| Problem or comparison searches | The problem in the searcher's words, then why this product fits | A hard "buy now" on a research search |
| Competitor names | Check Google's trademark policy and the merchant's appetite first | Using a competitor's trademark in ad text without checking |

## 9. Performance Max asset group text

PMax text can show on Search, YouTube, Discover, Gmail and Display next to images and video, often with no search query behind it. So:
- One asset group per product theme, with text written for those products and those images.
- Headlines must make sense to someone who did not search: name the product and the reason, not only the query.
- Long headlines and descriptions get room to explain; use them for the difference and the proof.
- Business name: the domain name or verified business name, no promo text (Google).
- Search themes are signals to Google, not copy. Structure, signals and the feed belong to the `google-ads` skill.

## 10. Text Google may write for you

Google says AI Max text customization (formerly automatically created assets) "Uses text from your existing ads, landing page copy, and assets along with generative AI" to tailor ads to searches. Turning on AI Max turns it on by default; each feature can be switched off in campaign settings, and generated assets can be removed. Google moved automatically created assets into AI Max from Sep 2026. If exact wording matters (regulated claims, prices, legal lines), tell the person to check these settings with the `google-ads` skill. Your landing page copy becomes ad copy when this is on, so loose claims on the page can reach the ad.

## 11. Ad Strength

Google says Ad Strength "doesn't determine whether your ad is eligible to serve". It is feedback on variety and keyword use. Google reports that advertisers who moved RSAs from "Poor" to "Excellent" found 15% more clicks and conversions on average (Google's internal data, 15 to 20 Aug 2025). Fix Poor ratings by adding distinct, useful headlines, never by padding with near-duplicates or keywords that do not fit.

## 12. Final pass

Load and run the `copy-check` skill (not optional) on every line. One customer's experience never becomes a claim about customers in general ("most people...", "customers love...") without data behind it. If it is not installed, at least check: each line can be pictured, proven and could not be signed unchanged by a competitor; no sentence shapes that read as AI; every claim traces to the landing page or the proof inventory; every count is within its limit. Count characters with a tool (`=LEN(A2)` in a sheet), never by eye.

## 13. How to answer

Output in this order, so the short assets survive if a long answer gets cut:
1. One line on the ad group: theme, top search terms, landing page.
2. Display paths, sitelinks (text plus both description lines), callouts, structured snippets, each with its character count.
3. Headlines in a table: headline, job, character count. Then descriptions with counts.
4. Pins: "none" by default, or the pin with its reason.
5. Open items: every `[NEED: ...]` and what would resolve it.
6. Offer a CSV in Google Ads Editor's column layout for bulk upload when there are several ad groups.

Next step: Google recommends at least 2 RSAs with Good or Excellent Ad Strength per ad group. To compare two versions fairly, run them as a Google Ads experiment and judge on conversions and conversion value (ideally on store orders), not on CTR alone. Test design and reading belong to the `google-ads` skill.

## 14. Worked example (made-up store and numbers)

> Non-brand ad group "12-inch cast iron skillet". Landing page shows \$89, free US shipping over \$75, 30-day free returns, ships in 1 business day, 4.8 stars from 1,240 reviews. Made in Ohio, pre-seasoned, milled cooking surface.
>
> Paths: cast-iron (9) / 12-inch (7). Callouts: "Free Shipping Over \$75" (22), "Pre-Seasoned" (12), "30-Day Free Returns" (19), "Made in Ohio" (12).
> Sitelink: "Shipping and Returns" (20), lines "Free over \$75, 30-day returns" (29) and "Ships in 1 business day" (23).
>
> | Headline | Job | Characters |
> |---|---|---|
> | 12-Inch Cast Iron Skillet | Query echo | 25 |
> | Cast Iron Skillet, 12 Inch | Query echo | 26 |
> | Pre-Seasoned, Ready to Cook | Specifics | 27 |
> | Smooth Milled Cooking Surface | Difference | 29 |
> | Made in Ohio Cast Iron | Difference | 22 |
> | Rated 4.8 by 1,240 Cooks | Proof | 24 |
> | \$89, Free US Shipping | Offer | 21 |
> | 30-Day Free Returns | Risk | 19 |
> | Shop the 12-Inch Skillet | Call to action | 24 |
> | Cast Iron Pans | Short query echo | 14 |
>
> Description: "Pre-seasoned 12-inch skillet with a smooth milled surface. Eggs slide off from day one." (87)
> Description: "Free US shipping on orders over \$75 and free 30-day returns. Ships in 1 business day." (85)
> Pins: none. Open item: "Eggs slide off from day one" needs the merchant's sign-off as a product claim `[NEED: merchant confirms]`.

## References

- `references/limits.md`: every limit with its Google page, double-width rules, what is not verified.
- `references/headline-jobs.md`: example headlines per job, brand vs non-brand patterns, PMax notes, a CSV layout.
- `references/sources.md`: every fact with its URL and date read, and the skills this one borrows ideas from.
