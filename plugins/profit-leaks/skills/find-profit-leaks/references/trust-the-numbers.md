# Step 1. Trust the numbers

As of 16 Dec 2026. Run these 16 checks before any money check. A number one of them flags is never used to judge money; the hand-back names it first.

How every entry reads, in all three reference files:

- **On the store's orders** (also "verified"): sales counted from the store's own orders tied to an ad, a campaign or a channel. **The platform's count**: what Meta or Google reports. Where an entry needs orders per campaign or ad and the store has no attribution tool, use Shopify's "Sales attributed to marketing" report (or WooCommerce's order Origin) by UTM campaign, and label every figure "last-click count".
- **You need** opens with what the entry runs on: "Exports only", or "Orders per channel / campaign / ad".
- **Thresholds are starting values** from the authors' own reviews of real stores, not platform rules. Say so when you use one, and never invent a new one.
- **Money a month** is said with its period, as the most it can be, never as a forecast. Many trust checks have none of their own: they decide which numbers the money checks may use.
- **Cite the entry id** (such as DT-01) in every finding.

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

### DT-31 The purchase value sent to Google or Meta is wrong

- **Why it hurts:** ROAS and value bidding read each purchase's value. A fixed value, zero, the wrong currency or one purchase counted per click makes the platform's ROAS wrong and sends bidding after the wrong orders.
- **You need:** orders per channel. Google Ads, Goals, Conversions, the purchase action's settings (Value, Count). Per platform, the last 14 days: purchases and purchase value. The store's orders from that platform and their average value, same days.
- **Spot it:** Google's purchase action uses the same value for every conversion, or counts one conversion per click. Or, on either platform, the value per purchase (purchase value ÷ purchases) is under 0.67 or over 1.5 times the average of the store's orders from that platform, with 10 purchases and 10 orders or more.
- **Not a problem when:** the ads sell a cheaper or dearer mix than the store (compare with the orders from that platform, never the store's average), or the value sent is profit on purpose.
- **Money a month:** none of its own. Value bidding chases wrong numbers until it is fixed; name it before any finding that uses the platform's value.
- **Do:** send each order's real value, counted the same way as the store's sales, in one currency, and count purchases as "Every".
- **Check after:** value per purchase within 30% of the orders' average within 7 days.
- **Source:** Google's pages on conversion values and on counting options (`sources.md`).

### DT-32 Meta cannot match buyers to people

- **Why it hurts:** Meta only credits and learns from purchases it can tie to a person. Thin customer details on the purchase event mean fewer matched sales and a higher cost per sale.
- **You need:** exports only. Events Manager, the store's dataset, the Purchase event, Event match quality.
- **Spot it:** Purchase event match quality under 6.0 of 10.
- **Not a problem when:** only page views score low.
- **Money a month:** none that the store's numbers can count. Meta says better matching "can result in better ad performance and lower cost per action"; say it as Meta's words, with no amount.
- **Do:** send hashed email, phone and external id, the browser ids (fbp, fbc), IP address and user agent with every purchase, through the Conversions API.
- **Check after:** Purchase match quality at 6.0 or more within 7 days.
- **Source:** Meta's page on event match quality (`sources.md`).

### DT-54 Visits from ads whose cost nobody counts

- **Why it hurts:** the visits those ads bring are in the store's numbers, but not what they cost, so nobody can say whether they pay back, and every other check misses them.
- **You need:** exports only. 30 days of visits with the full address of their first page (GA4: Landing page + query string, with Sessions), and the list of ad accounts the review has.
- **Spot it:** count each visit for the platform whose click id its first page carries, by the parameter's exact name: `gclid`, `gbraid`, `wbraid` or `gad_source` (Google), `msclkid` (Microsoft), `ttclid` (TikTok), `ScCid` (Snapchat), `epik` (Pinterest), `aleid` (AppLovin), and `fbclid` only with a paid tag (a `utm_medium` that says paid), because a click on a post that is not an ad carries `fbclid` too. Flag a platform with no ad account in the review that brings 15% or more of all visits and 300 visits or more in 30 days. Match parameter names exactly: an email tool's `_spkscid` is not Snapchat's `ScCid`.
- **Not a problem when:** the clicks come from someone else's ads, such as an affiliate's own Google ads, which carry a click id too.
- **Money a month:** none: the spend is the missing number. Ask for the account.
- **Do:** get that ad account into the review and into the store's reporting.
- **Check after:** the platform's spend shows next to its visits at the next review.
- **Seen in practice:** about half the stores checked got a sixth or more of their visits from ads on a platform nobody reported on.

### DT-55 Google brand ads credited with returning customers' sales

- **Why it hurts:** people who search for the store's name have mostly decided already, but Google counts their sales as its own. Google's account looks strong because of its brand campaigns, and budgets that follow Google's number rate them too high.
- **You need:** orders per campaign, with new or returning customer per order (Shopify reports split by customer type). Google brand campaigns, 30 days: spend and conversion value. A brand campaign is one whose name says brand ("non brand" and "brand excluded" left out), or where 60% or more of the clicks searched the store's name.
- **Spot it:** 30 orders or more on the brand campaigns, brand spend at least 1% of the store's 30-day ad spend, and returning customers' sales plus Google's value that is not in the store's orders at least 30% of Google's brand value. A store whose orders carry no new or returning mark gets no verdict: every sale would look like a returning customer's.
- **Not a problem when:** competitors bid on the name and the brand ads defend it. The test below shows it.
- **Money a month:** up to the returning customers' share of the brand spend, said as "up to": it is saved only if the test shows they buy anyway.
- **Do:** judge Google without the brand campaigns. Then turn the brand ads off in one country or region for 14 days and compare its sales with the rest.
- **Check after:** the test region's total sales against the others' over the 14 days.
- **Source:** studies on brand search ads (Blake, Nosko and Tadelis 2015; Simonov, Nosko and Rao 2018; `sources.md`).
- **Seen in practice:** a large store's Google brand ads were credited with sales of which about a third came from returning customers and a tenth were not in the store's orders.

### DT-56 Meta gets incomplete purchase data

- **Why it hurts:** Meta's bidding learns from the purchases it is told about. Browser-only purchases miss the ones a browser blocks. A server setup that forwards the checkout browser's event often arrives without the ad click, so a purchase after a click on an earlier visit, or inside Instagram, reaches Meta with no ad tied to it.
- **You need:** exports only. Events Manager, the pixel with the most purchases, the Purchase event, last 7 days: events by source (browser or server), event match quality, and the share of purchases that carry the click id (fbc) in the match quality details.
- **Spot it:** 30 Purchase events or more in 7 days, and either under 10% from a server, or 10% or more from a server with match quality of 6 or more and the click id on under 60% of purchases.
- **Not a problem when:** match quality is low: that is DT-32, fix it first.
- **Money a month:** none that can be counted before the fix. Do not promise a lift: vendor figures are not the store's numbers.
- **Do:** send every purchase from the server, with the click id and the buyer's details, for 14 days.
- **Check after:** Events Manager: matched purchases and the click id share, against today's.
- **Seen in practice:** a store with match quality above 9 still had the ad click on under half of its purchases.

### DT-57 Ads paid to reach past buyers

- **Why it hurts:** returning customers buy most easily, so Meta's delivery finds them first and the ads take the credit. Many would have bought anyway, and the budget reaches fewer new customers.
- **You need:** orders per campaign, with new or returning customer per order. Meta campaigns meant to sell, outside retargeting (by name: retargeting, remarketing), 30 days.
- **Spot it:** 50 orders or more from those campaigns, and 35% or more of them from people who bought before. A store whose orders carry no new or returning mark gets no verdict.
- **Not a problem when:** a campaign is meant for past buyers. Retargeting is counted apart.
- **Money a month:** up to that share of those campaigns' spend, said as "up to": it is saved only if the test shows they buy anyway.
- **Do:** in one country, for 14 days, leave buyers of the last 180 days out of the campaigns meant for new customers, with a customer list exclusion. Meta's existing customer budget cap for Advantage+ sales campaigns is no longer available; Meta says to do the same by hand (one ad set aimed at existing customers with a spending limit, one that excludes them).
- **Check after:** new customers and total sales in the test country against the others.
- **Source:** Meta's page on the existing customer budget cap, which says it was removed (`sources.md`).
- **Seen in practice:** close to half of the orders from one store's Meta campaigns outside retargeting came from people who had bought before.
