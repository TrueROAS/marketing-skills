# Platform limits and editorial rules

Every number below was read on the platform's own page on 5 Nov 2026 (URLs in [sources.md](sources.md)). Platforms change formats without notice and their pages carry no visible date. When a launch depends on an exact number, open the page and check.

"Recommended" means the platform's advice for how much shows well; longer text may be accepted but cut off. "Hard" means the field will not take more.

## Meta

| Placement | Field | Limit | Kind |
|---|---|---|---|
| Facebook Feed, image | Primary text | 50 to 150 characters | Recommended |
| Facebook Feed, image | Headline | 27 characters | Recommended |
| Facebook Feed, video | Primary text, headline | 50 to 150, 27 | Recommended |
| Instagram Feed, image | Primary text | 125 characters | Recommended |
| Instagram Feed, image | Headline | 40 characters | Recommended |
| Instagram Feed, image | Hashtags | 30 at most | Hard |
| Instagram Reels, video | Primary text | 44 characters; no headline length listed | Recommended |
| Instagram Stories, video | Primary text | 125 characters; no headline length listed | Recommended |
| Dynamic creative | Headline options | Up to 5 text options. Meta's same page says that since June 2024 dynamic creative may not be available for Sales ad sets, so this rarely applies to store campaigns | Hard |
| Meta text generation | Variations | Up to 5 of primary text and headline | Platform behaviour |

Meta gives these lengths as text recommendations: what displays well, not the most the field accepts. Many public guides quote one primary text and headline length for every placement. Use the row for the placement the ad will run in. Facebook Reels had no ads guide page on 5 Nov 2026; check the ad preview.

Meta Advertising Standards that copy breaks most:

- Ads must not assert or imply personal attributes. Meta's own example of a breach is a line asking whether the viewer wants younger-looking skin; talking about what the cream does is allowed.
- Weight loss, supplement and cosmetic ads must be targeted to people 18 or older.
- Not allowed: statements of inferiority about physical appearance; close-ups pinching fat; promises of a specific outcome within a set time frame without disclaimers or qualifiers.
- Before-and-after: the Health and Wellness page (read 5 Nov 2026, latest change log entry 22 Jul 2026) lists cosmetic products, procedures and surgeries "depicting before and after transformation" among ads allowed when targeted to people 18 or older. For dietary weight loss products in 18+ ads it allows showing people using the product, its impact and the time taken to see results, and it bars close-ups pinching fat. Older guides say before-and-after is banned; the current page says otherwise for these cases. Check the page before running one.

Meta's AI features can rewrite ad text. Check the creative enhancement settings before launch if the exact wording matters (the `meta-ads` skill in the ads set covers the settings).

## Google Ads

| Asset | Field | Limit | Kind |
|---|---|---|---|
| Responsive search ad | Headline | 30 characters, up to 15 headlines | Hard |
| Responsive search ad | Description | 90 characters, up to 4 | Hard |
| Responsive search ad | Display path | 15 characters each | Hard |
| Responsive search ad | Pins | Pinned text must sit in headline 1, headline 2 or description 1 to always show | Rule |
| Sitelink | Link text | 25 characters (12 in double-width languages) | Hard |
| Sitelink | Description lines | 1 to 35 characters each; optional, but if one line is set the other must be too (Google Ads API reference) | Hard |
| Callout | Text | 25 characters (12 double-width); up to 10 can show | Hard |
| Structured snippet | Values | At least 3 values (Google suggests 4 or more); 3 to 10 values of 1 to 25 characters each (API reference) | Hard |
| Performance Max | Headlines | 30 characters, 3 to 15, at least one of 15 characters or fewer | Hard |
| Performance Max | Long headlines | 90 characters, 1 to 5 | Hard |
| Performance Max | Descriptions | 90 characters, 2 to 5 (Google's PMax best-practices page says at least 3) | Hard |
| Performance Max | Business name | 25 characters | Hard |

Double-width characters (Chinese, Japanese, Korean) count as 2.

Google editorial rules: no capitals used gimmickily (words in all capitals for emphasis; brand names, codes and common abbreviations may be allowed), no punctuation or symbols repeated in a row ("!!"), no gimmicky use of numbers, symbols or punctuation; emoji are listed as unsupported characters. Structured snippets must not use exclamation marks.

## Google Merchant Center (product feed)

| Attribute | Limit | Notes |
|---|---|---|
| Title | 1 to 150 characters | Shoppers usually notice only the first 70 or fewer. No all caps, symbols, HTML or promotional text |
| Description | 1 to 5,000 characters | No links to your store or other sites, no capitals for emphasis, no promotional text (price, sale, shipping), no comparisons with other products |
| Short title | 1 to 150 characters, 5 to 65 recommended | Google suggests under 40 for best results; used in some visual formats |
| Promotion title | 1 to 60 characters | Must state the specific promotion value; redemption codes do not go in the title |

## Shopify

| Field | Guidance |
|---|---|
| SEO page title | The field takes up to 70 characters; Shopify suggests keeping it to 60 |
| Meta description | Shopify's SEO page recommends 160 characters; its product page says text over 320 may be cut off. The pages disagree: write about 150 to 160 so it shows in full |
| Compare-at price | Shopify defines it as the original price and expects it to be higher than the price. For EU stores, Shopify says to enter the lowest price of the last 30 days or more |
| Discount codes | Shopify allows at most 5 product or order discount codes and 1 shipping discount code on an order; which discounts combine depends on their class and settings |

## WooCommerce

The short description has its own editor and, per WooCommerce's documentation, typically appears next to product imagery. The main description holds the detail.

## TikTok

- TopView ad text: up to 100 characters; an emoji counts as 2.
- Reservation in-feed: captions on Spark Ads posts allow up to 150 characters; TikTok suggests staying within 100 (50 for Chinese, Japanese and Korean).
- Auction in-feed: at most 4 lines show, emoji included.

## SMS (any provider)

| Encoding | Single message | Per part when split |
|---|---|---|
| GSM-7 (plain Latin text) | 160 characters | 153 |
| UCS-2 (any emoji or character outside GSM-7) | 70 characters | 67 |

One emoji, curly quote or other character outside GSM-7 switches the whole message to UCS-2. Check your SMS provider's pricing for how split messages are billed.

## Not verified (check the live page before quoting)

- Shopify's maximum product title length: not found on a Shopify help page.
- TikTok auction in-feed ad text character limit: the help page gives only the 4-line display rule.
- How many primary texts and headlines one ad in a Sales campaign accepts: no current Meta page states it (third-party guides say 5 each). Check in Ads Manager.
- Performance Max short description length: not on Google's asset pages read.
- A rule against a single exclamation mark in a Google RSA headline: not on a current policy page.
- Meta description field lengths: none of the ads guide pages read lists one.
