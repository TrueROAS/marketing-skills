---
name: ad-account-audit
description: Run a full audit of an e-commerce store's ad accounts (Meta, Google, TikTok, Pinterest, Snapchat, AppLovin, Microsoft, Reddit, ChatGPT ads) from exports or screenshots, and return a ranked list of fixes with the money at stake each month. Checks tracking and double counting first, then how the numbers are read (attribution settings, platform vs store), break-even and targets, structure, wasted spend, bidding and budgets, creative, defaults that change ads without asking, and whether the account tests incrementality. Uses the rules in the other media-buying skills and ranks findings by money at stake and confidence. Use for "audit my ad account", "where am I wasting money on ads", "review my Meta and Google setup", "what should I fix first", "my agency's account looks off", "health check before we scale", "is my tracking set up right", or when someone shares a set of ad exports and screenshots.
---

# Ad account audit

Audit one or more ad accounts for an online store and hand back a short, ranked list of fixes, each with the evidence, the money at stake per month, how sure you are, and the skill that holds the detailed rule.

Facts are as of 5 Nov 2026. Platforms change settings and defaults often; when a fix depends on a detail, check the platform's help page (links in `references/sources.md`) and say the date you read it. Label claims: "Meta says", "Google says" for platform docs; "practitioners" for agencies and vendors. Never present a practitioner habit as a platform rule.

**This skill runs the audit; other skills hold the rules.** Use them by name for detail:

| Area | Skill |
|---|---|
| Break-even and target ROAS, MER, aMER, cost per new customer, payback | break-even-roas |
| Platform numbers vs store orders, windows, double counting, incrementality tests | platform-vs-store-roas |
| Verdict per ad, ad set or campaign; noise in small numbers; safe scaling and marginal ROAS | cut-keep-or-scale |
| Meta structure, learning, bidding, placements, attribution, Conversions API | meta-ads |
| Google conversion setup, PMax, Shopping, Search, AI Max, Demand Gen, bidding | google-ads |
| TikTok, Pinterest, Snapchat, AppLovin, Microsoft, Reddit, ChatGPT ads | other-ad-platforms |
| Creative testing, fatigue, what to brief next | ad-creative-testing |
| A sudden drop in results | diagnose-ad-performance-drop |
| The weekly numbers to keep watching after the audit | weekly-ads-report |

If one of those skills isn't installed, use the checklists in `references/` instead.

## 1. Ask for these first

| Input | Why |
|---|---|
| Store net sales and orders per day for the last 60 to 90 days, excluding VAT, after discounts and refunds; new vs returning if available | The truth every platform claim is checked against |
| Contribution margin (COGS, shipping, fees, returns) or break-even ROAS | Every "waste" call needs a break-even line |
| Per platform: campaign export for the last 30 days and the 30 before (spend, conversions, value, ROAS, attribution setting, bid strategy and target, budget, status); ad-level export for the last 30 days | Structure, waste and bidding |
| Tracking screenshots: Meta Events Manager Purchase event (pixel, Conversions API, match quality); Google conversion actions (source, Primary or Secondary); each other platform's events page | Counting checks |
| Settings screenshots: Meta Advantage+ state and Advantage+ creative settings; Google recommendations auto-apply, brand exclusions, AI Max; Microsoft auto-apply and import schedule; ChatGPT ads creative enhancements | Defaults that change ads |
| Change history for the last 30 to 60 days | Explains jumps and learning resets |
| The goal (growth or profit), cash limits, payback window, markets | Decides which findings matter most |

Minimum to start: one platform's campaign export, store sales for the same dates, and a margin. Without a margin, label every waste finding "provisional". Never invent a number. Say what's missing and which finding it would change.

Works with pasted numbers, exports or screenshots. With an ads MCP server or API access, pull the same fields; still ask for store sales, which no ad platform has.

## 2. Audit in this order

The order matters: a later area can't be judged if an earlier one is broken. Record each finding as you go (Section 3 says how to size it).

### Area 1. Tracking and counting

| Check | Red flag |
|---|---|
| Platform purchases per day vs store orders per day | Ratio jumped recently, or platform shows sales the store doesn't have |
| Sum of all platforms' claimed orders vs store orders, same days | Claims exceed what the store sold: double counting or view credit (platform-vs-store-roas) |
| Pixel plus server events on every platform that spends | Pixel only; or server events with a different event ID than the pixel |
| Meta dedup | Browser `eventID` differs from server `event_id`; Meta only dedups within 48 hours. Events Manager "Total events" are not a dedup check: Meta says they are not deduplicated and include organic traffic |
| Google purchase actions | Two purchase actions Primary (tag plus GA4 import, or tag plus upload). Google's pages describe no merge between them, so treat it as a double count |
| Values | VAT or shipping inside the value; wrong currency; ChatGPT ads value not in minor units |
| Click IDs and UTMs | Redirects stripping click IDs (AppLovin names this its most common cause of dropped tracking); ads without UTMs |
| Uploads | New Google offline uploads built on the Google Ads API instead of Data Manager (blocked since 15 Jun 2026 for tokens without recent uploads) |

Platform-by-platform keys and traps: `references/checklist-meta.md`, `references/checklist-google.md`, `references/checklist-other-platforms.md`.

### Area 2. How the numbers are read

- Attribution setting per campaign. Defaults don't match across platforms (Meta 7-day click; Google 30-day click; Pinterest, Reddit and ChatGPT ads 28 to 30 days plus a 1-day view; TikTok counts 6-second engaged views inside Conversions). Comparing on defaults is not a comparison.
- Meta targets set before mid-March 2026 were set on the old click definition. One practitioner comparison of 50 accounts found reported 7-day-click ROAS fell 13% on average after the change.
- Google compared with the store on click date instead of the "(by conv. time)" columns; newest days judged before they fill in.
- TikTok GMV Max ROI read with organic GMV inside; Google lifecycle-goal value read as revenue.
- Gap ratio (platform-claimed / store-verified) per channel, and whether it is stable.
- Detail and the reconciliation method: platform-vs-store-roas.

### Area 3. Break-even and targets

- Break-even ROAS on contribution margin and on the same revenue basis the ROAS uses. Gross margin alone ignores shipping, fees and returns and makes losing ads look profitable.
- Platform targets (Meta ROAS goal or cost per result goal, Google Target ROAS, TikTok Minimum ROAS or GMV Max ROI) against break-even.
- MER vs break-even MER, aMER vs first-order break-even, cost per new customer vs first-order contribution. A healthy MER can hide acquisition that loses money on the first order.
- Detail: break-even-roas.

### Area 4. Structure

- Meta: more ad sets than the budget can feed (Meta: exit learning at "about 50 results in the week after the ad set's last significant edit"); Advantage+ audience used for retargeting (Meta doesn't recommend it); existing customers not defined in audience segments.
- Google: campaigns without one clear job; brand mixed into PMax with no brand exclusions; Demand Gen far below Google's budget floor.
- Other platforms: budgets below the platform's floor; too many ad groups for the budget (TikTok's rule of thumb is about 10x target CPA per ad group per day).
- Detail: meta-ads, google-ads, other-ad-platforms.

### Area 5. Wasted spend

- Rows losing money with confidence: run the cut-keep-or-scale verdicts on campaigns and ad sets with store-verified numbers. "Cut" rows are waste. "Too early" rows are not.
- Brand search and retargeting scaled on their ROAS with no test. They usually show the highest ROAS and the fewest extra sales. Flag as "test before you scale or cut".
- Placements and networks you didn't choose: TikTok Smart+ on TikTok Ad Network (on by default), Microsoft Search ads on Audience Network (eligible by default), search partners. Judge on a week of cost per result, not a breakdown (Meta's "breakdown effect").
- Spend in countries the store doesn't ship to.
- Google data exclusions used for promotions, or seasonality adjustments for multi-week sales.

### Area 6. Bidding and budgets

- Meta: cost or ROAS goals far from history (Meta: start 10 to 20% looser than your average, adjust 5 to 10%); frequent significant edits; goal-based campaigns scaled before 3 weeks.
- Google: Target ROAS below 15 conversions in 30 days (Search, Shopping); several target changes inside one conversion cycle; budget-limited target campaigns still expecting the old surplus (since Aug 2026 they aim at the target); AI Max on a budget-limited campaign.
- TikTok: Minimum ROAS or GMV Max ROI set so high the campaign barely spends; budget changed more often than every 2 days.
- Detail per platform in the platform skills.

### Area 7. Creative

- Meta fatigue status (cost per result at least 2x past ads), creative diversity, near-duplicates counted as tests, testing by switching ad sets on and off by hand (Meta advises against it).
- TikTok refresh cadence (TikTok's guide reportedly says every 2 to 4 weeks, or sooner if CTR falls; read only as a search excerpt).
- Detail: ad-creative-testing.

### Area 8. Defaults that changed the account without asking

| Default | Check |
|---|---|
| Meta Advantage+ creative enhancements; product browsing added to existing ads from 28 Oct 2026 (Meta notice, reported by PPC Land) | Per-ad Advantage+ creative and destination settings; screenshot them |
| Google: broad match setting and auto-created assets moved to AI Max from Sep 2026; auto-applied recommendations | AI Max status per campaign; the Recommendations auto-apply page |
| ChatGPT ads creative enhancements on from 30 Oct 2026 (can rewrite copy and change the landing URL) | The "Creative enhancement" toggle |
| Microsoft auto-applied recommendations; scheduled Google imports | Auto-apply page; import schedule |

### Area 9. Testing and reporting

- Has any channel ever been tested for incrementality (holdout, lift study, region test)? Is the method sized to the store (platform-vs-store-roas)?
- Is there a weekly report on store numbers (weekly-ads-report)? An audit without one decays in a month.

## 3. Size and rank the findings

For each finding record: evidence, money at stake per month, confidence, effort, and the skill with the rule. Formulas and examples: `references/money-at-stake.md`.

| Finding type | Money at stake per month |
|---|---|
| Spend below break-even | Spend x (1 - ROAS / break-even ROAS), using store-verified ROAS |
| Broken or double counting | All spend on that platform is steered by wrong data. Show the spend, not a made-up loss |
| Untested brand or retargeting | Up to its spend: an upper bound until a test says how much is incremental |
| Unwanted placements or networks | Spend there x (1 - ROAS there / break-even ROAS), if the data allows; else the spend, labeled upper bound |
| Upside (room to scale) | Leave unquantified until a step test gives a marginal ROAS |

Confidence: **High** for a tracking or settings fact, or a cut verdict with enough data. **Medium** for a rule-based finding on thin data. **Low** for a hypothesis that needs a test.

Ranking rules:
1. Tracking and counting fixes go first, whatever their size: every other number depends on them.
2. Then by money at stake x confidence (a simple working weight is in `references/money-at-stake.md`; say that you used it).
3. Then quick, reversible fixes before slow ones.
4. Sequence changes so results stay readable: one significant change per ad set or campaign per evaluation window. Meta treats targeting, creative, optimization event and bid strategy changes as significant edits; Google says a goal or bid strategy change triggers Learning. Then judge after the window in each platform skill.

## 4. How to answer

1. **Verdict** in one or two lines: the account's state and the biggest lever ("Tracking double-counts Google, and about $X a month runs below break-even on Meta.").
2. **Ranked fixes**, at most 10:

| # | Fix | Evidence | Money at stake / month | Confidence | Effort | Rule in |
|---|---|---|---|---|---|---|

3. **What's fine** (one or two lines, so they don't change it).
4. **Can't judge yet**: missing data or too-early rows, with what would settle each.
5. **Order of work**: this week, next two weeks, after the evaluation window.
6. **Next step**: the one thing to do today.

Use store-verified numbers for money; show platform numbers beside them, labeled. One currency. Name the date range. Don't use industry benchmarks you can't source; compare the account with its own break-even and history.

## 5. Worked example (made-up numbers)

A store with net sales of $300,000 a month and contribution margin of 40% (break-even ROAS 2.5x) spends $75,000: Meta $45,000, Google $25,000, TikTok $5,000.

1. **Google double count.** "Purchase (Google tag)" and "GA4 purchase" are both Primary and each shows about the store's Google order count. Google reports 7.0x; real is near 3.5x. Money at stake: all $25,000 a month is bid on doubled values. High confidence, 10 minutes. Rule in google-ads.
2. **Meta prospecting ad sets below break-even.** Three ad sets spent $9,000 at store-verified ROAS of 1.4x on 60+ orders each; the high end of each range is under 2.5x. Money: $9,000 x (1 - 1.4/2.5) = about $3,960 a month. High confidence. Cut, per cut-keep-or-scale.
3. **Meta retargeting never tested.** $8,000 a month at 6.0x store-verified, 80% existing customers. Up to $8,000 a month at stake, low confidence until a holdout. Test before scaling or cutting, per platform-vs-store-roas.
4. **TikTok unproven.** Platform 2.9x, click-only 1.1x, 45% of clicks from TikTok Ad Network. Money if views are worth nothing: $5,000 x (1 - 1.1/2.5) = $2,800 a month. Medium confidence. TikTok-only placements and a holdout, per other-ad-platforms.
5. **Defaults.** Product browsing is on for all Meta ads since 28 Oct; brand exclusions off in PMax. Unquantified, 30 minutes.

**Verdict:** fix Google's counting today; about $3,960 a month is clearly lost on Meta prospecting and up to $10,800 more is unproven. **Next step:** set "GA4 purchase" to Secondary, then cut the three ad sets. Re-read Google after 2 conversion cycles or 2 weeks.

## Tools that help

Free first: each platform's own experiments and lift tools, and a spreadsheet of store orders by day. If you want this check running every day without spreadsheets, TrueROAS (made by the team behind these skills) shows store-verified ROAS next to what each platform reports, with new vs returning customers per channel and break-even ROAS: trueroas.com. It tracks clicks, so it cannot see view-only conversions, and its incrementality view is an estimate, not a lift test.

References: `references/checklist-meta.md`, `references/checklist-google.md`, `references/checklist-other-platforms.md`, `references/money-at-stake.md`, `references/sources.md`.
