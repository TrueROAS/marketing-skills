# Sources

Last checked: 5 Nov 2026

Platform help pages change often and most carry no visible date; the date below is the day each page was read. "Search excerpt" means the page did not load and the wording comes from a search result: treat it as unverified.

The choice of the seven numbers, their order, the flag priorities and the cadence are this skill's editorial recommendations, built from the definitions below. They are not a platform rule or an industry standard.

## Definitions

| Fact | Source | Read |
|---|---|---|
| MER = total revenue / total ad spend | Joe Putnam, "7 Profit Metrics" thread, https://threadreaderapp.com/thread/1550157704211079169.html (practitioner) | 5 Nov 2026 |
| aMER = first-time-customer revenue / total ad spend; contribution "fully loaded" with COGS, fulfilment and delivery; monthly budgeting | Common Thread Collective, 9 Oct 2025, https://commonthreadco.com/blogs/coachs-corner/building-useful-measurements-for-profitability (practitioner) | 5 Nov 2026 |
| Break-even = 1 / contribution margin on the same revenue basis | Arithmetic; see the break-even-roas skill | 5 Nov 2026 |

## Platform facts

| Fact | Source | Read |
|---|---|---|
| Meta may spend up to 75% over a daily budget on some days, not more than 7x daily in a week | Meta Business Help Center, https://www.facebook.com/business/help/1364841787225722 | 5 Nov 2026 |
| Meta results not comparable across attribution models; Compare Attribution Settings; March 2026 link-click-only change | https://www.facebook.com/business/help/460276478298895 | 5 Nov 2026 |
| Meta audience segments: new, engaged, existing customers, defined by the advertiser | https://www.facebook.com/business/help/1212227546879178 | 5 Nov 2026 |
| Meta Events Manager totals not deduplicated, include organic | https://www.facebook.com/business/help/337196340694086 | 5 Nov 2026 |
| Google Conversions = Primary actions; All conversions include secondary | https://support.google.com/google-ads/answer/11461796 | 5 Nov 2026 |
| Google reports on click date; conversions up to 90 days after the click | https://support.google.com/google-ads/answer/7457111 | 5 Nov 2026 |
| Google conversion-time columns | https://support.google.com/google-ads/answer/9549009 (search excerpt: unverified) | 5 Nov 2026 |
| Google new customer reporting; Unknown customers estimated since Oct 2025; Original conv. value | https://support.google.com/google-ads/answer/15597581 | 5 Nov 2026 |
| Google engaged-view conversions inside Conversions; Ad event type segment | https://support.google.com/google-ads/answer/10048752 | 5 Nov 2026 |
| Google consent mode modelled conversions inside Conversions | https://support.google.com/google-ads/answer/10548233 | 5 Nov 2026 |
| TikTok EVTA (6 seconds) inside Conversions; custom columns to split | https://ads.tiktok.com/help/article/about-engaged-view-through-attribution (Aug 2025) | 5 Nov 2026 |
| TikTok GMV Max can count organic GMV and inflate ROI | https://ads.tiktok.com/help/article/best-practices-for-product-gmv-max (June 2026) | 5 Nov 2026 |
| Other platforms' default windows (Pinterest, Snapchat, Reddit, ChatGPT ads, Microsoft) | Pinterest https://help.pinterest.com/en/business/article/conversion-insights ; Snap https://developers.snap.com/marketing-api/Ads-API/measurement ; Reddit https://business.reddithelp.com/articles/Knowledge/Web-Attribution-Overview ; OpenAI https://developers.openai.com/ads/llms-full.txt ; Microsoft https://learn.microsoft.com/en-us/advertising/campaign-management-service/attributionmodeltype?view=bingads-13 | 5 Nov 2026 |
| Meta learning: about 50 results in the week after the last significant edit | https://www.facebook.com/business/help/112167992830700 | 5 Nov 2026 |
| Meta significant edits | https://www.facebook.com/business/help/316478108955072 | 5 Nov 2026 |
| Google learning: at most 7 days; new bid strategy or goal change triggers it; 1 to 2 conversion cycles | https://support.google.com/google-ads/answer/13020501 | 5 Nov 2026 |
| TikTok learning: volatility declines after about 25 results or 7 days | https://ads.tiktok.com/help/article/learning-phase (June 2026) | 5 Nov 2026 |

## The false-alarm gate

- The six checks are this skill's method. The thresholds in check 3 (5 orders in each week, 5,000 impressions and 100 clicks before reading CTR) and the 7-day age in check 4 are starting values from the team behind these skills, not industry rules.

## Arithmetic done for this skill

- VAT: revenue including 25% VAT over spend without VAT overstates ROAS by 25%.
- Week-over-week noise band: for two weekly order counts of about n each, the 95% range of their ratio is roughly ±1.96 x sqrt(2 / n), giving about ±40% at 50 orders, ±28% at 100, ±20% at 200, ±14% at 400, ±11% at 600 and ±9% at 1,000.
- The worked example in SKILL.md.

## Inspired by

- Holding back alerts that fall inside a platform's overdelivery allowance, or come from partial days, tiny bases, young periods, recent edits or figures not yet final, adapted from mbfinotti/advertising-skills, `ad-budget-pacing` (MIT).
