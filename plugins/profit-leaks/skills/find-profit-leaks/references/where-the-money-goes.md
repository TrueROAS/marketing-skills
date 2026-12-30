# Steps 2 and 3. Where the money goes

As of 16 Dec 2026. 27 checks: campaigns, Google settings and products, single ads, and the splits (placement, country, device, age and gender on Meta and Google, region). Read the conventions at the top of `trust-the-numbers.md` first. Every chance test and money sum here can be done with `scripts/leak_math.py`.

## Campaigns

### DT-10 One account or campaign drags blended ROAS down

- **Why it hurts:** a big share of spend at a low verified ROAS hides the fact that the rest of the account works.
- **You need:** orders per campaign. Per ad account and campaign, 30 days: spend and sales on the store's orders. The break-even ROAS.
- **Spot it:** per ad account and per campaign: share of spend, verified ROAS, and the store's blended ROAS with and without it. Flag when its share of spend is above 20% and its verified ROAS is below half of the rest, or below the store's goal or break-even.
- **Not a problem when:** it is deliberate prospecting that shows up as an earlier touch on orders credited to other channels. Show that before calling it a loser.
- **Money a month:** for the part under break-even, spend minus sales on the orders ÷ break-even ROAS.
- **Do:** find the cause with DT-11, DT-12 and DT-13, then cut it back or restructure it, one step at a time.
- **Check after:** blended ROAS at day 7 and day 14 against the period before, with the rest of the account as the baseline.
- **Seen in practice:** one of several Meta accounts held most of the Meta spend at a small fraction of the verified ROAS of the others.

### DT-43 A campaign far under break-even

- **Why it hurts:** it brings back less than half of what it costs after product costs, so it loses money on every order it sells.
- **You need:** orders per campaign. Per campaign, the last 30 full days: spend and the platform's purchase value. The store's orders per campaign. The break-even ROAS.
- **Spot it:** a sales campaign that spent on 14 days or more, where sales on the store's orders ÷ spend is under half of break-even ROAS. At break-even it should have brought at least 5 orders (spend × break-even ROAS ÷ average order), and it brought fewer than that number minus 2 × its square root.
- **Both counts:** when the store sees under half of what the platform reports for it, it must be under half of break-even on the platform's count too. If not, it is a tracking gap (DT-24), not a loser.
- **Not a problem when:** it is meant for reach, or for people who buy later.
- **Money a month:** spend minus sales on the orders ÷ break-even ROAS. The most a pause saves, and only if total sales hold.
- **Do:** pause it for 14 days as a test. Leave the rest of the channel alone. Never start inside, or just before, a sale or holiday.
- **Check after:** the store's total sales against its normal for each weekday over the last 8 weeks. Sales hold: keep it off. Sales drop: turn it back on, it helped more than its numbers show. A sale fell inside: run 14 more days.
- **Source:** study: in 15 experiments at Facebook, reading the numbers often gave a different answer than the experiment (Gordon and others, Marketing Science 2019). That is why this is a test, not a cut.

### DT-27 Spend with no sales

- **Why it hurts:** money keeps going to a campaign, ad set or ad that brought no orders, often for weeks, because the platform's own number looks fine.
- **You need:** orders per ad. Per campaign, ad set and ad, 30 days: spend. The store's orders per ad (the ads' links carry `utm_content={{ad.id}}`). The average order and the break-even ROAS.
- **Spot it:** spend of at least 3 × average order ÷ break-even ROAS, and sales on the orders of 0, or under a third of break-even. At that spend, something that truly breaks even shows no order only 1 time in 20. Count the orders no ad can be found for as its own: still under a third, name it and say "at most". Judge a whole campaign only when every ad that spent in it is running and at least 7 days old; else go down to the ad set, else the ad.
- **Not a problem when:** the ad links to another site, the goal is not sales, it started under 7 days ago, or the whole account has under 3 orders tied to ads (then it is tracking, not the ads). A whole group of campaigns at exactly 0 usually means the links go somewhere the store's tracking cannot see.
- **Money a month:** its spend minus its sales on the orders ÷ break-even ROAS.
- **Do:** pause it, and move the money to the campaign with the best return at or over break-even.
- **Check after:** the account's return on the store's orders at day 7 and day 14.
- **Source:** none outside the store's own numbers. The 1 in 20 is arithmetic: the chance of no order when 3 were due.
- **Seen in practice:** a store kept paying for campaigns with no sales for a month, while two other campaigns ran well over break-even.

### DT-52 A campaign that does not pay back, even later

- **Why it hurts:** a campaign under break-even loses money on what it sells. That is fine only when its new customers buy again and pay it back, and the store can wait for that money.
- **You need:** orders per campaign, with new or returning customer per order. Per campaign, 30 days and each of the last 4 weeks: spend, sales on the orders and in the platform's count, new customers. What new customers buy again by month since their first order (Shopify: Customer cohort analysis).
- **Spot it:** a running sales campaign with 15 orders or more in 30 days, a tenth or more under break-even on the orders and on the platform's count, and under break-even on both in 3 of the last 4 weeks. Then split what a new customer costs (spend ÷ new customers) into three parts: paid back now (what its orders leave after product costs: sales ÷ break-even ROAS), paid back later (what new customers buy again, read at the furthest month that at least a fifth of them have lived through in full, and never from under 30 customers), and not paid back.
- **Not a problem when:** the break-even is not the store's real one (ask first). The platform reports more than twice the sales the orders show: then nobody can tell, so leave it out and say so. Its bidding changed inside the 30 days: wait until all 30 days are on the new setting. Its budget came down a fifth or more in the last 14 days: that is the step, so wait two weeks.
- **Money a month:** the part not paid back. Say what is paid back later as an estimate from the store's own history.
- **Do:** one step on the campaign with the most not paid back, on the lever that fits how it bids. Target ROAS: up about a fifth. A target cost per sale: down a fifth. No target (Maximize conversions or conversion value; Meta's highest volume or highest value): the daily budget down a fifth. Meta's ROAS goal up, or its cost per result goal or bid cap down, by 5 to 10% (Meta names that step for lowering a ROAS goal; using it to raise one is our reading). Then change nothing else for 14 days.
- **Check after:** at day 14 its return on the orders. Take the next step only while it is still under break-even.
- **Source:** Google's and Meta's pages on bidding to a target (`sources.md`). A target is what the platform aims at in its own count, so the finding starts from what the campaign brought back, never from its target.

### DT-13 Spend ramped faster than results

- **Why it hurts:** the extra money buys far less than the money before it, so blended ROAS sinks while total sales barely move.
- **You need:** orders per campaign, or the store's total sales. Weekly spend and sales of the account or campaign, the last 8 weeks.
- **Spot it:** weekly spend of an account or campaign up more than 50% against four weeks before, and marginal ROAS (extra verified sales divided by extra spend) below the goal.
- **Not a problem when:** a planned sale or launch, with the owner's goal set for it.
- **Money a month:** when marginal ROAS is under break-even, extra spend × (1 minus marginal ROAS ÷ break-even ROAS): what the added money lost.
- **Do:** step back to the last spend level where marginal ROAS was above the goal, then grow in steps of 20% or less.
- **Check after:** marginal ROAS for the next two weeks.
- **Seen in practice:** an account went from a small part of its current weekly spend to all of it within a few weeks.

### DT-15 Winners get too little money, losers keep running

- **Why it hurts:** the account's best ads are capped while money keeps going to ads that lose on verified numbers.
- **You need:** orders per ad set. Per ad set, 30 days: spend and sales on the orders.
- **Spot it:** verified ROAS above 3 on less than 15% of spend. Verified ROAS below 1 with real spend.
- **Not a problem when:** the winner has too few orders to trust (fewer than about 10 in the window).
- **Money a month:** none promised. The loser's loss is its spend minus its sales on the orders ÷ break-even ROAS; the winner's gain is a test.
- **Do:** move budget from the loser's ad set to the winner's, one step at a time.
- **Check after:** verified ROAS of the moved money at day 7.

### DT-14 Ads spend on people who would buy anyway

- **Why it hurts:** existing customers and brand searchers buy without ads. Credit for them makes campaigns look profitable while new-customer growth stalls.
- **You need:** orders per campaign, with new or returning customer per order. Performance Max search terms.
- **Spot it:** new-customer share of verified sales per campaign far below the store's average, especially Advantage+, retargeting, brand search and Performance Max. Brand terms in Performance Max search terms.
- **Not a problem when:** the campaign is meant for repeat buyers and its goal says so.
- **Money a month:** up to the returning customers' share of its spend, said as "up to": it is saved only if a test shows they buy anyway.
- **Do:** judge it on new-customer ROAS. Exclude existing customers or brand terms where the platform allows it.
- **Check after:** new-customer ROAS and the new-customer share at day 14.

### DT-45 Cheap new customers with room

- **Why it hurts:** the campaign whose new customers bring back the most for every 1 spent is where the next money works hardest. When its budget is the limit, that money is left on the table.
- **You need:** orders per campaign, with new or returning customer per order. Per campaign, 30 days: spend and new customers' first-order sales. Google: Search lost IS (budget).
- **Spot it:** 30 new-customer orders or more in the campaign and 30 in the rest of the same platform; its new customers' first orders bring back 1.25 times or more what the rest's do for every 1 spent; its return is at or over break-even; and it has room: on Google, Search lost IS (budget) of 10% or more, on Meta under half of the Meta spend.
- **Not a problem when:** it is small because its audience is small (retargeting, brand).
- **Money a month:** none promised. Say the extra spend it needs, and half to all of 20% more new customers.
- **Do:** raise its budget by 20% and change nothing else for 14 days.
- **Check after:** at day 14, its new customers still bring back more for every 1 spent than the other campaigns'.
- **Source:** Google's page on impression share: lost IS (budget) measures what the budget cut off. It does not prove that more budget pays.
- **Seen in practice:** a campaign won new customers at two thirds of the others' cost, but they bought less, so they brought back less for every 1 spent. A cheap new customer who buys little is not a better one.

### DT-49 What the next dollar brings back

- **Why it hurts:** a campaign's average return says little about the next dollar. A budget set by the average either leaves money unspent or buys sales for more than they bring in.
- **You need:** orders per campaign. A running Google campaign with a return target, its Target ROAS simulator, and 30 days of spend and sales on the orders.
- **Spot it:** the campaign is not limited by budget, has 100 orders or more in 30 days and a simulation from the last 14 days. Take the nearest simulated target 5% to 25% away that moves the spend by 2% or more. What the next dollar brings back = (the simulation's % more sales ÷ its % more spend) × the campaign's return on the orders. Use only the simulation's shape, never its sales in money. Spend more: the next dollar brings back 1.25 × break-even or more, 6 in 10 of the campaign's orders come from new customers, and it is not a campaign on the store's own name. Spend less: the last dollars, from the next higher target to today's, bring back under 0.8 × break-even.
- **Not a problem when:** the owner holds it back on purpose (stock, the margin on those products, a season ending). A simulated week with a sale or holiday in it never makes a "spend more".
- **Money a month:** none promised. The same percentages of the campaign's own 30 days give the added spend and added sales, said as an estimate.
- **Do:** spend more: lower the target to Google's next simulated one for 14 days, with room in the daily budget. Spend less: raise it to the next higher one.
- **Check after:** at day 14, the added sales on the orders ÷ the added spend. Keep the step if it beat break-even.
- **Source:** Google's page on bid and target simulators (`sources.md`). Meta publishes no such forecast, so this check is Google only.
- **Seen in practice:** a campaign that averaged over 4 brought back about 2.3 for the next dollar, against a break-even of about 2.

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

## Google settings and products

### DT-33 Searches that cost money and never sell

- **Why it hurts:** broad keywords match unrelated searches. Each one costs little; together they add up.
- **You need:** exports only. Google Ads, Search terms, 30 days, the Search campaigns not on the store's name: clicks, cost, conversions per term, and each campaign's cost per conversion.
- **Spot it:** a search term with 20 clicks or more, no conversion, and a cost over 2 times its campaign's cost per conversion (the account's, when the campaign has none). Skip when the account had no conversion.
- **Not a problem when:** the term has under 20 clicks, or it searches the store's own name.
- **Money a month:** the terms' cost in the 30 days. Never add up the listed terms and call it the campaign's spend: Google leaves out terms few people searched.
- **Do:** add the terms as negative keywords, or to a shared negative list.
- **Check after:** the terms' spend at 0, and the campaign's cost per conversion at day 14.
- **Source:** Google's page on the search terms report (`sources.md`).
- **Seen in practice:** the listed searches held about three fifths of a brand campaign's spend; the rest was in searches the report does not list.

### DT-34 Shopping products that get clicks and never sell

- **Why it hurts:** in Shopping and Performance Max a few products often take many clicks without selling, and these campaigns carry most of a store's Google spend.
- **You need:** exports only, plus the store's orders by product. Google Ads, Products, 30 days: clicks, cost and conversions per item. The store's orders by product for the same days.
- **Spot it:** add all sizes and colours of one product in one campaign together. Flag a product with no conversion, a cost over 3 times the campaign's cost per conversion (at that spend 3 sales were due, so none is under 1 in 20 by chance), and no order for any of its sizes in the store.
- **Not a problem when:** the orders after those clicks bought other products. Never add up the spend on every size without a sale and call it waste: sizes with few clicks pay back as a group, and at a usual sales rate a product needs many clicks before "no sale" means more than chance.
- **Money a month:** the product's cost in the 30 days.
- **Do:** exclude the product, or put it in its own product group with a lower bid.
- **Check after:** the campaign's return on the store's orders at day 14.
- **Source:** Google's page on product groups (`sources.md`).
- **Seen in practice:** a store with tens of thousands of sizes spent over half of its Shopping money on sizes with no sale of their own, yet products with few clicks returned about as much as the big ones. Five products were beyond chance.

### DT-35 Search ads on partner sites

- **Why it hurts:** a new Search campaign also runs on Google's partner sites, switched on by default. Those clicks often sell worse, hidden in the campaign's total.
- **You need:** exports only. Google Ads, Campaigns, last 30 days, Segment, Network (with search partners): cost, conversions, conversion value.
- **Spot it:** a Search campaign where partners (or Display) hold 10% or more of its cost, at 1.5 times or more Google Search's cost per conversion. At Search's cost it should have had at least 5 conversions, and it had fewer than that number minus 2 × its square root.
- **Not a problem when:** what comes back for every 1 spent is the same or better: bigger orders can make up for a dearer conversion.
- **Money a month:** partner cost × (Search's return minus the partners' return) ÷ break-even ROAS. In Google's count, and the most, not a forecast.
- **Do:** in the campaign's settings, under Networks, untick "Include Google search partners" (and the Display Network).
- **Check after:** the campaign's cost per conversion and its return on the store's orders at day 14.
- **Source:** Google says: "When you create a campaign for the Search Network, search partners are included by default. You can opt out" (`sources.md`).

### DT-36 Google shows ads outside the countries the store ships to

- **Why it hurts:** Google's default location option also reaches people who are only interested in the area. A store that ships to a few countries pays for clicks that cannot buy.
- **You need:** exports only. Each campaign's location options, Google's report of where people were when they saw the ads, 30 days of cost, and the countries the store ships to (Shopify: Settings, Shipping and delivery).
- **Spot it:** a campaign set to "Presence or interest", with 5% or more of its cost from people outside its own locations, in countries the store does not ship to.
- **Not a problem when:** the store ships worldwide, or the share is under 2%.
- **Money a month:** that cost.
- **Do:** switch the location option to "Presence: people in or regularly in your included locations".
- **Check after:** spend outside the shipping countries under 2% at day 14.
- **Source:** Google's page on location options (`sources.md`).

### DT-37 Performance Max sends clicks to pages that do not sell

- **Why it hurts:** with Final URL expansion on, Performance Max picks landing pages itself, including blog, policy and contact pages.
- **You need:** exports only. The Performance Max campaign's Final URL expansion setting and its landing pages report, 30 days of clicks.
- **Spot it:** more than 10% of the campaign's clicks (30 or more) go to pages where nobody can buy: blogs, policies, account pages and the usual information pages (contact, about, FAQ, shipping, returns). Anything else may sell: a sale page, search results, a product at the root.
- **Not a problem when:** those pages convert at the campaign's average.
- **Money a month:** the campaign's cost × those pages' share of its clicks.
- **Do:** add the non-shop pages as URL exclusions, or turn Final URL expansion off.
- **Check after:** under 5% of clicks to non-shop pages at day 14.
- **Source:** Google's page on Final URL expansion (`sources.md`).

### DT-38 Best sellers Google will not show

- **Why it hurts:** a product held back by Google gets no Shopping ads, and it is often one that sells most.
- **You need:** exports only, plus the store's sales by product. The store's products by sales, 30 days. Google's product diagnostics: each product's status and reason. Google's Shopping clicks by item, 30 days.
- **Spot it:** a product among the store's top 20 by sales (or within a tenth of number 20's sales), with at least half a percent of product sales, none of whose in-stock items Google shows fully. Leave out sold-out sizes, gift cards, vouchers, subscriptions, and products with more than half their items sold out. A product that got Shopping clicks under another id (a second feed, or the SKU as id) is advertised: leave it out.
- **Not a problem when:** it is left out on purpose, or sold out, or the store runs no Shopping or Performance Max campaign.
- **Money a month:** none promised. What the products sold in 30 days is the stake.
- **Do:** fix the reason Google names (price, id, image, policy). When the reason is that no campaign advertises it, and it was not left out on purpose, add it to a Shopping or Performance Max campaign.
- **Check after:** it can show within 3 days, and has impressions within 7.
- **Source:** Google's page on product diagnostics (`sources.md`).
- **Seen in practice:** 7 of a store's 10 top sellers were in no Shopping campaign, and none got more than 1 Shopping click in 30 days. A hard line at number 20 makes a finding come and go between days, which is why the band of a tenth is there.

## Single ads

### DT-61 What to do with each ad

- **Why it hurts:** several checks say several things about one ad (what it brings back, fatigue, where it loses the sale, credit). The owner needs one word per ad.
- **You need:** orders per ad. Every running Meta ad with spend in 30 days, with the results of DT-21, DT-58 and DT-59.
- **Spot it:** one word per ad, the first that fits, in this order. **Wait** when it spent under 3 average orders ÷ break-even ROAS with under 3 orders, or when views carry it (DT-59). **Make a new creative** when people are tired of it (DT-21). **Scale** when it is a tenth or more over break-even on the orders and over it in Meta's count, from 15 orders. **Switch off** when it is a tenth or more under on the orders and under in Meta's count, not undercounted (DT-59), with another ad running in its ad set; alone, it gets Make a new creative. **Make a new creative** when it loses the sale at one step (DT-58). **Wait** when the two counts disagree. **Make a new creative** around break-even. An ad to scale that has a duplicate in another ad set bringing back more gets **Move budget to its duplicate**. Every Wait says until when.
- **Not a problem when:** fewer than 3 ads run.
- **Money a month:** what the ads to switch off lose after product costs (spend minus sales ÷ break-even ROAS). For the ads to scale, say what 20% more budget costs a month.
- **Do:** each word's own step. Scale: 20% more budget on its ad set.
- **Check after:** the named ads at day 14.
- **Note:** say "duplicate", as Meta's own button does. Readers took "copy" for the ad's text.

### DT-47 An ad clicked far less than its peers

- **Why it hurts:** an ad few people click uses up views the store's better ads could have had.
- **You need:** orders per ad. Running Meta ads, the last 4 weeks: impressions, link click rate, format, campaign and ad set. Orders per ad.
- **Spot it:** inside one campaign and like with like (same format): an ad with 5,000 impressions or more whose click rate is under 0.6 times the other running ads of its format there (3 or more, with 20,000 impressions together), beyond chance, with 15 orders or more on the ad and 15 on the others, and its sales for the same spend not above theirs.
- **Not a problem when:** it sells well for its spend in spite of few clicks. Never hold it against ads in another campaign.
- **Money a month:** none of its own. What it spent is the stake.
- **Do:** switch it off when another running ad is left in its ad set; else replace it.
- **Check after:** the ad set's click rate at day 14.
- **Seen in practice:** three video ads looked weak against videos in another campaign. Inside their own campaign they were not, and they had 1 to 4 orders each.

### DT-59 An ad worth more than its credit

- **Why it hurts:** Meta spends where its own count sees sales, and owners read Ads Manager. An ad whose sales Meta misses, or that sells by being seen rather than clicked, looks like a loser and gets cut or starved.
- **You need:** orders per ad. Per running Meta ad, 30 days: purchases and value with 7-day click and 1-day view apart (Compare attribution settings), and orders per ad.
- **Spot it:** two kinds. **Meta undercounts it:** 15 orders or more, over break-even on the orders and under it in Meta's count, Meta's value under half of the ad's sales on the orders, and under half the share Meta sees of the store's other ads (so it is this ad, not the account's tracking). **Views carry it:** 15 Meta purchases or more, at least half of them after a view, not in a retargeting campaign or ad set, under break-even on the orders and on clicks alone, over it only with the views.
- **Not a problem when:** both counts put it on the same side of break-even: there is nothing to decide differently.
- **Money a month:** none promised.
- **Do:** Meta undercounts it: keep it on, judge it on the orders, raise its ad set's budget by 20% while it stays over break-even, and send purchases with the click id (DT-56). Views carry it: keep it on, and test it with Meta's A/B test, its ad set with and without it for 14 days, judged on the store's total sales. View credit is inflated by people who would buy anyway (DT-03), which is why this kind gets a test, never a budget.
- **Check after:** Meta undercounts it: the ad's orders at day 14. Views carry it: the test's result.
- **Source:** Meta's page on A/B testing (`sources.md`).
- **Note:** an ad found here is never switched off by DT-27, DT-47 or DT-61.

### DT-48 What the best ads have in common

- **Why it hurts:** not knowing why the best ads work means the next ads are guesses.
- **You need:** orders per ad. Per ad, 30 days: spend and sales, its format, a video's length, and what it shows (DT-50).
- **Spot it:** a kind with 5 ads or more and 15% of spend that brings 20% more sales for the same spend than 5 or more other ads, in both halves of the 30 days, and still with its best ad left out.
- **Not a problem when:** the kinds ran in different campaigns with different goals, so the comparison is not like with like.
- **Money a month:** none. It is a pattern, not proof.
- **Do:** make the next two ads that kind and run them beside the current ones.
- **Check after:** the new ads against the old at day 14, each with 15 orders.

### DT-50 What the ads show, and what none shows

- **Why it hurts:** a store rarely has a list of what its ads already say. Without one, the next ad repeats the last, and common ways to earn trust stay untried.
- **You need:** exports only. Every running ad with spend: its picture or video, and its text.
- **Spot it:** ask four yes or no questions of each ad: does it show a customer review, a guarantee or trial, a comparison with another product, a person? Call a thing missing only when every ad is a sure no; when unsure, look again closer (a five-star quote can sit small in a corner). Count from 5 different ads: one text on several pictures, or one picture with the same words, counts once. Leave out catalog ads, whose picture comes from the product feed.
- **Not a problem when:** the store has nothing to show of that kind (no guarantee, no reviews yet).
- **Money a month:** none. It is a count, not a comparison with sales.
- **Do:** nothing yet. Try one ad with the missing thing, if the store has it, judged when both ads have 15 orders, on both counts.
- **Check after:** nothing promised. Whether a kind sells better is DT-48's question.

### DT-60 Who the ads speak to

- **Why it hurts:** people who already know products like yours answer a direct opening; people who do not know they have the problem scroll past it. Ads that all open one way reach one kind of reader.
- **You need:** exports only. The same ads: the words on the picture, the headline and the first sentence, or a video's first 5 seconds.
- **Spot it:** put each ad's opening in one of the six leads of Great Leads (Michael Masterson and John Forde): an offer (people ready to buy), a promise (people who know products like yours), a problem or a secret (people who know the problem, not the fix), a bold claim or a story (people who do not know the problem yet). Name a kind of reader no ad speaks to, called missing only when every ad's opening is clear; or one side holding 80% of the spend. Count from 5 different ads.
- **Not a problem when:** the store sells only to people who already know it, such as a refill product or a brand with its own demand.
- **Money a month:** none. It is a count.
- **Do:** one ad for the missing reader, judged when both ads have 15 orders, on both counts.
- **Check after:** nothing promised.
- **Source:** Masterson and Forde, Great Leads (2011).

## The splits: placement, country, device, age and gender, region

A gap in a breakdown is not a leak until it passes three tests: it is beyond chance, it holds inside the campaigns that carry the money, and moving the money would plausibly earn more. Most gaps fail the third test, so say so.

**You need:** Meta, the last 30 full days, per placement, country, region, device, age and gender: spend, purchases, purchase value. The same per campaign (Breakdown on the Campaigns tab). Google, the same 30 days: cost, conversions and conversion value per device (Campaigns, Segment, Device) and per age and gender (Audiences, Demographics), per campaign. Sales on the store's orders per campaign. The break-even ROAS. For regions, the store's orders with the delivery post code.

**Google's splits cover only part of its spend.** Google reports age and gender for some campaign types and not others, so first say what share of the Google spend the rows cover, and never call that part "your Google spend". Never add a campaign on the store's own name to a general one before comparing groups: read every Google split inside each campaign first (rule 2 in `SKILL.md`).

**Size every group** that holds at least 5% of the spend and has at least 15 purchases on each side (the group and the rest):

1. **Return on the store's orders (math).** Group value × (the campaign's sales on the orders ÷ Meta's value for that campaign), added over campaigns, divided by the group's spend. An order does not say where its ad was shown, so this is an estimate per group, never counted orders. With one campaign holding most of the money it is Meta's ratio times one number, and the ranking does not change.
2. **Beyond chance (math).** Expected purchases = group spend × rest purchases ÷ rest spend. A count further off than about 2 × the square root of the expected count is beyond chance, under 1 in 20. A ROAS gap that comes from bigger baskets, not cheaper purchases, cannot be tested from totals this way; say so.
3. **The campaign check.** Read the same split per campaign. If the gap is not there inside the campaigns that carry most of the money, it was a gap between campaigns, not a leak in the group.
4. **The ceiling a month (math).** Money moved = the smaller of the group's spend and the rest's. Ceiling = money moved × the gap in return on the orders ÷ break-even ROAS. It assumes the moved money earns the other side's average. It will not, so it is the most, not a forecast. Leave out anything under 1% of spend.

**Shrink the ceiling honestly**, with every split:

- **The breakdown effect (Meta says).** The delivery system puts each next unit of budget where the next result is cheapest, so a part with a higher average cost can still be the right place for it.
- **Placements (Meta says).** "In an experiment, ad sets using Advantage+ placements delivered an 11.7% lower cost per action (CPA) on average compared to ad sets using manual placement settings." Letting up to 5% of the budget reach excluded placements gave "7.7% lower cost per result on average". Never recommend leaving a placement out on a gap alone.
- **Countries, devices, ages and genders (our reading).** The same reasoning holds inside one ad set, but Meta's page names placements, ad sets and ads only. A country can still be a real leak when its profit per order differs (shipping, returns, taxes): the platform cannot see that.
- **No forecast per audience (seen in practice, 16 Dec 2026).** Meta's delivery estimate returns audience size only, no spend-to-purchase curve.

### DT-25 A placement costs more than it brings

- **Why it hurts:** Meta spreads one budget over Feed, Reels, Stories and other placements. A placement that sells far worse keeps taking its share unless someone looks.
- **You need:** exports only, plus orders per campaign for the return on orders. As above, by placement.
- **Spot it:** a placement with 10% of spend or more whose cost per purchase is 1.5 times the rest's or more (every other placement together, so a big placement does not set its own bar), or one with 5% or more and no purchase when 5 were due; beyond chance, through the campaign check, and not bringing back more for every 1 spent than the rest.
- **Not a problem when:** the account has under about 20 purchases in the window, or the placement is a small test.
- **Money a month:** the ceiling above.
- **Do:** nothing on the gap alone. A fact, with the one test that would prove it: leave the placement out for 14 days and judge the whole account's return on the orders, never the placement's own. For Sales campaigns Meta keeps placement exclusions at account level now; a placement value rule is the softer test.
- **Check after:** the account's cost per purchase and return on the orders at day 14.
- **Seen in practice:** a fashion store's Meta budget sat about two thirds on Facebook Feed at a far lower return than Reels. The ceiling was still smaller than what two losing ads cost the same store.

### DT-26 A country costs more than it brings

- **Why it hurts:** an ad set aimed at several countries spends where clicks are cheap, not where buyers are, so a country with spend and few orders drains the budget quietly.
- **You need:** exports only, plus orders per campaign. As above, by country.
- **Spot it:** the same rule as DT-25, by country.
- **Not a problem when:** the country is a deliberate launch, under 5% of spend, or Meta's unknown location, which nobody can exclude.
- **Money a month:** the ceiling above. Add the profit per order that differs by country (shipping, returns, taxes) when the store knows it.
- **Do:** nothing on the gap alone. The test: give the country its own ad set and budget, 14 days, judged on the whole account.
- **Check after:** the return on the orders of the remaining spend at day 14.

### DT-39 A device costs more than it brings

- **Why it hurts:** one budget covers phones, computers and tablets. A device that sells far worse keeps its share.
- **You need:** exports only, plus orders per campaign. As above, by device. Meta: Breakdown, By delivery, Impression device. Google: Segment, Device, per campaign.
- **Spot it:** the same rule as DT-25, by device, on each platform apart. On Google, judge by conversion value for every 1 spent, inside each campaign, with 15 conversions on each side; a device whose conversions cost more but whose orders are bigger can bring back more.
- **Not a problem when:** people browse on one device and buy on another. Check the store's orders by device first.
- **Money a month:** the ceiling above.
- **Do:** nothing on the gap alone. A fact, with the test that would prove it. Google: under Target ROAS, Target CPA and the other automated bid strategies, Google uses only a device setting of minus 100%, so the test is a campaign experiment with the device left out for 14 days, judged on the whole campaign's return on the orders. Meta: as DT-25.
- **Check after:** the return on the orders at day 14.
- **Source:** Google's page on bid adjustments (`sources.md`).
- **Seen in practice:** a check that read only the campaigns outside Performance Max told a store to switch off the device whose conversions cost twice as much. That device's orders were three times as large.

### DT-40 An age group or gender costs more than it brings

- **Why it hurts:** some age groups click cheaply and buy little, and keep a share of the spend.
- **You need:** exports only, plus orders per campaign. As above, by age, by gender, and on Meta by age with gender. Google: Audiences, Demographics, per campaign.
- **Spot it:** the same rule as DT-25, by age group and by gender, on each platform apart. On Google, only inside one campaign at a time, with 15 conversions on each side, and say what share of the Google spend the rows cover.
- **Not a problem when:** the group's bigger orders make up for the cost per purchase. Compare what comes back, not only what a purchase costs.
- **Money a month:** the ceiling above.
- **Do:** nothing on the gap alone. The test: on Google, a campaign experiment with the group left out for 14 days, judged on the whole campaign's return on the orders; on Meta, as DT-25.
- **Check after:** cost per purchase and the return on the orders at day 14.
- **Seen in practice:** men returned more than women on one Meta account, from bigger orders at the same cost per purchase. Women held most of the spend, so leaving them out would have topped the list of gains on paper. On Google, a brand campaign at 2 a conversion added to a general campaign at 32 made one age group look dear; inside one campaign the gap was a fifth as large, on 4 conversions.

### Regions

Meta reports spend per region and no purchases or purchase value (seen in practice, 16 Dec 2026: 0 purchases in every region of an account with 400 or more in the same days; practitioners report the same in Ads Manager). So:

1. Map each order's delivery post code to its region with a public post code list (GeoNames publishes one per country). Match the region names to Meta's English ones by hand.
2. Set each region's share of Meta spend beside its share of orders, all orders and the Meta-tied ones.
3. A gap is beyond chance when (orders minus share of spend × all orders) ÷ the square root of (all orders × share × (1 minus share)) is beyond about 3 for a dozen regions. With a few hundred orders spread over 14 regions this rarely happens; say so instead of naming a region.
