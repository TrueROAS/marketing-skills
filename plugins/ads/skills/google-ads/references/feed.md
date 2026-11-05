# Merchant Center feed

As of 5 Nov 2026. URLs in `sources.md`. "Unverified" means seen only in a search summary.

The feed is the targeting and the ad copy for Shopping, PMax and Demand Gen product ads. Fix it before touching bids.

| Item | What Google says | What to check |
|---|---|---|
| Titles | 1 to 150 characters. "Users will usually notice only the first 70 or fewer characters." Key details first: product name, brand when it differentiates, variant details. No price, sale or shipping text, no all caps or symbols. Match the landing page | Key words inside the first 70 characters; no promo text |
| GTIN | Recommended for every product that has a manufacturer GTIN. Missing or wrong GTINs "may have limited visibility". A product that has a GTIN but doesn't submit it "could be disapproved". Never guess one | GTIN coverage; disapprovals |
| Price competitiveness | Benchmark = "the average price that typically leads to more successful ad auctions", from all retailers selling the same GTIN. "Price plays an important role in optimizing product performance." The benchmark links through GTIN | Bestsellers priced well above benchmark |
| Promotions | Discounts, gifts or free shipping attached to products. Show on Shopping ads and free listings by default. Titles 60 characters, at most 183 days, each reviewed by Google, shipping promotions need a code. Listed for AU, BR, CA, FR, DE, IN, IT, JP, KR, ES, NL, UK, US | Running sales without a promotion attached |
| Annotations | The retail PMax guide recommends price-drop, shipping and return annotations | Shipping and returns set in Merchant Center |
| Custom labels | 5 per product (`custom_label_0` to `_4`), 1 value each, up to 1,000 unique values per label, not shown to shoppers. Examples: margin, best seller, seasonal, clearance, price band. Usable in PMax, Shopping and Demand Gen | A margin label so high- and low-margin products can get different targets |
| Supplemental feeds | Add or override attributes, matched on `id`. Only the primary feed adds or removes products. "Feed rules" are now "attribute rules" (unverified) | Better titles, GTINs or margin labels the store export lacks |
| Images | Minimum 500x500 px enforced from 31 Jan 2027, warnings since 14 Apr 2026 (unverified). 500x500 is also needed for CTV and YouTube Shopping (Google) | Small images on top products |
| Programmatic feeds | Content API for Shopping sunset 18 Aug 2026; use the Merchant API. Feed files, scheduled fetches and Sheets are not affected (unverified) | Old apps or scripts still on the Content API |
| Price benchmark report | The old benchmark report was deprecated 1 Sep 2025 (unverified) | Use the current price competitiveness report |

**Order of fixes.** Disapprovals on bestsellers, then missing GTINs, then titles on the top 20% of products by revenue, then margin labels, then price against benchmark (a pricing decision, not an ads one).

**Also seen as unverified:** local inventory ads switched on by default for all Shopping campaigns from 31 Aug 2026 (secondary source only). Check in the account before acting on it.
