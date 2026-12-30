# Minimum data, learning and scaling rules by platform

Read on 5 Nov 2026. Platforms change these pages often and roll out features gradually. Check the current help page before a large change. Each line says whose rule it is.

## Meta

**Learning (Meta's help):**

- Ad sets exit learning "as soon as they can deliver stably. This usually occurs after about 50 results in the week after the ad set's last significant edit." Ads Manager has a "Last significant edit" column.
- Always significant edits: any change to targeting, creative or optimisation event; adding a new ad to the ad set; pausing the ad set for 7 days or longer; changing bid strategy.
- Significant only if large ("may or may not be significant, depending on the magnitude"): budget, ad set spending limit, bid control, cost per result goal or ROAS goal amount. Meta's example: "$100 to $101 … isn't likely" to reset; "$100 to $1000, one or more ad sets may reenter the learning phase".
- With campaign budget: changing the campaign budget or bid strategy "might cause multiple ad sets within the campaign to reenter the learning phase". Budget moving between ad sets does not reset learning. A significant edit or a new ad set does not reset the other ad sets.
- "Learning limited" means the ad set is unlikely to get about 50 optimisation events in the week after the last significant edit. It "isn't a penalty". Fixes Meta lists: combine ad sets, widen the audience, raise budget or bid control, or optimise for a more frequent event.
- Meta says not to try to avoid learning completely, and to avoid frequent budget changes.

**Judging (Meta's help):**

- "Analyze performance over at least a full week."
- With a cost or ROAS goal: judge on a window with 50 to 100 conversions; wait at least 7 days after changing the goal; run at least 3 weeks before scaling; "gradually increase budget. Change bids only after 1 week"; use weekly averages.
- The breakdown effect: an ad or placement with a higher cost per result may be getting the most cost-effective results at the margin. Analyse at the campaign level with campaign budget, at the ad set level with ad set budgets.
- Creative fatigue status: cost per result at least twice that of ads you ran before. "Creative limited": above past ads but under 2x.

**Budget behaviour (Meta's help):**

- Meta may spend up to 75% over a daily budget on some days, and not more than 7 times the daily budget in a week. This was rolling out gradually.
- Through the Marketing API, an ad set's budget can reportedly change at most 4 times per hour (seen in a search result, unverified). This is an API rate limit, not a rule for manual edits.
- A practitioner reported Meta showing in-product prompts such as "You can increase your daily budget up to $179 without reentering the learning phase" on a $100 budget, about +79%.

**Practitioner rules (not Meta's):**

- Raise budget 20 to 25% at a time and wait a full day. Wait 5 to 7 days of data before cutting. Scale 20 to 30% a week only when contribution margin, new-customer CAC, 90-day gross profit to CAC, payback and the new/returning split are all healthy; 10 to 15% with one metric weak; hold flat with two or more; stop scaling if contribution margin or payback is red.
- Treat ads that spent under 3x the CPA target as underspent, not losers; some run a separate campaign for them.
- Scale sideways: a separate cost-cap or bid-cap campaign that reuses proven creative widens the "bid surface".
- The common "never raise more than 20%" rule has no Meta source.

## Google

**Google's help:**

- Learning "never lasts more than 7 days". Triggers: a new or reactivated bid strategy, campaigns added or removed, a significant conversion goal change. "Adjusting daily budgets takes effect immediately and allows campaigns to scale without triggering 'Learning' status." Budget, target, creative and targeting changes "never remove your historical data or trigger 'Learning' status".
- Performance "typically converges" within 1 to 2 conversion cycles. Judge over "2 conversion cycles or a 2 week window (whichever is longer)", and over a week or more because behaviour varies by day.
- Evaluate Smart Bidding over at least 30 conversions, 50 for Target ROAS, over a month or longer.
- Target ROAS on Search and Shopping needs at least 15 conversions in the past 30 days.
- One-click Target ROAS experiments for Shopping: 30 days if conversion delay is under 7 days, 60 days if over 21.
- Performance Max: run "at least 6 weeks". The channel report suggests "a 1–2 week learning period after major changes".
- Demand Gen: at least 50 conversions for a foundation, 30 to 50 before evaluating changes, avoid changes for about a month. Budget guidance: Google's pages say at least 10x and at least 20x target CPA, and at least $100 a day per ad group "to avoid a cold start".
- Target changes: "a major change in targets can have a similarly sized impact on spend or volume". Avoid "multiple target changes within a single conversion cycle unless there is a clear business need".
- Which lever: limited by budget means raise budget. Spending well under budget on a target means the target binds: lower the ROAS target (or raise the CPA target). High lost impression share from rank means bids, ad and landing page quality, feed and price.
- From 17 to 27 Aug 2026, budget-limited Target CPA and Target ROAS campaigns aim at the target instead of beating it. Google says not to add data exclusions or bid limits solely because of this.
- AI Max and Smart Bidding Exploration "won't be effective" on a budget-limited campaign.
- Seasonality adjustments are for short events of 1 to 7 days and "may not work as well" past 14 days.

**Practitioners:** step sizes for Google targets vary between sources and were not verified for this skill.

## TikTok

**TikTok's help:**

- Learning: volatility "typically declines after about 25 campaign results or 7 days" (page updated June 2026). Older TikTok material and most blogs say 50. Pausing and "unreasonable budget setting or creative volumes" hold learning back.
- Budget: change no more often than every two days; raise at most 40% per change during learning and 30% after. TikTok's budget best-practices page (Aug 2026) says "within the 50% range" after learning; use the stricter. You cannot switch between daily and lifetime budget once live. TikTok's budget scheduling page (May 2026) says scheduling "does not override" normal delivery and significant budget changes "may still" send an ad group back into learning.
- GMV Max: keep each ROI setting for at least three full days; "Frequent changes interrupt learning." Low spend on Target ROI usually means the target is too high (unverified, search excerpt).
- Lift builds late: a vendor analysis of TikTok tests found "an additional 68% lift" in the post-treatment window, and part of the effect landed on Amazon and in physical retail. Do not cut TikTok on one week of last-click numbers.

## Other platforms

| Platform | Learning and judging | Budget changes | Whose rule |
|---|---|---|---|
| Pinterest | Learning has "no set time horizon"; changes during Learning "might reset" it. The Performance+ indicator takes about two weeks. Evaluate "weekly or monthly rather than daily" | Performance+: scale "20-30% based on performance" | Pinterest help |
| Snapchat | Snap's e-commerce guide: no changes for the first 4 days. Another Snap page (search excerpt): "The first 1-4 days are the most important, so avoid adjusting your ad during that time" | Not published | Snap help |
| Reddit | About 20 optimisation events; "Learning Limited" after 7 days | Bid or budget changes over 20% may extend or restart learning, as may targeting, placement or creative changes and pausing 7 days or more | Reddit help |
| Microsoft | Maximize Conversions: about 2 weeks of learning; don't change budgets or goals during it (2023 support answer). Performance Max: 2 to 4 weeks | Frequent budget, bid, goal or asset changes can reset learning | Microsoft help and Q&A |
