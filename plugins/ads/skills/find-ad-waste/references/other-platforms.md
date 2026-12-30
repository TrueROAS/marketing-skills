# Other platforms: where waste hides

As of 5 Nov 2026. URLs in `sources.md`. "Unverified" means seen only in a search summary or the page would not load. These platforms change fast; check the help page before acting on a detail.

Two rules for every platform here:

1. Put it on the same click window as Meta and Google, with views split out, before judging. Defaults run from 7-day click (TikTok, a search excerpt) to 28 or 30-day click plus a 1-day view (Pinterest, Snapchat, Reddit, ChatGPT ads).
2. View-led platforms (Pinterest, Snapchat, TikTok) are under-credited by click data. A click-only shortfall there is **Test**, never waste, until a holdout or region test reads. Money: "up to" the spend, Low.

## TikTok

| Where waste hides | Platform says | Check and money |
|---|---|---|
| TikTok Ad Network (formerly Pangle) | Smart+ runs on all eligible placements, TikTok Ad Network included, by default (Sep 2026 page). The Smart+ Web page (Mar 2026) says you must build a non-Smart+ campaign to exclude it; the Sep 2026 page says placements are editable "for campaigns where placement selection is editable" without naming which. Check in Ads Manager | Store sessions by referrer against TikTok clicks. Click-fraud vendors put TikTok invalid traffic at 24.2% and 12.5%; the numbers disagree and the sources sell fraud tools (unverified). Money: Ad Network spend x (1 - its store ROAS / break-even) when referrer data splits it, else "up to" |
| Engaged view-through inside Conversions | When engaged view-through is on, a conversion after 6 seconds of viewing with no click counts in Conversions; split with custom columns. TikTok's docs don't say whether it is on by default for web Sales ad groups | Judge on click-through and store numbers |
| GMV Max ROI | GMV Max "optimizes both paid and organic traffic"; organic GMV can inflate reported ROI | Strip organic before judging |
| Budget spread too thin | Ad group daily budget of about 10x target CPA (TikTok's rule of thumb); volatility declines "after about 25 campaign results or 7 days" (Jun 2026; older material says 50) | Structure, no money figure |
| Window locked | Attribution settings can't be changed once the ad group is published | A wrong window means a new ad group |

## Microsoft Advertising

| Where waste hides | Platform says | Check and money |
|---|---|---|
| Audience Network inside Search | Search ads are eligible by default; Microsoft support says there is no full self-serve opt-out. Best control: ad distribution "Microsoft sites and select traffic" at ad group level, website exclusions and the publisher report (Q&A moderators) | One forum thread reports 77% of a search campaign's spend on display traffic. Money: spend there from the publisher report, "up to", Medium |
| Search partners | Set per ad group, easy to miss; a practitioner calls leaving them on "almost always a big miss" | Practitioner view, label it |
| Google imports | A May 2026 forum case: a scheduled import turned paused campaigns back on at the Google budget (practitioner) | Check the import schedule. Imports can also break tracking templates and UTMs |
| Auto-applied recommendations | Advertisers were opted in by default when the feature left beta (older trade report, about 2022); advertisers report Microsoft creating ads without asking | Recommendations, Auto-apply: list what is on |
| Brand overlap | Last click inside 30 days lets brand search claim orders other channels started | Split brand from non-brand before judging |
| Refunds and double tags | Refunds stay counted unless retracted with a transaction ID; the Channel app tag plus a manual UET tag can double count | Counting, not waste: fix first |
| PMax URL expansion | Can send people to the wrong pages; check the landing page report (Microsoft, May 2026) | Spend on wrong pages, High |

## Pinterest

- Default window 30-day click, 1-day view (Pinterest's help page; a connector notice says 7/1, unverified). Pinterest says 75% of its conversions happen more than a week after exposure and "up to 95%" of tag conversions are views (2022, its own figures). Judge "weekly or monthly rather than daily"; the shopping guide says 30 to 90 day trends.
- Structure (Performance+ page): Sales and Leads campaigns "perform best with 50+ conversion events per week"; for Performance+, daily budget "should be at least 5x your cost per result goal"; Pinterest says ad groups under 100 SKUs show 13.6% lower ROAS (its own data).

## Snapchat

- Default 28-day swipe, 1-day view, plus engaged views. Snap's e-commerce guide says to select the 7/0 optimization window "to prioritize clicks over views". A campaign optimizing on 28/1 can buy view credit instead of clicks: a setting to check.
- $5 a day per ad set is the floor; Snap recommends $20 to $50, and its e-commerce guide at least $30 for the first ad (pricing page read as a search summary). The e-commerce guide says no changes for the first 4 days (a search excerpt says 1 to 4).
- Retargeting-only Dynamic Product Ads read as a channel win: Snap suggests separate prospecting and retargeting campaigns.

## AppLovin

- Redirects that strip `aleid` and `alart` show "an extremely high bounce rate and near-zero downfunnel event conversions despite a normal click-through-rate". That is tracking, not waste.
- Retargeting share: critics estimated about 52% of AppLovin e-commerce conversions were retargeting (short-seller estimate from five brands, disputed by AppLovin). Use the Prospecting or Discovery strategies and the new-customer columns in the reporting API to judge new-customer return.
- Switching attribution mode ("Clicks" vs "Clicks and views") rewrites past numbers in the UI. Compare periods on one mode. The reporting API is in UTC.
- AppLovin says a mismatch with a third-party tool "doesn't necessarily indicate a tracking issue", and cites a vendor estimate that about half of modeled value lands off the store, much of it on Amazon. A store-only read misses that: **Test**, not waste.

## Reddit

- Learning needs about 20 optimization events; "Learning Limited" after 7 days. Reddit says bid or budget changes over 20%, targeting, placement or creative changes and pausing 7 days or more "may extend or restart" learning. A budget that can't reach 20 events is structure waste.
- Default is 28-day click, with click plus 1-day view as the recommended setting: align windows before judging.

## ChatGPT ads

- New and unproven: self-serve beta since 5 May 2026; OpenAI calls its incrementality work "still in its early stages" (trade press). Treat spend as a test budget with a stop rule, not as waste or as proven.
- Creative enhancements on by default from 30 Oct 2026 for self-serve accounts can rewrite copy and change the destination URL (trade press). Check where clicks land.
- Bidding and billing are click-based; view-through is reported separately. Judge on click-through with the 7-day window to line up with Meta and Google.
- A campaign created on CPC can't be switched to conversion bidding later.
