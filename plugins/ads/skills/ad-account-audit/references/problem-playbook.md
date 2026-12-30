# Problem playbook: known ad account problems and how to spot them

As of 16 Dec 2026. The known ways an e-commerce ad account loses money or misreports it. Each entry says why it hurts, how to spot it in exports or on the platform's own screens, when it is not a problem, one move, and how to check that the move worked.

The entries come from account reviews by the authors of these skills since Oct 2026, not from platform documentation. The platform facts they lean on are in `sources.md`.

## How to use it

- **Data before money.** Run "Can we trust the numbers?" first. Name broken or inflated numbers before analysing anything, and never draw a conclusion from a number an earlier entry flagged.
- **Store orders are the judge.** "Verified" below means counted from the store's own orders matched to ad clicks. Platform numbers are the claim being checked, never the judge.
- **Compare inside the store.** Most entries compare an account, campaign or source with the rest of the same store and with the period before.
- **Thresholds are starting values** from the accounts we reviewed, not platform rules. Say so when you use one, and never invent a new one.
- **One finding, one move.** Each entry ends in a single move and a way to grade it. Do not stack a second change on the same campaign until the first one is graded.
- **Cite the entry id** (such as DT-01) in a finding, so a fix can be traced back to its entry.

## Adding an entry

The entries here are also in the find-profit-leaks skill, word for word (`node scripts/shared-checks.mjs` checks it). Change one, then run it with `--sync`.

When an account shows a problem that is not here, add it in the same shape:

```
### DT-NN Short name of the problem
- **Why it hurts:** one or two sentences a store owner would understand.
- **You need:** "Exports only" or "Orders per channel / campaign / ad", then the reports and columns.
- **Spot it:** the report, column or screen that shows it, and a starting threshold.
- **Not a problem when:** the honest exception.
- **Money a month:** how to size it after product costs, or "none of its own" and what it decides instead.
- **Do:** one move.
- **Check after:** what should change, and by when.
- **Seen in practice:** the situation, with no store name and no number exact enough to point at one store.
```

An entry without a way to spot it in data or a way to check the fix is a tip, not a playbook entry. Leave it out.

## Can we trust the numbers?

### DT-01 Google counts several purchase actions per order

- **Why it hurts:** each order is reported two or three times, so Google's ROAS looks two or three times better than it is and its bidding chases inflated numbers.
- **You need:** exports only. Google Ads, Goals, Conversions, Summary: which actions are Primary and their category. A campaign report segmented by Conversion action, 30 days. The store's order count for the same days.
- **Spot it:** more than one conversion action in the Purchase category marked Primary. In a campaign report segmented by Conversion action, purchases counted by Purchase-category actions above the store's total orders for the same days. Total Conversions above orders is not proof on its own, because add to carts and leads can also count (DT-08).
- **Not a problem when:** the extra actions are Secondary (observed only) and Google purchases stay below store orders.
- **Money a month:** none of its own. It decides which Google numbers can be used.
- **Do:** keep one purchase action Primary and set the others to Secondary. Usually the agency or the tracking tool's setup has to change.
- **Check after:** within 7 days Google purchases fall below store orders and Google ROAS drops to a believable level.
- **Seen in practice:** a tracking tool's purchase action counted next to a shopping app's purchase action.

### DT-02 The platforms together claim more sales than the store made

- **Why it hurts:** every platform takes credit for the same orders, so no single platform ROAS can be taken at face value, and budgets move toward whoever claims the most.
- **You need:** exports only. Purchases reported by each ad platform, 30 days, and the store's total orders for the same days.
- **Spot it:** purchases reported by Meta, Google and TikTok (all accounts) added up, against the store's total orders for the same period. Flag when the sum is above store orders, or when one platform claims over 80% of all sales.
- **Not a problem when:** never ignore it, but some overlap is expected. The point is to judge on verified numbers.
- **Money a month:** none of its own. It is why every money check judges on the store's orders.
- **Do:** show the gap per platform and judge every account and campaign on verified sales.
- **Check after:** the next review shows the gap shrinking after DT-01 or DT-03 fixes, or the store has stopped scaling on platform ROAS.
- **Seen in practice:** one platform claimed nearly all of a store's sales.

### DT-03 View-through credit inflates results

- **Why it hurts:** a purchase from someone who only saw an ad and never clicked is counted as the ad's result. Retargeting and video campaigns look far better than they are.
- **You need:** exports only. Meta: Ads Manager, Columns, Compare attribution settings, with 1-day view and 7-day click apart. Google: All conv., Conversions and View-through conv. per campaign.
- **Spot it:** Meta: compare attribution settings and read the share of purchases that are 1-day view only. Flag a campaign whose view share is above 30% or far above the store's other campaigns. Google: the gap between All conv. and Conversions, and View-through conv., on Demand Gen, YouTube and Performance Max.
- **Not a problem when:** an awareness or video campaign the owner runs knowingly for view credit.
- **Money a month:** none of its own. The view-only share comes off the platform's count before any campaign is judged on it.
- **Do:** judge the campaign on click-through and verified sales. Do not scale on view-heavy platform ROAS.
- **Check after:** budget decisions at the next review use the verified number, with the view share reported next to the claim.
- **Note:** Meta's Ads Insights API stopped returning the 7-day and 28-day view windows on 12 Jan 2026 (see `sources.md`). Only 1-day view and click windows remain there.

### DT-04 Meta pixel and Conversions API count the same purchase twice

- **Why it hurts:** Meta sees two purchases per order and optimizes toward a doubled signal.
- **You need:** exports only. Meta purchases per day across all accounts, the store's orders per day, and Events Manager's deduplication for the Purchase event.
- **Spot it:** Meta purchases across all accounts close to 2x the store orders that came from Meta clicks, and above total store orders on some days, while view-through (DT-03) does not explain it.
- **Not a problem when:** the gap is explained by view-through, or by orders that could not be matched to a click.
- **Money a month:** none of its own. Until it is fixed, Meta's count is double and cannot be the second count.
- **Do:** check that browser and server events share the same event ID and event name. Events Manager shows deduplication per event.
- **Check after:** within 7 days Meta purchases fall to or below store orders.

### DT-05 GA4 cannot see the ad clicks

- **Why it hurts:** traffic quality per campaign cannot be read, and paid clicks show up as "Other" or organic social, so GA4 says the ads bring nothing.
- **You need:** exports only. GA4 Traffic acquisition by session source and medium, and the platform's link clicks, for the same days.
- **Spot it:** GA4 sessions from the platform's source far below the platform's link clicks for the same days. Meta or TikTok paid traffic landing under "(not set)", "Other" or organic social. Common when the ads' URL parameters carry only a tracking tool's own tag and no UTM tags.
- **Not a problem when:** the store does not use GA4 at all. Then skip the GA4 entries and say so.
- **Money a month:** none of its own. Without it, the GA4 checks (DT-22, DT-30) cannot run.
- **Do:** add `utm_source`, `utm_medium` and `utm_campaign` to the ads' URL parameters, next to any tool tag.
- **Check after:** within 7 days GA4 sessions from the platform are within about 30% of its link clicks.

### DT-06 A conversion action or tracking signal went quiet

- **Why it hurts:** a channel suddenly looks dead, or a bid strategy loses its signal, and the report blames the ads.
- **You need:** exports only. Conversions per action for these 30 days and the 30 before. GA4 purchases and store orders per week.
- **Spot it:** a conversion action with 0 conversions this period that had some in the period before. The share of store orders that can be tied to any source falling outside its normal range from past months. GA4 purchase events dropping against store orders.
- **Not a problem when:** the action was retired on purpose (check the change history).
- **Money a month:** none of its own. The days it was quiet come out of every money check.
- **Do:** name it first in the report and treat the affected channel's numbers as unreliable until it is fixed.
- **Check after:** the signal is back within its normal range at the next review.

### DT-07 Payment pages and other non-ad sites take credit for orders

- **Why it hurts:** orders are credited to a payment gateway or checkout domain instead of the ad that brought the buyer, so ad ROAS is understated.
- **You need:** exports only. The analytics tool's source or referrer report with orders (GA4: Traffic acquisition by session source, with purchases).
- **Spot it:** sources or referrers that are payment gateways, checkout or login domains (for example `paypal.com` or a local gateway) with orders against them, in the analytics tool or the store's own source report.
- **Not a problem when:** never.
- **Money a month:** none of its own. Those orders belong to other sources, often the ads.
- **Do:** add the domain to the referral exclusion list of the analytics or attribution tool, so its orders fall back to the real source.
- **Check after:** the domain has no orders against it at the next review.
- **Seen in practice:** a payment gateway credited with dozens of orders in one week.

### DT-08 Google counts actions that are not purchases as conversions

- **Why it hurts:** add to carts, page views, app events or YouTube views are counted as conversions, so Google's conversion count and ROAS mix real sales with browsing, and smart bidding chases the cheap actions instead of buyers.
- **You need:** exports only. A campaign report segmented by Conversion action, 30 days, with each action's category.
- **Spot it:** in a campaign report segmented by Conversion action, counted conversions above 0 for actions outside the Purchase category. Campaign-level goals can count actions the account-level settings do not, so read the counted numbers, not the settings.
- **Not a problem when:** a campaign is meant to buy that action (for example an app install campaign) and is judged on it.
- **Money a month:** none of its own. Google's count of those campaigns cannot be the second count until it is fixed.
- **Do:** in each campaign's goals, keep only the purchase action that matches the store's orders.
- **Check after:** within 7 days Google Conversions falls to roughly the number of purchases Google could have driven, and no non-purchase action has counted conversions.
- **Seen in practice:** campaign goals counted app add to carts next to purchases. They were most of Google's conversions, while the account's main purchase action was barely counted.

### DT-09 Sales cannot be matched to single ads

- **Why it hurts:** per-ad numbers only count the orders that carry an ad id. When many orders reach a channel without one, every per-ad number reads too low, and a good campaign can look like a loser.
- **You need:** orders per ad. Orders that carry an ad id (for example `utm_content={{ad.id}}`) and all orders from that channel, 30 days.
- **Spot it:** orders that can be tied to a single ad (through the ad id in the URL parameters) against all orders from that channel. Flag under 80%.
- **Not a problem when:** the gap is small, or the review compares accounts and campaigns with each other, not with the goal.
- **Money a month:** none of its own. Under 80%, the per-ad checks say "at most" or wait.
- **Do:** make sure every ad's URL parameters carry the ad id. Then judge single ads on the matched numbers and the channel on the full number.
- **Check after:** the matched share at the next review.
- **Seen in practice:** a store where only a small part of Meta's sales could be tied to one ad.

### DT-24 Your own tracking sees far fewer sales than the platform reports

- **Why it hurts:** when store-side tracking sees only a small part of what Meta reports, something is usually off (missing URL parameters, a checkout the script cannot see, consent loss). Judging campaigns on the low number would cut ads that may be working.
- **You need:** orders per channel. Store-side sales credited to Meta clicks and Meta's reported purchase value, same 30 days.
- **Spot it:** store-side sales credited to Meta clicks against Meta's reported sales. Flag under 50%. Also read the view-only share (DT-03): it says how much of Meta's figure is people who never clicked.
- **Not a problem when:** never ignore it. It is a sanity check for every review.
- **Money a month:** none of its own. Under 50%, no Meta campaign is called a loser on the store's orders alone.
- **Do:** for this review, compare Meta accounts and campaigns with each other on Meta's own numbers, say so in the report, and find the tracking gap.
- **Check after:** at the next review store-side tracking sees at least half of Meta's reported sales.
- **Seen in practice:** a store whose own tracking saw about a third of Meta's reported sales. Most of Meta's figure came from people who only saw an ad.

## Where the money goes

### DT-10 One account or campaign drags blended ROAS down

- **Why it hurts:** a big share of spend at a low verified ROAS hides the fact that the rest of the account works.
- **You need:** orders per campaign. Per ad account and campaign, 30 days: spend and sales on the store's orders. The break-even ROAS.
- **Spot it:** per ad account and per campaign: share of spend, verified ROAS, and the store's blended ROAS with and without it. Flag when its share of spend is above 20% and its verified ROAS is below half of the rest, or below the store's goal or break-even.
- **Not a problem when:** it is deliberate prospecting that shows up as an earlier touch on orders credited to other channels. Show that before calling it a loser.
- **Money a month:** for the part under break-even, spend minus sales on the orders ÷ break-even ROAS.
- **Do:** find the cause with DT-11, DT-12 and DT-13, then cut it back or restructure it, one step at a time.
- **Check after:** blended ROAS at day 7 and day 14 against the period before, with the rest of the account as the baseline.
- **Seen in practice:** one of several Meta accounts held most of the Meta spend at a small fraction of the verified ROAS of the others.

### DT-11 Sales campaigns optimized for ViewContent or AddToCart

- **Why it hurts:** Meta finds people who view or add to cart, not people who buy. They click and browse but rarely purchase. The traffic is low intent and sometimes bot-like.
- **You need:** exports only. Each ad set's conversion event, campaign and ad set names, 30 days of spend, and GA4 per campaign.
- **Spot it:** the ad set's conversion event, and campaign and ad set names ("VC", "ATC", "view content", "add to cart"). When the setting and the name disagree, report that too. Compare share of spend, verified ROAS, and GA4 bounce rate and pages per session with the store's Purchase-optimized campaigns.
- **Not a problem when:** it is a small, deliberate awareness budget with its own goal.
- **Money a month:** the spend on them is the stake, not a saving. The test decides.
- **Do:** test a Purchase-optimized campaign with the same budget. If the owner wants reach, move that money to a Reach or Awareness objective, which buys 1,000 people far cheaper.
- **Check after:** verified ROAS of the moved spend at day 7 and day 14, and cost per 1,000 people reached for the awareness part.
- **Seen in practice:** a store moved to ViewContent and AddToCart optimization because Purchase campaigns "lacked reach". Those campaigns ran at about break-even at best.

### DT-12 Several ad accounts for one store

- **Why it hurts:** Meta cannot combine reach and frequency across accounts, so nobody knows how many people the store really reaches or how often. Learnings and budgets are split, and the accounts can end up chasing the same people.
- **You need:** exports only. Every active Meta ad account for the store, with campaign names, audiences, reach and frequency.
- **Spot it:** more than one active Meta ad account for the store. Similar campaign names or audiences in more than one account. Frequency and reach that can only be read per account.
- **Not a problem when:** each account has a clear, separate role (for example one country each) with excluded audiences.
- **Money a month:** none of its own.
- **Do:** consolidate, or give each account one role and exclude the others' audiences.
- **Check after:** cost per 1,000 people reached and frequency for the combined spend at the next review.

### DT-13 Spend ramped faster than results

- **Why it hurts:** the extra money buys far less than the money before it, so blended ROAS sinks while total sales barely move.
- **You need:** orders per campaign, or the store's total sales. Weekly spend and sales of the account or campaign, the last 8 weeks.
- **Spot it:** weekly spend of an account or campaign up more than 50% against four weeks before, and marginal ROAS (extra verified sales divided by extra spend) below the goal.
- **Not a problem when:** a planned sale or launch, with the owner's goal set for it.
- **Money a month:** when marginal ROAS is under break-even, extra spend × (1 minus marginal ROAS ÷ break-even ROAS): what the added money lost.
- **Do:** step back to the last spend level where marginal ROAS was above the goal, then grow in steps of 20% or less.
- **Check after:** marginal ROAS for the next two weeks.
- **Seen in practice:** an account went from a small part of its current weekly spend to all of it within a few weeks.

### DT-14 Ads spend on people who would buy anyway

- **Why it hurts:** existing customers and brand searchers buy without ads. Credit for them makes campaigns look profitable while new-customer growth stalls.
- **You need:** orders per campaign, with new or returning customer per order. Performance Max search terms.
- **Spot it:** new-customer share of verified sales per campaign far below the store's average, especially Advantage+, retargeting, brand search and Performance Max. Brand terms in Performance Max search terms.
- **Not a problem when:** the campaign is meant for repeat buyers and its goal says so.
- **Money a month:** up to the returning customers' share of its spend, said as "up to": it is saved only if a test shows they buy anyway.
- **Do:** judge it on new-customer ROAS. Exclude existing customers or brand terms where the platform allows it.
- **Check after:** new-customer ROAS and the new-customer share at day 14.

### DT-15 Winners get too little money, losers keep running

- **Why it hurts:** the account's best ads are capped while money keeps going to ads that lose on verified numbers.
- **You need:** orders per ad set. Per ad set, 30 days: spend and sales on the orders.
- **Spot it:** verified ROAS above 3 on less than 15% of spend. Verified ROAS below 1 with real spend.
- **Not a problem when:** the winner has too few orders to trust (fewer than about 10 in the window).
- **Money a month:** none promised. The loser's loss is its spend minus its sales on the orders ÷ break-even ROAS; the winner's gain is a test.
- **Do:** move budget from the loser's ad set to the winner's, one step at a time.
- **Check after:** verified ROAS of the moved money at day 7.

## Account health

### DT-20 Budget spread too thin to learn

- **Why it hurts:** ad sets that never get enough conversions never leave learning, so delivery stays unstable and expensive.
- **You need:** exports only. Meta, Ad sets, last 7 days: delivery status, results, budget, cost per purchase.
- **Spot it:** ad sets marked Learning limited. More than half the ad sets with fewer than 50 optimization events in 7 days. Budget per ad set below 5x the cost per purchase.
- **Not a problem when:** a short, deliberate creative test.
- **Money a month:** none of its own.
- **Do:** merge similar ad sets so each gets enough budget.
- **Check after:** share of ad sets out of learning at day 14.

### DT-21 Creative fatigue

- **Why it hurts:** the same people see the same ad too often. Fewer click, and each result costs more.
- **You need:** exports only. Meta Ads Manager, Ads, last 6 weeks, Breakdown, By time, Week: impressions, frequency, link click rate (a video: 3-second plays ÷ impressions), CPM. The Delivery column.
- **Spot it:** either one is enough. Its click rate is 30% or more under its best week, while frequency is 2 or more a week, in 2 weeks with 1,000 impressions or more each. Or Meta's Delivery column says "Creative fatigue".
- **Not a problem when:** the other ads in its campaign fell at least two thirds as much in the same 2 weeks: that is the season, a sale ending or the auction, not the ad.
- **Money a month:** the ad's 30-day spend × (CPM now minus CPM in its best week) ÷ CPM now: what it pays extra for the same views.
- **Do:** with other ads running in its ad set: switch it off, and they take its budget. Alone in its ad set: add an ad with a clearly different image or video, and keep the tired one on beside it; for an ad set with one ad, Meta says keeping the first one on may get more results.
- **Check after:** the ad set's click rate and CPM at day 7.
- **Source:** Meta says "Creative fatigue" shows when an ad's cost per result is twice or more that of ads you ran before, and "Creative limited" between 1 and 2 times. Meta's fatigue advice covers ad sets with one ad (`sources.md`).

### DT-22 Junk placements and bot-like traffic

- **Why it hurts:** clicks that never become real visits, or visits that leave at once, cost money and teach the platform the wrong people.
- **You need:** exports only. Meta by placement: CTR, link clicks, landing page views, spend. GA4 engagement per campaign.
- **Spot it:** high CTR (above 5%) with link clicks far above landing page views. Audience Network share of spend. GA4 bounce above 90% with under 3 seconds of engagement for the campaign. No verified orders.
- **Not a problem when:** never at real spend.
- **Money a month:** the spend on those placements, when no orders come from them.
- **Do:** exclude Audience Network and the offending placements, and check the campaign's optimization event (DT-11).
- **Check after:** GA4 bounce and pages per session for the campaign at day 7.

### DT-23 The platform changes the account by itself

- **Why it hurts:** auto-applied recommendations raise budgets, widen match types or add placements without anyone deciding to, chasing the platform's score instead of the store's profit.
- **You need:** exports only. Google's auto-apply settings and change history, Meta's activity history, both scores over time.
- **Spot it:** Google auto-apply recommendations switched on. Changes in Google's change history or Meta's activity history made by recommendations. Optimization Score or Opportunity Score rising while verified ROAS falls.
- **Not a problem when:** the owner chose specific auto-applied types and they help on verified numbers.
- **Money a month:** none of its own. Changes made this way are named in every other finding they touch.
- **Do:** turn off auto-apply for budgets, bidding and match types.
- **Check after:** no unplanned changes in the change history at the next review.

## Not the ads: the website

### DT-30 The site converts worse, not the ads

- **Why it hurts:** cutting ads does not fix a site problem. It only cuts the traffic.
- **You need:** exports only. GA4 add-to-cart, checkout and purchase rates per source, this 30 days and the 30 before. Ad click costs for the same days.
- **Spot it:** GA4 add-to-cart, checkout or purchase rate down for most sources, organic and direct too, against the period before, while ad click costs hold steady. The store-wide rate alone is not enough.
- **Not a problem when:** one source only, or the store-wide rate fell because a low-converting source grew while most sources held. Then it is that source's traffic, see DT-11 or DT-22.
- **Money a month:** none of its own. It stops the money checks from blaming the ads.
- **Do:** tell the owner it is the site, the offer or stock, and point to the step where people drop.
- **Check after:** the same rates at the next review.

## Grading a change

Every move says what it expects. The next reviews grade it:

- Compare day 1 to 3 and day 4 to 14 after the change with the 7 days before, against the rest of the account as the baseline.
- Changes made by someone else (Meta's activity history, Google's change history), sales, holidays and season peaks are confounders. Name them, and grade "unclear" when they could explain the result.
- A miss is input. It becomes a proposed edit to the entry that suggested the move.
