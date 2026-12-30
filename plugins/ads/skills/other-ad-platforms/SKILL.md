---
name: other-ad-platforms
description: Decide whether to run ads beyond Meta and Google for an e-commerce store, set them up and judge them fairly, covering TikTok (Smart+, GMV Max, TikTok Shop), Pinterest, Snapchat, AppLovin, Microsoft Advertising (Bing and Copilot), Reddit and ChatGPT ads. Covers who each platform suits, budget floors and learning, pixel plus server-side events and deduplication, the mismatched default attribution windows and view-through credit, TikTok engaged-view conversions, GMV Max ROI with organic sales inside, which platforms are new and unproven, and when not to bother. Use for "should we test TikTok", "is AppLovin worth it", "TikTok says 3x but Shopify shows nothing", "Pinterest ROAS looks too good", "is Bing worth it", "should I try ChatGPT ads", "GMV Max ROI looks amazing", "Snapchat won't spend", "Reddit ads for my brand", or a pasted export from one of these platforms.
---

# Ads beyond Meta and Google

Help a store decide whether a platform is worth testing, set it up so its numbers can be trusted, and judge it on the same terms as Meta and Google. Lead with a verdict, then the numbers, then one next step.

Facts are as of 5 Nov 2026. These platforms change monthly, several features below are in beta, and some help pages could only be read as search summaries (marked "unverified"). When a decision depends on a detail, open the page in `references/sources.md` and tell the person the date you read it.

Label every claim: "TikTok says", "Pinterest's help page says" for platform docs; "practitioners" or "a vendor study" for everything else. Almost every lift or incrementality number for these platforms comes from the platform itself, a study it paid for, or a vendor that sells tests. Say so when you quote one.

One reference file per platform, read only the one you need: `references/tiktok.md`, `references/pinterest.md`, `references/snapchat.md`, `references/applovin.md`, `references/microsoft-ads.md`, `references/reddit.md`, `references/chatgpt-ads.md`. Sources: `references/sources.md`.

## 1. Ask for these first

**Always:**
1. The decision: test a new platform, judge one that's running, fix setup, or scale.
2. Store basics: AOV, orders a month, monthly ad spend per channel, break-even ROAS (if unknown, use the break-even-roas skill first), catalog size, main countries, Shopify or not, and whether it also sells on Amazon or in shops.

**For a platform that's running:**
3. An export for the last 2 to 4 weeks: spend, conversions and value, with click-through and view-through split (TikTok also engaged view-through), the attribution setting each campaign uses, campaign type and bid strategy.
4. Store orders for the same days credited to that platform by clicks or UTMs, and new vs returning customers if available.
5. Tracking: pixel only, or pixel plus the server-side API, and whether both send the same event ID.

Works with pasted numbers or screenshots. With an export or an ads tool connected, pull the same fields. Never guess a missing number; say which one is missing and what it would change.

## 2. Should we test it at all?

Test a new platform only when all five are true. This is a practical order, not a platform rule:

1. Meta or Google already runs at or above break-even with tracking you trust. A new channel you can't measure tells you nothing.
2. The budget meets the platform's floor (Section 4) for the whole test, usually 2 to 4 weeks.
3. Pixel plus server-side events are set up with a shared event ID (Section 3).
4. You can make creative in the platform's native format.
5. You can wait. Several of these platforms show their effect late or off the store.

| Platform | Fits | Don't bother when |
|---|---|---|
| TikTok | Products that show value in a short clip; lower AOV (Haus: brands under \$50 AOV spend 2.8x more on TikTok, a spend pattern, not ROAS); TikTok Shop sellers | You can't make native vertical video, can't fund \$50 a day per campaign, or need last-click payback in week one |
| Pinterest | Considered, planned purchases (Pinterest says 75% of its conversions come more than a week after exposure); deep catalogs (Pinterest recommends 500+ SKUs per ad group) | Small catalog (Pinterest: ad groups under 100 SKUs show 13.6% lower ROAS, its own data), or fewer than about 50 conversions a week for Sales optimization |
| Snapchat | Young, mobile audiences; visual or trend products (inference only: Snap names no best-fit categories) | You plan \$5 a day and expect conversion optimization to work |
| AppLovin | DTC and Shopify stores (AppLovin's CEO); diversification for brands already strong on Meta (practitioner); video plus playable creative | You can't supply video plus an interactive or image asset per creative set, or can't check retargeting overlap with new-customer numbers or a holdout |
| Microsoft Ads | Search demand you already capture on Google; Shopping with a clean feed; Copilot placements | You'd spend mostly on your own brand and judge it on ROAS |
| Reddit | Products people discuss in subreddits (practitioner); catalog ads (DPA, live since May 2025) | Your creative only works as polished brand ads, or the budget can't reach about 20 optimization events per ad group |
| ChatGPT ads | Early tests with money you can afford to learn with | You need proven results. It is new, beta and has no independent lift study |

## 3. Setup checks before trusting any number

| Platform | Server-side API | Dedup key | Known trap |
|---|---|---|---|
| TikTok | Events API | Same `event_id` on pixel and server, 48 hours | Shopify app left on "Standard" (pixel only); pick Enhanced or Maximum (unverified) |
| Pinterest | Conversions API | `event_id` (use the order number; unverified) | Shopify app installed on top of a hand-added tag |
| Snapchat | Conversions API | Pixel `client_dedup_id` equals CAPI `event_id`, same case (unverified) | Letting the pixel auto-generate the ID, so the server can't match it |
| AppLovin | Conversion API | `dedupe_id` from pixel and server (not `aleid`) | Redirects that strip `aleid`/`alart`: normal CTR, near-zero conversions |
| Microsoft | UET Conversions API (access varies by account) | Same `eventId` and `eventName` on UET and CAPI | Microsoft Channel app tag plus a hand-added UET tag; refunds stay counted unless retracted |
| Reddit | Conversions API | Conversion ID plus event name (unverified) | CAPI events must be sent within 7 days of the sale |
| ChatGPT ads | Conversions API | Pixel `event_id` equals API `id` | `oppref` not captured and sent with server events; value sent as 42.00 instead of 4200 minor units |

Every platform above recommends adding the server-side API to the pixel, not replacing it.

## 4. Budget floors and learning, as each platform publishes them

| Platform | Budget floor | Learning or minimum data | Edits that hurt |
|---|---|---|---|
| TikTok | Campaign over \$50 a day, ad group over \$20 a day | "About 25 campaign results or 7 days" (Jun 2026 page; older TikTok material and most blogs say 50). Rule of thumb: ad group daily budget about 10x target CPA | Budget changes more often than every 2 days; more than +40% per change during learning, +30% after; GMV Max ROI changed within 3 days |
| Pinterest | No general minimum; Performance+: daily budget at least 5x the cost-per-result goal | Sales and Leads "perform best with 50+ conversion events per week"; Learning takes "on average two weeks" | Any change during Learning "might reset" it |
| Snapchat | \$5 a day per ad set; Snap's pricing page suggests \$20 to \$50 (unverified), its e-commerce guide at least \$30 | Exploration "4 days or more" and wait for 30 to 50 conversions per ad set (both unverified) | Changes in the first 4 days (Snap's e-commerce guide) |
| AppLovin | None published; one agency suggests \$500 to \$2,000 a week | No published web threshold | Adding assets to a live creative set (clone it instead, practitioner) |
| Microsoft | None found | Maximize Conversions: 30 conversions in 30 days, then about 2 weeks of learning (2023 support answer). PMax: 2 to 4 weeks or 2 to 3 conversion cycles | PMax: budget, bid, goal or asset changes (unverified); frequent placement exclusions |
| Reddit | Not stated by Reddit; one agency says \$5 a day | About 20 optimization events; "Learning Limited" after 7 days for Sales | Bid or budget changes over 20%; targeting, placement or creative changes; pausing 7+ days |
| ChatGPT ads | \$25 per campaign per day (unverified) | No rules published | Can't switch a campaign to conversion bidding or change its goal later |

Use each platform's own number. There is no single "20% rule" across platforms.

## 5. Put the numbers on the same terms before judging

Default attribution differs per platform, so platform numbers never add up to store orders and can't be compared as reported.

| Platform | Default click window | Default view window | Views inside the main conversions number? |
|---|---|---|---|
| TikTok (web) | 7 days (search excerpt) | 1 day; engaged view-through (6-second view, no click) is an option, its default not documented | Yes, EVTA counts in Conversions when on. Split with custom columns (CTA, VTA, EVTA) |
| Pinterest | 30 days | 1 day | Yes (a connector notice says 7/1; Pinterest's help page says 30/1) |
| Snapchat | 28 days (swipe) | 1 day, plus 2 days for engaged views of 5+ seconds | Yes. The API dates by conversion time; Ads Manager reportedly by impression time (unverified) |
| AppLovin | D7 = 192 hours, clicks only | 1 day, only in "Clicks and views" mode | Depends on the mode, and switching rewrites past numbers |
| Microsoft | 30 days, last click | Optional, up to 30 days | No. View-through shows under "View-through conversions" and "All conversions" |
| Reddit | 28 days | 1 day on the recommended click + view setting | Yes on that setting (one agency says 7-day click; Reddit's page says 28) |
| ChatGPT ads | 30 days (7, 14 or 30) | 1 day (0 or 1) | No, reported separately; bidding and billing are click-based |

Then, in this order:

1. **Same click window, views split out.** Read every platform on 7-day click with click-through and view-through in separate columns. Meta's default is also 7-day click.
2. **Same calendar.** Snapchat's UI reportedly dates by impression time (unverified), AppLovin's API is in UTC, ChatGPT defaults to ad-event time. Store orders are dated in the store's time zone.
3. **Strip organic from TikTok GMV Max.** TikTok says GMV Max "optimizes both paid and organic traffic" and that organic GMV can inflate reported ROI. Don't judge it at face value.
4. **New customers, not only ROAS.** Retargeting and catalog ads look best in-platform. Use AppLovin's Prospecting strategy and new-customer columns, and separate prospecting from retargeting on Reddit and Snapchat.
5. **Brand out of Microsoft.** Last click inside 30 days lets brand search claim orders that Google, Meta or TikTok started.
6. **Check where clicks come from.** TikTok Smart+ runs on TikTok Ad Network (formerly Pangle) by default. Microsoft Search ads are eligible for Audience Network by default. Compare store sessions by referrer with the platform's clicks.
7. **Remove double counts.** If the pixel and server send different IDs, the platform counts the order twice.

For the full reconciliation method use the platform-vs-store-roas skill.

## 6. Decide

| After the minimum data in Section 4 | Verdict |
|---|---|
| Below the minimum | **Too early.** Give the date it can be judged |
| Click-only ROAS (7-day) at or above break-even, store orders confirm, new-customer share healthy | **Keep, then scale** in the platform's own step size (Section 4) and check marginal ROAS after each step (cut-keep-or-scale skill) |
| Click-only below break-even, platform total with views above it | **Unproven.** The difference is views. Only a holdout settles it. If the store can run one, run it before adding money. If it can't, cap spend or cut |
| Click-only and platform total both below break-even, tracking healthy | **Cut**, or rebuild once (new creative, broader targeting) and re-test |
| Platform shows sales, store shows almost none | **Fix tracking first** (Section 3). No verdict on performance yet |

**Holdouts for these platforms.** TikTok's Conversion Lift is a managed service with no public minimum; Pinterest and Snapchat lift studies go through a rep; AppLovin runs geo holdouts of 20 to 50% of the footprint at 90% power after learning; OpenAI names Haus, Measured and WorkMagic as geo-test partners. For a smaller store, pause the platform or hold out regions and watch total store orders, Amazon and branded search, and keep measuring after the test ends: Haus found TikTok's lift rose late, with 68% extra lift after the spend window (vendor data). A store doing only a handful of orders a day in the holdout can't detect a realistic lift; then decide on click-only ROAS and new customers.

**Part of the effect can land off the store** (vendor numbers): Haus found TikTok added 34% extra sales on Amazon and 57% in physical retail; one WorkMagic Pinterest test saw 87% of incremental conversions outside the brand's store; Prescient's benchmark, quoted by AppLovin, puts about half of AppLovin's modeled value in halo, nearly half of that on Amazon. A test that reads only the web store misses this.

## 7. New and unproven: say so

| What | Status on 5 Nov 2026 |
|---|---|
| ChatGPT ads | Self-serve Ads Manager in beta since 5 May 2026; 89 countries, not all self-serve; conversion bidding in open beta; OpenAI calls its incrementality work "still in its early stages" |
| AppLovin web self-serve | Open to all since late Jun or early Jul 2026; view-through reporting added in mid-2026 or later (exact date not found); no neutral study of its incrementality; critics' 52% retargeting estimate is disputed by AppLovin |
| Snapchat Value Optimization | Beta; Third-Party Web Optimization open beta; Omnichannel alpha (Sep 2026) |
| Reddit Max campaigns, target cost bidding | Beta |
| Microsoft UET Conversions API | Documented without a beta label, but practitioners reported per-account pilot approval in Aug 2026 |
| Microsoft AI Max for Search | Closed pilot (Jun 2026) |

Results from these come mostly from the platform or a partner. Budget them as tests.

## 8. Defaults that change ads or spend without asking

- ChatGPT ads: creative enhancements on by default from 30 Oct 2026 for self-serve and BPO accounts, not sales-managed ones. They can rewrite copy and change the landing URL. Opt out with the "Creative enhancement" toggle.
- TikTok: Smart+ is on by default for web Sales and serves on TikTok Ad Network. To exclude it, TikTok's Mar 2026 page says build a non-Smart+ campaign; a Sep 2026 page says some campaigns allow placement edits. Check in Ads Manager.
- Microsoft: auto-applied recommendations (older coverage says opted in by default), scheduled Google imports that turned paused campaigns back on (forum case), Audience Network on Search campaigns.
- Reddit: cost cap disappears for Sales, App and Lead objectives on 10 Feb 2027. Snapchat retired Minimum ROAS bidding on 10 Feb 2025.

## 9. How to answer

1. **Verdict** in one line: not a fit, test it, too early, unproven, keep, scale, cut, or fix tracking first.
2. **Numbers** on the same terms: platform-reported, click-only (7-day), store-verified, break-even. Name the window and dates.
3. **What the gap is made of:** views, organic GMV, brand, retargeting, double counts.
4. **Next step:** one action with a date. For "unproven", the holdout design or the cap.
5. Say plainly which claims are platform or vendor numbers.

## 10. Worked example (made-up numbers)

A store with \$45 AOV and break-even ROAS of 2.0x has run TikTok Smart+ web Sales for 3 weeks at \$3,000 a week. "TikTok says 3.0x, Shopify barely shows it. Scale or kill?"

- Spend \$9,000; TikTok Conversions value \$27,000, so 3.0x.
- Custom columns: click-through \$11,700 (1.3x), view-through \$4,500, engaged view-through \$10,800. 57% of the claim has no click.
- Store orders credited to TikTok by UTM clicks: \$9,900, so 1.1x. 75% are new customers.
- Clicks by placement: 40% from TikTok Ad Network, where store sessions per click are far lower.
- Above TikTok's test guidance (at least 14 days, budget at least 20x CPA; TikTok doesn't say per day or in total, and \$9,000 is 400x the \$22.50 break-even CPA): enough data.

**Verdict:** unproven, not a scale. On clicks alone TikTok returns 1.3x against a 2.0x break-even; the rest of its 3.0x is views, which only a holdout can test. **Next step:** keep spend flat, move to a manual campaign with TikTok placement only so clicks are on TikTok itself, and run a 3-week region holdout watching store orders, Amazon and branded search, plus a week after. If the store can't get a few dozen orders a day in the holdout regions, cap TikTok at its current spend and cut it if click-only ROAS is still under 1.5x after the placement fix (that line is this store's own choice, not a TikTok rule).

## Tools that help

Each platform's own Ads Manager can split click from view conversions; use that first. If you want every platform's claim next to the same set of real orders, TrueROAS (made by the team behind these skills) matches every order to the visits and ads behind it, counts each order once, and shows it next to what the platform reports; it works alongside Triple Whale, Northbeam, Hyros and GA4. It tracks clicks, so it cannot see view-only conversions.

Related skills: platform-vs-store-roas (reconciling and testing), break-even-roas (targets), cut-keep-or-scale (judging), will-it-scale (scaling), ad-creative-testing (TikTok creative), meta-ads, google-ads.
