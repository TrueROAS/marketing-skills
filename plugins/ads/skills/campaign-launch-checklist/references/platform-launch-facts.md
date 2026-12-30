# Launch facts per platform

Last checked: 5 Nov 2026. Sources with URLs are in `sources.md`. "Search excerpt" means the page itself was not opened: verify on the platform's page before relying on it. Platform settings roll out gradually, so the account in front of you may differ: check it.

## Meta

| Item | Fact |
|---|---|
| Campaign | Advantage+ sales campaigns replaced Advantage+ shopping campaigns. Advantage+ is a state per lever (budget, audience, placements). Placements turn off if you exclude placements in any ad set or opt out of mobile or desktop. Account-level controls do not change the Advantage+ state |
| Learning | Exits after "about 50 results in the week after the ad set's last significant edit". Always significant: any change to targeting, ad creative or optimization event, adding a new ad, pausing the ad set 7 days or longer, changing bid strategy. Budget and goal amounts count only if large ($100 to $101 "isn't likely"; $100 to $1000 "one or more ad sets may reenter") |
| Bidding with no history | Run Highest volume or Highest value for about 2 weeks first. Goal-based bidding wants "50–100 or more weekly conversions". ROAS goal: start "10–20% lower than your average ROAS"; cost per result goal: "10–20% higher than your average cost per result" |
| Built-in creative test | Supported only on the Highest volume bid strategy |
| Budget | May spend up to 75% over the daily budget on some days, not more than 7x the daily budget in a week |
| Account controls | Locations, minimum age, brand-protection exclusions, employee exclusion, placement controls; changes reach existing campaigns within up to 48 hours |
| Placements | For Sales, Leads and App promotion, no manual placement choice at ad set level (rolled out gradually). Account-level exclusions by objective cover Audience Network, Facebook Marketplace and Facebook right column. Placement value rules raise or lower bids by placement. Sources disagree on whether Engagement is affected |
| Existing customers | The existing customer budget cap is "no longer available". To spend nothing on them: campaign budget plus a custom audience exclusion under Controls. Define them in Advertising settings, Audience segments |
| Creative settings | "Some enhancements may be turned on by default." Product browsing added to existing ads from 28 Oct 2026; switch off per ad in "Advantage+ Creative and Destination settings" (PPC Land reporting Meta's notice). Terms from 30 Oct 2026: advertisers "solely responsible" for AI features (PPC Land) |
| Ads per ad set | One ad can hold up to 10 creative assets. Dynamic creative is no longer available for Sales ad sets; flexible ad format replaces it |
| Attribution | Click-through 1 or 7 days after a link click, view-through 1 day, engage-through 1 day. Default for website conversions: 7-day click, 1-day engage-through, 1-day view (Jon Loomer). Results "cannot be compared" across attribution models |
| Conversions API | Use it with the pixel and send the same events. Dedup on event ID plus event name within 48 hours. Website server events need `client_user_agent`; send `external_id` and `event_id` on all events |
| First read | "Analyze performance over at least a full week". Goal-based: run at least 3 weeks before scaling; wait 7 days after a goal change |

## Google

| Item | Fact |
|---|---|
| Conversion setup | Primary actions feed the Conversions column and bidding; GA4 imports are secondary by default. Non-purchase actions Primary with values "can inflate conversion values". Enhanced conversions for web and leads became one setting in 2026 |
| Consent | EEA traffic must pass `ad_user_data` and `ad_personalization`. Consent-mode modelling needs 700 ad clicks over 7 days per country and domain grouping |
| Windows | Click-through default 30 days (1 to 90), view-through default 1 day. Smart Bidding optimizes to the window you set |
| Target ROAS | At least 15 conversions in the past 30 days (Search, Shopping). Report values for 4 weeks or 1 to 2 conversion cycles before setting a target. PMax cannot use a portfolio strategy |
| Maximize conversion value | "Tries to fully spend your average daily budget" and needs transaction-specific values |
| Learning | "Never lasts more than 7 days". Triggered by a new bid strategy, a change in campaign composition or a conversion goal change. Budget and target changes do not trigger it, but "a major change in targets can have a similarly sized impact on spend or volume" |
| AI Max | Broad match setting and automatically created assets upgraded to AI Max from Sep 2026; Dynamic Search Ads move in Feb 2027. "AI Max won't be effective if campaigns are limited by budget." After a move to AI Max, broad keywords lose exact-match priority, so Google suggests adding exact copies |
| PMax | Runs across YouTube, Display, Search, Discover, Gmail and Maps. An exact-match Search keyword identical to the query is prioritized over PMax. No automatic priority over Standard Shopping since Oct 2024 (higher Ad Rank serves). Brand exclusions are opt-in and cover Search, Shopping and YouTube search inventory. Account negatives apply; campaign negatives cover Search and Shopping inventory. Run "at least 6 weeks" |
| Final URL expansion | Google recommends it on; exclude URLs; you own the content |
| Demand Gen | Budget at least 10x target CPA (performance guide) or 20x (low-budget page); $100 a day per ad group "will help avoid a cold start", $500 "will help drive effective and efficient performance". Foundation of at least 50 conversions; wait for 30 to 50 before evaluating changes; avoid changes for about a month. At least 3 images or videos per aspect ratio |
| Feed | Titles up to 150 characters, key details in the first 70, no price or sale text. GTIN for every product that has one. Up to 5 custom labels per product (margin, bestseller, seasonal) |
| Auto-applied recommendations | Can change the account without you; check the Recommendations page (the list of types was not re-read here) |
| First read | 2 conversion cycles or 2 weeks, whichever is longer; Smart Bidding over 30 conversions (50 for Target ROAS) and a month or longer; drop the latest conversion-delay days |

## TikTok

| Item | Fact |
|---|---|
| Campaign | Web Sales: Smart+ is on by default; turn it off to build a manual campaign. Smart+ placements: TikTok, TikTok Ad Network (where available), Search, Lemon8 (where available). Smart+ cannot mix Spark and non-Spark ads |
| Placements | Excluding TikTok Ad Network needs a non-Smart+ campaign (Smart+ page, Mar 2026). A Sep 2026 page says placements are editable "for campaigns where placement selection is editable", without naming which. Set at ad group creation |
| Budget | Campaign over $50 a day, ad group over $20 a day; lifetime ad group minimum $20 x scheduled days. Rule of thumb: ad group daily budget about 10x target CPA. Daily vs lifetime cannot be switched once live. Change budget no more often than every 2 days, at most +40% during learning and +30% after |
| Learning | Volatility "typically declines after about 25 campaign results or 7 days" (June 2026); older material says about 50 |
| Value bidding | Web value-based optimization unlocks after at least 20 attributed purchases with value and currency in 7 days (search excerpt) |
| Tracking | Pixel and Events API with the same event_id; duplicates within 48 hours are deduplicated. Shopify app: Standard (Pixel only), Enhanced (Pixel and Events API), Maximum; pick Enhanced or Maximum (search excerpt) |
| Attribution | Ad group options: click 1, 7, 14 or 28 days; view off, 1 or 7 days; locked once published. Engaged view-through (6-second view) sits in the Conversions column; split it with custom columns |
| GMV Max (TikTok Shop) | The only supported campaign type for Shop ads since July 2025. Keep each ROI target at least three full days |
| First read | Tests: at least 14 days, budget at least 20x CPA, Pixel and Events API installed. Haus (vendor): TikTok lift builds late |

## Other platforms

| Platform | Launch facts |
|---|---|
| Pinterest | No general minimum; for Performance+, daily budget at least 5x the cost-per-result goal and Sales "perform best with 50+ conversion events per week"; learning takes "on average two weeks"; any change during learning "might reset" it. Default 30-day click, 1-day view |
| Snapchat | $5 a day per ad set minimum; $20 to $50 recommended on Snap's pricing page (search excerpt); at least $30 and no changes for the first 4 days in Snap's e-commerce guide; a Snap page read only as a search excerpt says the first 1 to 4 days matter most and exploration takes "4 days or more". Default 28-day swipe, 1-day view; the Ads Manager UI reports by impression time (search excerpt; the API defaults to conversion time) |
| Reddit | About 20 optimization events; "Learning Limited" after 7 days; Reddit says bid or budget changes over 20%, targeting, placement or creative changes and pauses of 7 days or more may extend or restart learning. Default 28-day click, 1-day view |
| Microsoft | Auto-applied recommendations (older coverage: opted in by default; confirm). Search ads are eligible for Audience Network by default. Google imports can break tracking templates and UTMs and need Microsoft-specific negative lists (practitioners). Run the Conversions API with the UET tag, not instead of it. PMax: 2 to 4 weeks or 2 to 3 conversion cycles to stabilize |
| AppLovin | Shopify stores install the AppLovin app; others the pixel through Google Tag Manager. Redirects that strip its click parameters lose tracking. Its UTM path stops at creative set level. Practitioners add new assets to a cloned creative set, not the live one. The API is in UTC |
| ChatGPT ads | $25 per campaign per day minimum (search excerpt). An existing CPM or CPC campaign cannot be switched to conversion bidding, and the goal or event cannot be changed after creation. Capture `oppref` from the landing URL and send it with server events; value in minor units (4200 = $42.00). Creative enhancements on by default from 30 Oct 2026 for self-serve and BPO campaigns. Default 30-day click, 1-day view, with view-through reported separately |
