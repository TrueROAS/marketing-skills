# Step 4. Account health, site and stock

As of 16 Dec 2026. 10 checks: 4 on how the account runs, 6 on what happens after the click. Read the conventions at the top of `trust-the-numbers.md` first.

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

## Site and stock

### DT-58 An ad loses the sale at one step

- **Why it hurts:** an ad can get cheap clicks, or plenty of clicks, and still lose the sale at one step: people scroll past its first seconds, leave the page without adding to cart, or stop at checkout. Its other numbers hide where.
- **You need:** exports only (Meta's own counts), better with orders per ad. Per running Meta ad, 30 days: CPM, link click rate (a video: 3-second plays ÷ impressions), adds to cart ÷ link clicks, purchases ÷ adds to cart.
- **Spot it:** an ad with 1% or more of the Meta spend, against the other ads of its kind in its own campaign: a step under two thirds of the others', with 15 events on each side and beyond chance. Read the steps together: 43% cheaper clicks and 43% fewer adds to cart leave the cost of an add to cart the same.
- **Not a problem when:** the ad brings back more than break-even and is within a third of the others. The store's orders hold under half of Meta's reported sales: fix tracking first (DT-24).
- **Money a month:** the sales it would add if the weak step matched the others, ÷ break-even ROAS, said as half to all of it. Cheap clicks that never shop: the ad's spend.
- **Do:** the step's own move: a new version of the ad (click or hook rate), its landing page (add to cart rate), the checkout (orders per add to cart), or the placement or the ad switched off (cheap clicks that never shop).
- **Check after:** the named step's rate on the new version or the fixed page, after 14 days.

### DT-30 The site converts worse, not the ads

- **Why it hurts:** cutting ads does not fix a site problem. It only cuts the traffic.
- **You need:** exports only. GA4 add-to-cart, checkout and purchase rates per source, this 30 days and the 30 before. Ad click costs for the same days.
- **Spot it:** GA4 add-to-cart, checkout or purchase rate down for most sources, organic and direct too, against the period before, while ad click costs hold steady. The store-wide rate alone is not enough.
- **Not a problem when:** one source only, or the store-wide rate fell because a low-converting source grew while most sources held. Then it is that source's traffic, see DT-11 or DT-22.
- **Money a month:** none of its own. It stops the money checks from blaming the ads.
- **Do:** tell the owner it is the site, the offer or stock, and point to the step where people drop.
- **Check after:** the same rates at the next review.

### DT-42 Ads lead to broken or slow pages

- **Why it hurts:** a click to a page that does not work is lost, and slow phone pages lose buyers before they load.
- **You need:** exports only. Google Ads, Ads, the policy column, for "Destination not working". The Landing pages report: clicks and Mobile-friendly click rate. Google's mobile speed score where the report still shows it, else PageSpeed Insights, for the landing pages with the most clicks.
- **Spot it:** an enabled ad with "Destination not working". A landing page with 10% or more of the clicks whose Mobile-friendly click rate is under 90%, whose mobile speed score is 4 of 10 or lower, or whose Largest Contentful Paint on phones is poor in PageSpeed Insights (over 4 seconds).
- **Not a problem when:** it is a deliberate pre-order or coming-soon page.
- **Money a month:** an ad Google still shows in part: its 30-day cost. A disapproved ad no longer spends, so it has no money, only lost sales.
- **Do:** point the ad at a working page, or pause it. Speed up the landing page with the most clicks.
- **Check after:** no ads with a broken destination within 7 days; the page's conversion rate at day 14.
- **Source:** Google's destination requirements, its landing pages report, and its page on Largest Contentful Paint (`sources.md`).

### DT-53 Best sellers sold out or about to run out

- **Why it hurts:** a product people still look for but cannot buy sells nothing until it is back. It costs a store with no ads as much as one with ads.
- **You need:** store data only. Shopify: orders with their line items for 60 days (Orders, Export). Stock per variant (Products, Inventory, Export), and whether it keeps selling at zero (the "Continue selling when out of stock" column of the product export: deny or continue). Who viewed each product page since its last sale (GA4, Pages and screens, active users).
- **Spot it:** sold out: every variant at 0, not set to keep selling, 10 units or more in 5 orders or more in 60 days, and 30 people or more viewed its page since its last sale. Running out: its stock ÷ the units it sold a day over the last 14 days is 7 days or less, and it was in 5 orders or more in the last 30 days.
- **Not a problem when:** it was taken off sale on purpose (then hide it), or it is made to order. A product that keeps selling at zero only ships late.
- **Money a month:** units a day before it ran out × the price paid × 30, said as 40% to 100% of that, because some buyers pick another product. After product costs: that ÷ break-even ROAS.
- **Do:** restock it, or take it out of the ads and off the homepage while it is out. Reorder one that runs out within a week.
- **Check after:** back in stock, and selling at its old pace within 14 days.
- **Source:** none outside the store's own numbers. Shopify's pages on the product and inventory exports (`sources.md`).
- **Seen in practice:** four sold-out products had been in about a fifth of a store's orders.

### DT-41 A product that is refunded far more than the rest

- **Why it hurts:** a product that comes back a lot keeps less money than its sales say, and the ads that sell it look better than they are.
- **You need:** store data only. Shopify: Analytics, the "Orders and reversals by product" report (or returned quantity in the sales reports), 60 days, with each product's orders and sales.
- **Spot it:** a product whose refunded share of its sales is 1.5 times the store's or more and at least 3 points above it, with 20 orders or more and 3 refunded orders or more.
- **Not a problem when:** the store prices returns in on purpose (sizes people try at home), or a faulty batch has already been fixed.
- **Money a month:** its sales a month × (its refunded share minus the store's), said as money handed back, not profit lost: a returned product can often be sold again.
- **Do:** judge the ads that sell it on net sales (refunds taken off). Read the return reasons, then fix the cause on the product page (size guide, photos, description).
- **Check after:** its refunded share 30 days after the fix.
- **Source:** Shopify's order reports (`sources.md`).
- **Seen in practice:** a check that judged refunds per campaign blamed a softball campaign for what softball gear does. Per product, the same numbers point at the product page instead.

### DT-63 Ads land on sold-out products

- **Why it hurts:** a paid visit to a product or a size nobody can buy cannot become that sale.
- **You need:** exports only. Paid visits per landing page, last 7 days, by platform (GA4: Landing page + query string, by session source and medium). Each platform's cost per click (spend ÷ link clicks). Stock per product and variant (Products, Inventory, Export).
- **Spot it:** paid visits to a product page whose every variant is sold out and not set to keep selling, to a link that picks a sold-out size (a `variant=` in the address), or to a product that was removed.
- **Not a problem when:** the page takes pre-orders or back-in-stock sign-ups on purpose.
- **Money a month:** the visits × the platform's cost per click × 30 ÷ 7, said as 40% to 100% of that, because some visitors buy another product.
- **Do:** point the ads to an in-stock page, or switch off the ads that link only there.
- **Check after:** no paid visits to sold-out pages within 7 days.
