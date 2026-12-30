# Minimum budgets and learning needs per platform

Read on 5 Nov 2026. Platforms change these numbers and roll features out gradually; check the platform's current help page before committing a budget. Each line says whose number it is. Sources in [sources.md](sources.md).

A floor is the least a campaign needs to learn and be judged, not a recommendation to spend it. Below the floor, money buys noise: the campaign never leaves learning and never collects enough orders to judge.

## Meta

| Rule | Whose |
|---|---|
| An ad set exits learning after "about 50 results in the week after the ad set's last significant edit" | Meta help |
| Goal-based bidding (cost per result or ROAS goal): Meta recommends 50 to 100 or more weekly conversions | Meta help |
| With a cost per result goal, the daily budget "should be at least 5 times" the goal ($5 goal, $25 daily) | Meta help |
| Minimum budgets vary by vertical, budget type, bid strategy, optimisation event, currency and schedule; Ads Manager alerts you below the minimum | Meta help |
| Most ad sets a weekly budget can feed = weekly budget / (cost per result x 50). Ad sets under about 50 conversions a week "ran about 28% more expensive per purchase" (no method, sample or period published) | Meta's Peak Season 2026 post (21 Oct 2026), as reported by PPC Land; Meta's original not read |
| 20 to 30% of the ad budget toward testing new ads, new ads launched weekly, at least 20 diversified ads in Advantage+ sales campaigns | Meta for Business post, 19 Nov 2024 |
| Fewer ads and ad sets learn faster: "When you create many ads and ad sets, the delivery system learns less about each" | Meta help |

How the two Meta lines fit: many diverse ads inside few ad sets.

> **Example (made-up).** €14,000 a week on Meta at €40 per purchase: 14,000 / (40 x 50) = 7 ad sets at most. At €70 per purchase, 4.

## Google

| Rule | Whose |
|---|---|
| Target ROAS on Search and Shopping needs at least 15 conversions in the past 30 days | Google help |
| Evaluate Smart Bidding over at least 30 conversions (50 for Target ROAS), over a month or longer | Google help |
| Performance Max: run at least 6 weeks before judging | Google help |
| Demand Gen: Google's pages say budgets of at least 10x and at least 20x target CPA, and at least $100 a day per ad group to avoid a cold start | Google help (two pages, two multiples) |
| Budget changes take effect immediately and do not trigger Learning | Google help |
| AI Max and Smart Bidding Exploration "won't be effective" on a budget-limited campaign | Google help |

## TikTok

| Rule | Whose |
|---|---|
| Daily budget above $50 at campaign level and $20 at ad group level; lifetime ad group minimum is $20 x scheduled days | TikTok help (July 2026) |
| At least $30 a day per ad group for web conversion campaigns in North America and EMEA, $20 in APAC | TikTok business page (search excerpt: unverified) |
| Ad group daily budget of about 10x target CPA to get through learning | TikTok help (Aug 2026); the same page gives a second, inconsistent wording, so treat it as a rule of thumb |
| Tests: at least 14 days, budget at least 20x CPA, Pixel and Events API both installed | TikTok blog, 8 May 2024 |
| Learning "typically declines after about 25 campaign results or 7 days" | TikTok help (June 2026) |
| Lift arrives late: a Haus analysis of TikTok tests found "an additional 68% lift" after the test window | Haus (vendor), 4 Dec 2025 |

The 10x-CPA-a-day rule and the 20x-CPA-per-test rule are far apart. A small store can run the test budget but will sit in learning longer; judge it over weeks, on new customers.

## Other platforms

| Platform | Floor | Whose |
|---|---|---|
| Pinterest | No general minimum; for Performance+, daily budget at least 5x the cost-per-result goal; Sales and Leads "perform best with 50+ conversion events per week"; learning takes "on average two weeks" | Pinterest help |
| Snapchat | $5 a day per ad set minimum; Snap's pricing page suggests $20 to $50 (search excerpt), and its e-commerce guide says at least $30 | Snap docs |
| Reddit | About 20 optimisation events to learn; bid or budget changes over 20% may extend or restart learning | Reddit help |
| Microsoft | No public minimum found | n/a |
| ChatGPT ads | $25 per campaign per day | OpenAI help (search excerpt: unverified) |
| AppLovin | No published minimum | AppLovin docs |

## How many ads a budget can judge

Ads that can be judged in a window = budget for the window / (3 x target CPA). Below 3x target CPA, an ad is "underspent", not a loser (a practitioner rule).

> **Example (made-up).** €1,500 a day for 14 days at a €50 target CPA: 21,000 / 150 = 140 ads at most could reach 3x target CPA, if spend were spread evenly. It never is: the platform concentrates spend, so plan for far fewer.
