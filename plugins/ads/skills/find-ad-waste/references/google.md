# Google: where waste hides

As of 5 Nov 2026. URLs in `sources.md`. Google's help pages carry no date; "Google says" means the wording read on 5 Nov 2026. Check the live page before a change that depends on a detail.

## 1. Search terms (Search, Shopping and PMax)

**Inputs.** Search terms report for the window, with clicks, cost, conversions and value; the campaign's total clicks; CPC; break-even CPA (SKILL.md Step 1). Google says search terms reporting is available for all PMax campaigns and in the API. A practitioner found in Jul 2025 that Google did not show cost per PMax search term; check whether it does now.

**Coverage first.** Add the clicks listed in the report and compare them with the campaign's total clicks. If the listed share is low, size waste only on what is listed, and say the rest is unseen. Never call a whole campaign's traffic junk from the listed part.

**Sort every term into one of four groups:**

| Group | Examples | Judge on |
|---|---|---|
| Brand | Your store or product brand names, misspellings | A test (section 3), never ROAS |
| Non-brand, buying intent | Category, product type, problem terms | Break-even conversion rate (below) |
| Wrong intent | Products you don't sell, jobs, "free", how-to and repair, wholesale when you only sell retail | No data needed: the spend is waste once it is clearly unrelated. Confidence High when the term can't lead to a sale; Medium when it might (for example a broad how-to term) |
| Competitor names | Other brands | A business choice; judge like non-brand, and say so |

**Zero conversions: when is it waste?** If a term's true conversion rate were at the break-even rate, zero conversions in N clicks would happen with probability (1 - rate)^N. At 95% that rules out rates above about 3 / N (math):

| Clicks with zero conversions | Conversion rate ruled out (95%) |
|---|---|
| 30 | about 10% |
| 50 | about 6% |
| 100 | about 3% |
| 200 | about 1.5% |
| 300 | about 1% |

So a zero-conversion term is waste once clicks x break-even conversion rate reaches 3, which is the same as spend of 3x break-even CPA. Below that it is **Too early**, however bad it looks.

**Terms with some conversions:** term ROAS against break-even, with the noise factor for its conversion count (SKILL.md Step 3). Google's data-driven attribution can give fractional conversions; round down for the factor.

**Example (made-up):** CPC $1.20, break-even CPA $40, so break-even conversion rate is 3%. A term with 80 clicks ($96) and no conversion: 80 x 3% = 2.4, under 3. Too early. At 100 clicks ($120) it becomes waste: point $120 per window, floor $120 - 3 x $40 = $0, so it only enters the confirmed floor once it passes $120.

## 2. Negatives: where to add them and what to check first

- **Levels (Google says).** Account-level negatives also apply to PMax. PMax campaign-level negatives work for all PMax campaigns and apply to Search and Shopping inventory only. Campaign-level negative keyword lists can be applied across PMax campaigns. The per-campaign limit is not on Google's page; secondary sources range from 100 to 10,000 (unverified).
- **Match type.** How a negative matches (exact, phrase, broad) decides how much it blocks. Check Google's current help page on negative keyword matching before adding broad or phrase negatives.
- **Overblocking check.** Before adding a negative, search the last 90 days of terms for any that converted and that the negative would block. If one does, use a narrower negative.
- **Plan line.** Expected result: spend down by the term's spend, orders unchanged (zero-conversion terms had none). Rollback: if orders from that campaign fall by more than counting noise in the 2 weeks after, look for an overblocked term.
- **Search and PMax overlap.** Google says a Search campaign with an exact-match keyword identical to the query is "prioritized to serve over Performance Max"; search themes rank like phrase and broad keywords. After a campaign moves to AI Max, its broad keywords lose that priority and Google suggests adding exact copies. Optmyzr (2025) found search-term overlap between Search and PMax in 97% of accounts studied; Adalysis (non-retail campaigns) found Search had the higher conversion rate on shared terms 84% of the time.

## 3. Brand: test, don't assume

| Fact | Label |
|---|---|
| PMax and Shopping serve on brand queries unless a brand exact-match Search campaign wins or brand exclusions are on | Google says |
| PMax brand exclusions apply to Search, Shopping and YouTube search inventory; a checkbox lets Shopping ads keep showing on excluded brands. On Search campaigns, new brand exclusions need AI Max (since 27 May 2025) | Google says |
| 97% of advertisers didn't use brand exclusions, and results were "roughly flat" either way | Optmyzr 2024, practitioner |
| eBay's brand keyword ads had no measurable short-term benefit; paused traffic moved to the organic result | Econometrica 2015 |
| A smaller company lost about 72% of branded-search traffic when paid ads were off | VoxEU, unverified |

**When brand is a test candidate.** For example: ads take over half the clicks on the brand name while the site ranks top 3 organically (Search Console clicks and average position, Google Ads search terms on the brand). Competitor bidding on your name makes paid brand more likely to matter.

**Tests.** Pause brand or cap its CPC for 2 to 4 weeks, or split by region. Read on total store sales and new-customer sales, not on Google's conversions. Google Conversion Lift based on users needs at least 1,000 observed conversions and USD 5,000 campaign budget, runs at least 7 days (14+ recommended), and is not available to every account; geography-based lift goes through a Google rep.

**Money.** Up to the brand spend, Low, until the test reads.

**Brand inside PMax.** Brand searchers buy at high rates, so blended PMax ROAS rises with the brand share. Non-brand ROAS lower bound = (total value - brand-term value) / total spend, when cost per term isn't shown. If the lower bound is above break-even, PMax is fine on non-brand. If it is below, run the test before calling waste: the upper bound needs brand cost.

## 4. Performance Max channels and URLs

- **Channel performance report (Google says):** Search, Display, YouTube, Discover, Maps, Gmail and search partners, with cost, conversions and value; a format filter ("Ads using product data", "Ads using video"); a status column for feed, policy and budget issues; data after 6 Jun 2025 only; store conversions not split by channel; "You can't directly control budget allocation per channel"; allow "a 1-2 week learning period after major changes".
- **Reading it.** YouTube engaged-view conversions count in Conversions (Google; split with Segment, Conversions, Ad event type). A channel with spend and few click conversions is a test question. Google itself says to test PMax against Standard Shopping with an experiment; Optmyzr's 2024 study found Standard Shopping often won. Money: "up to" that channel's spend, Low.
- **Final URL expansion** sends traffic to pages Google picks. Google says you can exclude URLs. Check landing pages that took clicks for blog, policy, sold-out or ended-sale pages. Money: the spend on them, High.
- **Customer lists.** A trade report (Mar 2026) says PMax can now exclude first-party customer lists; check the live setting before using it to cut existing-customer spend.

## 5. Products and feed

- **Product-level waste.** From the product report by item ID: products with spend that fail the evidence gate against their own margin tier's break-even. Example (made-up): one 2.0x target over a 50% margin tier (break-even 2.0x) and a 20% tier (break-even 5.0x). If the 20% tier runs at 3.0x on 60 orders and $6,000, high end 3.0 x 1.29 = 3.9x (factor for 60 orders, between 50 and 75), below 5.0x: point $6,000 x (1 - 3.0/5.0) = $2,400.
- **Fixes (Google says):** custom labels (5 per product, values like margin, best seller, seasonal, clearance) usable in PMax, Shopping and Demand Gen; split campaigns or asset groups for "different budgets or ROAS targets, or product groups such as ... high margin"; up to 1,000 listing groups per asset group, more "is not a best practice".
- **Out of stock.** Spend on an item while it could not be bought is waste, High. Get the stock history from the store; if only today's list exists, size the last 7 days and label it partial. How a platform treats an item marked out of stock depends on the availability value in the feed: check Merchant Center's current help page.
- **Feed problems that waste or lose reach:** missing or wrong GTINs (Google: "may have limited visibility", a product with a GTIN that doesn't submit it "could be disapproved"); key words after the first 70 characters of the title; price well above the benchmark on bestsellers (a pricing decision, not an ads one). Disapprovals spend nothing: they are lost reach, not waste.

## 6. Settings that buy waste

| Setting | Why it wastes | Google says |
|---|---|---|
| Target ROAS below platform-basis break-even | The campaign is told to buy sales below break-even | Budget-limited Target CPA and Target ROAS campaigns now "optimize more consistently toward their set target" (17 to 27 Aug 2026), so the target is roughly what you get. Smarter Ecommerce found that before the change about 55% of budget-limited campaigns beat their target, by a median of about 20%, and by 31 Aug the median surplus was about zero (practitioner) |
| Non-purchase actions Primary | Bidding chases browsing | "can inflate conversion values" |
| Data exclusions for a promotion or a bad week | Bidding loses real data | Only for conversion data outages |
| Seasonality adjustment on a 3-week sale | Built for short events | For "short events of 1-7 days"; "may not work as well" past 14 days |
| Demand Gen far below the budget floor, judged on conversions | Cold start | "at least $100 USD per day, per ad group will help avoid a cold start" |
| AI Max or Smart Bidding Exploration on a budget-limited campaign | Not effective | "won't be effective" |
| AI Max match type in retail | Possibly lower ROAS | Google's 7% claim is for non-retail. Smarter Ecommerce (250+ retail campaigns): AI Max conversions at roughly 35% lower ROAS (practitioner) |
| Auto-applied recommendations | Can widen matching, change targets or networks (practitioner audits) | Open the Recommendations auto-apply page and list what is on |
| Several target changes in one conversion cycle | Unreadable results | Avoid "multiple target changes within a single conversion cycle" |
