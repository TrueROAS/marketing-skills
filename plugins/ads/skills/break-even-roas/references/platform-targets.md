# Using a ROAS target inside the ad platforms

Platform settings change often and roll out gradually. Everything here was read on 5 Nov 2026. When a decision depends on a detail, check the platform's current help page before acting.

## The translation problem

A platform bids on its own attributed value: its own windows, its view-through credit, its modelled conversions, and whatever value your pixel sends. A target set from a store-basis break-even only works if the platform's value tracks store revenue.

Two ways to translate:

1. **Counting ratio (no test needed).** Over the last four complete weeks, divide platform-claimed revenue by store-verified revenue for the same channel and the same dates. Multiply your store-basis target by that ratio. This corrects for how the platform counts, not for whether the sales were caused by the ads.
2. **Incrementality factor (needs a lift test).** Platform target = business target / incrementality factor. Use it when a lift test or geo holdout has measured the channel. See the platform-vs-store-roas skill.

## Meta

What Meta's help pages say about the ROAS goal (bid strategy formerly called minimum ROAS):

- "Aim to keep return on ad spend near an average amount."
- "Set a goal value to the lowest ROAS you can accept." Start "10-20% lower than your average ROAS".
- 1.00 means break-even on purchase value.
- "Base your goal on results within your attribution setting." The goal is judged on Meta's attributed value.
- Meta recommends 50 to 100 or more weekly conversions for goal-based bidding, and says adherence "is not guaranteed".
- Goal-based bidding "prioritizes respecting your target over additional scale", so a tight goal can underspend.
- If the campaign is bid constrained with budget left, Meta suggests lowering the ROAS goal 5 to 10%. If it spends fully but misses the goal, tighten it 5 to 10%.
- "Wait at least 7 days after changing your goal before evaluating performance."
- With no history, Meta suggests running Highest volume or Highest value for about 2 weeks first to get a baseline.

Measurement changes that move Meta's reported ROAS without any change in sales:

- From March 2026, click-through attribution counts link clicks only. Other clicks moved to a 1-day "engage-through" bucket. A practitioner comparison of 50 accounts found reported 7-day-click ROAS fell 13% on average across the change, and suggested "A pre-change target of 2.0x should become approximately 1.74x." Re-benchmark any goal set before the change.
- Results "cannot be compared" across ad sets with different attribution models.

## Google

What Google's help pages say:

- Target ROAS is conversion value divided by ad spend, entered as a percent: 500% means $5 in sales for each $1 spent.
- Search and Shopping need at least 15 conversions in the past 30 days. Report conversion values for "4 weeks or 1-2 conversion cycles (whichever is longer)" before switching, and base the target on historical ROAS.
- Google's retailer guide says to base the target on profit, cost of goods and lifetime value.
- Lower the target for more volume; raise it for efficiency.
- Target changes apply immediately and do not restart learning, but "a major change in targets can have a similarly sized impact on spend or volume". Avoid several target changes within one conversion cycle.
- Since 17 to 27 Aug 2026, budget-limited Target CPA and Target ROAS campaigns aim at the target instead of beating it. A campaign that used to return well above target while limited by budget may now spend down toward the target.
- Check the conversion setup before trusting the value: only Primary actions feed bidding; GA4-imported actions are secondary by default; non-purchase actions set to Primary with values "can inflate conversion values".
- Customer lifecycle goals ("New customer value") add value for new customers to reported conversion value. Use the "Original conv. value" column for the unadjusted number.

## TikTok

TikTok's value optimisation for web offers Highest Value and Minimum ROAS. TikTok's help (read as a search excerpt, so check the page) suggests starting Minimum ROAS from the last 7 days' actual ROAS and setting it relatively low to get through learning. Value optimisation for web is reported to need at least 20 attributed purchase events with value in 7 days (also a search excerpt). For TikTok Shop, GMV Max uses an ROI target; TikTok's guide warns that organic GMV counted toward a campaign can inflate reported ROI.
