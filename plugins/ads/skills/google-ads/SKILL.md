---
name: google-ads
description: Read, audit and fix Google Ads for an e-commerce store, covering Performance Max, Standard Shopping, Search with AI Max, Demand Gen and YouTube. Covers bidding (Target ROAS, Target CPA, Maximize conversion value), what does and does not restart learning, how often to change a target, conversion setup (Primary vs Secondary, double counting, enhanced conversions, offline uploads through the Data Manager API, consent mode), brand vs non-brand, the Merchant Center feed and scaling a budget-limited campaign. Use when someone says "is PMax eating my brand searches", "should I run Standard Shopping next to PMax", "my Google ROAS dropped", "should I raise or lower my target ROAS", "Google shows more sales than Shopify", "is AI Max worth it", "my campaign is limited by budget", "should I try Demand Gen or YouTube", "audit my Google Ads", or pastes a Google Ads export.
---

# Google Ads for e-commerce

Answer a Google Ads question for an online store with a verdict, the numbers behind it and one next step.

Facts are as of 5 Nov 2026. Google changes features, names and defaults often. When a decision depends on a detail, open the Google page listed in `references/sources.md` and tell the person the date you read it. Facts marked "unverified" were seen only in a search summary.

Label every claim: "Google says" means Google's help pages, blog or Ads Liaison. "Practitioners" means agencies, tool vendors and trade press. Never present a practitioner habit (for example "move budgets 20% at a time") as a Google rule.

Reference files, read only the one you need:

- `references/campaign-types.md`: PMax, Standard Shopping, Search and AI Max, Demand Gen, YouTube.
- `references/bidding.md`: strategies, learning, target changes, the Aug 2026 change, seasonality adjustments, data exclusions, scaling.
- `references/conversion-setup.md`: Primary vs Secondary, values, lifecycle goals, enhanced conversions, offline uploads, consent mode, windows, why Google differs from the store.
- `references/feed.md`: Merchant Center.
- `references/changes.md`: dated changes since Oct 2024.
- `references/sources.md`: every fact with its URL and read date.

## 1. Ask for these first

1. The decision behind the question ("scale PMax?", "cut Demand Gen?", "why did ROAS drop?").
2. A campaign table for the last 30 days and the 30 before: campaign type, bid strategy and target, daily budget, status (look for "Limited by budget"), Cost, Conversions, Conv. value, Conv. value / cost, All conv.
3. The conversion actions list: name, source (Google tag, GA4 import, upload or Data Manager, store app), Primary or Secondary, count setting, attribution model, click window.
4. Store net sales for the same days (excluding VAT, after discounts and refunds) and the store's break-even ROAS. If they don't know it, work it out with the break-even-roas skill first. Google itself says to set ROAS targets from profit, cost of goods and lifetime value.
5. Brand names, and whether competitors bid on them.

For specific questions also ask for: the PMax channel performance report, the search terms report (Search and PMax), Merchant Center diagnostics, change history, and the "Days to conversion" segment.

Works with pasted numbers or exports. With an ads MCP server or the API, pull the same columns. Never guess a missing number: say which number is missing and how it could change the verdict.

Google enters Target ROAS as a percentage: 400% means 4.0x.

## 2. Check in this order

Stop at the first step that fails. If counting is broken, every later number is wrong.

### Step 1. Is Google counting the right thing?

| Check | Red flag | Fix |
|---|---|---|
| Purchase actions in Primary | Two purchase actions Primary in the same goal: Google tag plus a GA4 import, or tag plus uploaded purchases | Keep one purchase source Primary, set the rest to Secondary |
| Non-purchase actions | Add to cart, page view or sign-up set to Primary with a value | Set to Secondary. Google says these "can inflate conversion values" |
| Values | No value or one fixed value on value bidding | Send the real order value. Maximize conversion value needs transaction-specific values |
| Lifecycle goal | "New customer value" mode on | Real revenue is the "Original conv. value" column. The added new-customer value sits inside Conv. value and inflates ROAS |
| Consent (EEA traffic) | No consent mode, or `ad_user_data` and `ad_personalization` not passed | Set up consent mode. Google requires both signals for EEA traffic |
| Uploads | New offline or click conversion uploads built on the Google Ads API | Since 15 Jun 2026 these go through Data Manager or the Data Manager API |

**Double counting.** Primary actions fill the Conversions column and drive bidding. Secondary actions only appear in "All conv." GA4 imports start as Secondary, so a double count usually means someone switched one to Primary. Google's help pages read for this skill describe no rule that merges a tag purchase and an uploaded purchase of the same order. If both are Primary, treat it as a double count. Quick test: segment Conversions by conversion action. If two purchase actions each show roughly the store's order count, Google is counting each order twice and the bidder is chasing value that doesn't exist.

Fixing Primary or Secondary changes which actions the goal bids on. Our reading of Google's page is that this counts as a goal change, which Google says triggers Learning. Do it once, then wait (Step 4).

### Step 2. Is the comparison with the store fair?

- The Conversions column dates a sale on the **click** date. The "(by conv. time)" columns date it on the day it happened, which is the fair match for store orders (Google's page, unverified).
- Recent days fill in later. Google says conversions can be reported up to 90 days after the click. Measure the real lag with the "Days to conversion" segment and don't judge the newest days inside that lag.
- The Conversions column also holds engaged-view conversions (YouTube views with no click), consent-mode modeled conversions and cross-device conversions. Data-driven attribution, the default, splits one order into fractions.
- Google's default click window is 30 days, Meta's 7 days. Each platform credits itself, so Google plus Meta can add up to more than the store sold. For the full reconciliation use the platform-vs-store-roas skill.

### Step 3. Does each campaign have one job?

| Campaign | Job | Judge it on |
|---|---|---|
| Brand Search, exact match | Catch searches for your own name | CPC, impression share, and whether total sales hold in a pause test. Never scale on its ROAS |
| Non-brand Search | Category and problem queries where you want query control | ROAS against break-even |
| Standard Shopping | Product-level control and a clean read of Shopping | ROAS by product group |
| Performance Max | Pooled reach: Search, Shopping, YouTube, Display, Discover, Gmail, Maps | ROAS with brand separated out; channel report |
| Demand Gen | Prospecting video and image on YouTube, Discover, Gmail, Display | New customers and reach; conversions only above Google's budget floor |

Routing facts Google states: a Search exact-match keyword identical to the query is prioritized over PMax; PMax search themes rank like phrase and broad keywords. Once a Search campaign uses AI Max, its broad keywords lose that priority, and Google suggests adding exact copies.

**PMax vs Standard Shopping.** Since Oct 2024 PMax has no automatic priority over Standard Shopping: the higher Ad Rank serves (Google's email, reported by Search Engine Roundtable). The evidence disagrees. Google says advertisers who moved from Standard Shopping to PMax saw 25% more conversion value on average at a similar ROAS. Optmyzr's study of 9,199 accounts (Oct 2024) found Standard Shopping often beat PMax, and most advertisers run both. Decide with a campaign experiment in this account.

### Step 4. Is there enough data, and is the bidder left alone long enough?

| Question | Google's minimum |
|---|---|
| Judge a Smart Bidding campaign | About 30 conversions (50 for Target ROAS) over a month or longer |
| Judge a budget or target change | 2 conversion cycles or 2 weeks, whichever is longer |
| Switch Search or Shopping to Target ROAS | 15 conversions in the last 30 days, and values reported for 4 weeks or 1 to 2 conversion cycles, whichever is longer |
| Judge a new PMax | At least 6 weeks |
| Judge Demand Gen | 50 conversions; after a change wait for 30 to 50 conversions, about a month |
| Read a one-click Target ROAS experiment (Shopping) | 30 days if conversion delay is under 7 days, 60 days if over 21 |

A conversion cycle is the usual time from click to purchase: read it from "Days to conversion". Below these numbers the verdict is "too early". For the noise in small numbers use the cut-keep-or-scale skill.

**Learning, as Google describes it.** Learning is triggered by a new bid strategy, a change in composition (campaigns added or removed) or a goal change. Budget, target, creative and targeting changes "never remove your historical data or trigger 'Learning' status". Learning never lasts more than 7 days, and performance usually settles within 1 to 2 conversion cycles.

**Target changes still move results.** Google says a major target change can have a similarly sized effect on spend or volume, and advises against more than one target change per conversion cycle unless there is a clear business need. Google gives no maximum step size. Practitioner habits (raise gradually and wait two weeks; split changes over 30%) are habits, not rules.

| Situation | Strategy |
|---|---|
| Real, varied order values and 15+ conversions in 30 days | Maximize conversion value with a Target ROAS |
| Real values, too few conversions for a target | Maximize conversion value without a target, budget capped. Google warns it tries to spend the full budget |
| Values flat or unknown | Target CPA (Maximize conversions): a practitioner habit (Optmyzr), not a Google rule |

Since Jun 2026 Google calls these simply "Target ROAS" and "Target CPA". The bidding behavior did not change. More in `references/bidding.md`.

### Step 5. Separate brand from non-brand

- PMax and Shopping serve on your brand queries unless a brand exact-match Search campaign wins the auction or brand exclusions are on. Brand searchers buy at high rates, so a large brand share makes PMax look better than its prospecting really is.
- PMax brand exclusions apply to Search, Shopping and YouTube search inventory. A checkbox lets Shopping ads keep showing on excluded brands; Google gives no advice either way, so tick it only if you want Shopping ads on your own brand searches. Optmyzr (2024) found results "roughly flat" with or without brand exclusions. On Search campaigns, new brand exclusions need AI Max on (since 27 May 2025).
- Overlap is the norm: Optmyzr found search-term overlap between Search and PMax in 97% of the roughly 500 accounts it studied (2025).
- Use the PMax search terms report to see how much conversion value came from brand terms. In Jul 2025 Google did not show cost per PMax search term; check whether it does now. No source gives a brand share that counts as "too high": judge PMax by its non-brand ROAS against break-even.
- Is brand search worth paying for? The eBay study (Econometrica 2015) found no measurable short-term benefit: paused brand traffic moved to the organic result. A weaker brand, or competitors bidding on your name, makes paid brand more likely to matter. Test it: Google Conversion Lift (user-based: at least 1,000 conversions and USD 5,000 campaign budget; geo-based through a Google rep), or a pause or region test read on total store sales and new customers, not on Google's conversions.
- Don't quote "38% of PMax conversions are branded": no traceable source exists.

### Step 6. Check the feed (Shopping and PMax)

GTINs present and correct, key words in the first 70 characters of the title, no promo text in titles, price against the benchmark, custom labels for margin or bestsellers, disapprovals. Details in `references/feed.md`.

### Step 7. Before scaling, find what limits the campaign

| Signal | Limited by | Lever |
|---|---|---|
| "Limited by budget", high Search lost IS (budget) | Budget | Raise the budget. Google says this does not trigger Learning |
| Spends well under budget on Target ROAS or CPA | Target | Lower the ROAS target (or raise the CPA target). Google: for more volume, lower the target |
| High Search lost IS (rank) | Rank | Bids, ad and landing page quality, feed and price |

**The Aug 2026 change.** From 17 to 27 Aug 2026, budget-limited Target CPA and Target ROAS campaigns (Search, Shopping, PMax, Demand Gen) "optimize more consistently toward their set target" instead of beating it. Campaigns not limited by budget behave as before. Google does not change your budget or target for you, and says not to add data exclusions or bid limits only because of this. Smarter Ecommerce found the median budget-limited campaign had beaten its ROAS target by about 20% before the change and by about zero by 31 Aug. So on a budget-limited campaign, the target is now roughly the ROAS you get. Set it to the lowest ROAS you accept (break-even plus your profit goal), or raise the budget until the campaign is no longer limited.

AI Max and Smart Bidding Exploration "won't be effective" on budget-limited campaigns (Google). After each budget step, check the marginal ROAS of the extra spend with the will-it-scale skill.

## 3. AI Max: test it, don't assume it

AI Max is a layer on Search, not a campaign type: broad and keywordless matching, text customization and Final URL expansion, with brand and URL controls. The search terms report shows an "AI Max" match type. Google moved the campaign-level broad match setting and auto-created assets to AI Max from Sep 2026, and moves Dynamic Search Ads in Feb 2027.

Results disagree. Google reports 7% more conversions or value at a similar CPA or ROAS, but its own footnote limits that to non-retail advertisers. Smarter Ecommerce looked at 250+ retail campaigns and found AI Max conversions came at roughly 35% lower ROAS than other match types in the same campaigns. Decide in the account: run it as an experiment, compare the "AI Max" rows with break-even, and add URL exclusions if it sends people to blog or policy pages. AI Max for Shopping was announced 30 Apr 2026; trade press calls it a beta and Google published no Shopping results. Treat it as an opt-in test.

## 4. Demand Gen and YouTube

Conversion-focused YouTube now runs in Demand Gen or PMax: video action campaigns were upgraded to Demand Gen, the last by Apr 2026 (Google's page, unverified). Trade press reports standalone Display is being folded into Demand Gen too (unverified; end dates differ). Google's budget advice: at least 10x target CPA (one page) or 20x (another), "at least \$100 USD per day, per ad group" to avoid a cold start and \$500 per ad group per day for "effective and efficient performance". Below that, read Demand Gen as reach, not as a conversion test. YouTube engaged views (10 seconds of a skippable ad, 5 for in-feed or Shorts) count as conversions; split them out with Segment, Conversions, Ad event type. Details in `references/campaign-types.md`.

## 5. How to answer

Use this shape, in plain words:

1. **Verdict** in one line: scale, hold, fix first, cut, or too early.
2. **Numbers** that prove it, 3 to 5 lines. Say whose number each is (Google's column or the store's), the date range, and whether the newest days are incomplete.
3. **Why**, in one or two lines.
4. **Next step**: one action, and the date to re-check (2 conversion cycles or 2 weeks later).
5. **What would change the verdict.**

Use the account currency. Don't recommend a second change inside the evaluation window of the first unless tracking broke.

## 6. Worked example (made-up numbers)

A store with break-even ROAS of 2.5x on net sales asks: "PMax shows 6.0x on Max conversion value with a 400% target. Should I raise the budget from \$300 to \$450 a day?"

- Last 30 complete days: PMax cost \$9,000, Conv. value \$54,000, so 6.0x.
- Step 1: segmenting by conversion action shows "Purchase (Google tag)" \$27,000 and "GA4 purchase" \$27,000, both Primary. Each order is counted twice. Real value is about \$27,000, so 3.0x.
- Step 5: brand exclusions are off. The PMax search terms report puts \$9,000 of the \$27,000 value on brand queries. Non-brand value is \$18,000 on less than \$9,000 of spend: about 2.0x to 2.2x, below the 2.5x break-even.
- The bidder has been aiming at 400% on doubled values, which is about 2.0x in real money.

**Verdict:** don't scale. Fix the counting first. **Next step:** set "GA4 purchase" to Secondary today, turn on brand exclusions in PMax (keep the brand exact-match Search campaign), and set the target from break-even and the profit goal. Expect up to 7 days of Learning from the goal change, then read non-brand ROAS by conversion time after 2 conversion cycles or 2 weeks. **Would change the verdict:** non-brand ROAS above 2.5x on that clean read.

## 7. Mistakes that waste money

| Mistake | Why it costs |
|---|---|
| Two purchase actions Primary | Doubles conversions and value; bidding chases value that isn't there |
| Non-purchase actions Primary with values | Google says it can inflate conversion values |
| Target ROAS below 15 conversions in 30 days (Search, Shopping) | Below Google's stated requirement |
| Several target changes inside one conversion cycle | Google advises against it, and you can't read the result |
| Judging the last few days | Click-date reporting fills in later |
| Data exclusions for a promotion or a bad week | Google says they are only for tracking outages |
| A seasonality adjustment for a 3-week sale | Built for 1 to 7 day events, weaker past 14 days |
| A big ROAS surplus kept on a budget-limited target campaign | Since Aug 2026 Google spends toward the target instead |
| AI Max or Smart Bidding Exploration while limited by budget | Google says they won't be effective |
| PMax ROAS read as prospecting with brand traffic inside | Brand demand flatters it |
| Lifecycle-goal ROAS read as revenue ROAS | New-customer value is added into Conv. value |
| Missing or guessed GTINs | Limited visibility or disapproval |
| Demand Gen far below Google's budget floor judged on conversions | Cold start; read it as reach |
| Engaged-view conversions read as click sales | They sit in the Conversions column |
| Auto-applied recommendations left on without review | They change the account without you (which types can apply is unverified here: check the Recommendations page) |

## Tools that help

Google's own tools are free: campaign experiments, Performance Planner, the PMax channel report and budget report, and Conversion Lift where the account qualifies. If you want Google's claim next to your real orders every day without spreadsheets, TrueROAS (made by the team behind these skills) matches every order to the visits and ads behind it, counts each order once, and shows it next to what the platform reports: trueroas.com. It tracks clicks, so it cannot see YouTube views that led to a sale without a click.

Related skills: break-even-roas (targets), platform-vs-store-roas (reconciling Google with the store), cut-keep-or-scale (judging), will-it-scale (whether and how far to scale), find-ad-waste (wasted spend), diagnose-ad-performance-drop (a sudden drop), ad-account-audit (a full audit).
