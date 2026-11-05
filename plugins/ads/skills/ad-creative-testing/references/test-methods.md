# Creative test methods on Meta and TikTok

Last checked: 5 Nov 2026. Platform quotes are the platform's; practitioner structures are labeled. Sources with URLs are in `sources.md`.

## Meta: built-in Creative test (Ads Manager, ad level)

- Compares "up to 7 creative variants" as 2 to 7 copies of an ad inside an existing campaign.
- "Supported in campaigns using the Highest volume bid strategy only."
- "We suggest using no more than 20% of your existing budget."
- You choose a duration and a comparison metric.
- Test ads keep running after the test, and the test makes no automatic changes.
- "A confidence level is not included."
- Meta's case for testing inside the live campaign: "high-performing ads can continue to run after the test with delivery system learnings retained. There's no need to merge them into another campaign where the learnings would reset."
- Check that the tool is offered on the ad set before planning around it: it needs Highest volume.

## Meta: A/B test (Experiments)

- Up to 5 versions, with randomized, non-overlapping groups ("nobody sees both").
- "We recommend a minimum of 7-day tests", with a maximum of 30 days.
- The winner is chosen on cost per result, by simulating outcomes "tens of thousands of times" to give a "confidence percentage". Current pages state no fixed confidence threshold.
- Meta warns against "testing informally, such as by turning ad sets or campaigns on and off manually".
- Randomization balances who could see each version. Delivery inside each version is still optimized, so the result is "this configuration as Meta delivered it".

## Meta: adding ads to a live ad set

- Meta lists "Adding a new ad to your ad set" as a significant edit, so the ad set's learning count restarts.
- Meta spends on predicted performance, so an ad with little spend has not been shown to be worse. CTC calls ads that spent under 3x the CPA target "underspent" and runs a separate "underspend recovery" campaign for them.
- CTC also runs up to 150 ads per evergreen ad set. Meta's Help Center warns to "avoid high ad volumes" during learning, while Meta for Business (19 Nov 2024) recommends "at least 20 diversified ads" in ASC. Many different ads in few ad sets fits both.
- One ad can hold up to 10 creative assets (placement versions of the same idea). Dynamic creative is no longer available for Sales ad sets (since June 2024); flexible ad format replaces it.

## Practitioner structures (they disagree)

| Structure | Who | Notes |
|---|---|---|
| Ad set budget test campaign, one creative per ad set, about 7 days, then "graduate" winners to the main campaign | TheOptimizer (23 May 2026) | Even spend per concept. Learning is paid twice, and Meta says moved winners lose their learnings |
| 1 or 2 broad ad sets with rotating concepts and 10 to 20% of budget for new ones | Jetfuel | Fewer splits, more volume per ad set |
| Meta's creative test inside the evergreen campaign | Meta | Guaranteed spend for new ads, learnings kept, no confidence level |

There is no settled answer. Pick one, write it down, and keep it for several rounds so results compare.

## Keep the arms comparable

- Same Advantage+ creative enhancement settings on every arm. Meta says some enhancements "may be turned on by default" and uploaded media and text "may be adjusted", so different settings make arms differ in more than the concept.
- Product browsing was added to existing ads from 28 Oct 2026 unless switched off (PPC Land reporting Meta's notice). Check the "Advantage+ Creative and Destination settings" on each arm.
- Same attribution setting for the whole test. Meta: results "cannot be compared" across different attribution models.
- Same landing page, optimization event, audience and placements.

## TikTok

- **Test rules (TikTok blog, 8 May 2024):** at least 14 days, budget at least 20x CPA (TikTok doesn't say per arm, per day or in total), Pixel and Events API both installed.
- **Learning (TikTok help, June 2026):** volatility "typically declines after about 25 campaign results or 7 days". Pausing, edits that retrigger learning and "unreasonable budget setting or creative volumes" hold it back. Older TikTok material says about 50 conversions; the sources disagree.
- **Budget (TikTok help, July 2026):** change budgets no more often than every two days; raise by no more than 40% per change during learning and 30% after.
- **Smart+ (TikTok help, March 2026):** Spark and non-Spark ads cannot be mixed in one Smart+ campaign, so decide up front whether it runs creator posts (Spark) or brand-uploaded ads. Smart+ Catalog Ads take up to 30 extra videos or images.
- **TikTok Shop, GMV Max (TikTok help, June 2026):** auto-select explores all existing and future videos with no cap; "Affiliate videos often perform better and improve incremental GMV". Creator and affiliate supply is the main creative lever there.
- **Attribution:** engaged view-through credits a conversion after a 6-second view with no click, and these sit in the Conversions column. Split them out with custom columns (click-through, view-through, engaged view-through) before comparing creatives.
- **Timing (Haus, 4 Dec 2025, a vendor):** TikTok lift rose 247% on average in the second half of tests and the post-test window, while Meta's effect was near-immediate. Haus's tests averaged 21 days plus a 9-day post window. Judge TikTok creative over weeks.

## Plan template

Write this before launch:

```
Test id:
Date:
Hypothesis (one sentence):
Decision it informs:
Arms (ad ids) and incumbent:
Decision metric and exact definition:
Diagnostics (hook rate, hold rate, CTR, landing page views per click):
Attribution setting:
Held fixed (audience, placements, event, landing page, enhancement settings, budget split):
Budget per arm and planned end date:
Kill rule for clear failures:
Result (filled in at the end, kept even if nothing won):
```
