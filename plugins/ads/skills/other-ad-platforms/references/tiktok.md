# TikTok (web Sales, Smart+, GMV Max)

As of 5 Nov 2026. TikTok help pages print a "last updated" date; those dates are in `sources.md` with the URLs. "Unverified" means the page was seen only in a search summary.

## Who it works for

- Haus's TikTok test set (hundreds of incrementality tests over 2.5 years, average advertiser spend nearly $3M a year on TikTok, so mid-size to large brands): brands with AOV under $50 spend 2.8x more on TikTok than brands above $50; brands targeting Gen Z spend 2.7x more; brands that "show value in short clips" spend 1.5x more. These are spend patterns, not ROAS. 62% of TikTok-driven lift came from new-customer sales (vendor data).
- Don't assume young buyers convert best: a YouGov US survey found 41% of 35 to 54 year olds had bought from TikTok Shop, against 26% of 18 to 34 and 23% of 55+ (unverified).
- "Meta over TikTok above $100 AOV" appears in vendor blogs as opinion, not data.

## Budget and time

- Hard floors: campaign daily budget over $50, ad group over $20. Lifetime ad group minimum is $20 x scheduled days (31 days = $620) (TikTok, Jul 2026).
- TikTok recommends at least $30 a day per ad group for web conversion campaigns in North America and EMEA, $20 in APAC (unverified).
- To exit learning, TikTok gives "ad group daily budget = target CPA x 10". The same page's other wording doesn't add up, so treat 10x target CPA per ad group per day as TikTok's rule of thumb (Aug 2026).
- Tests: at least 14 days, budget at least 20x CPA, with both Pixel and Events API installed (TikTok blog, May 2024).
- Smart+ and GMV Max minimum budgets: no public number.
- Judge over weeks: Haus found TikTok lift rose 247% on average in the second half of tests and the post-treatment window, while Meta's effects were near-immediate (vendor data).

## Campaign types

- **Website sales:** Sales objective, Website destination. **Smart+ is on by default**; turn it off to build a manual campaign (TikTok, Mar 2026).
- **Smart+ Web** automates setup, audience (you set location, language, optionally gender; exclusions allowed) and delivery. You still pick the optimization goal (Value, Conversion, Landing Page View, Click) and the bid strategy. Placements: TikTok, TikTok Ad Network (formerly Pangle) where available, Search, Lemon8 where available. Spark and non-Spark ads can't be mixed in one Smart+ campaign.
- **Excluding TikTok Ad Network:** TikTok's Smart+ Web page (Mar 2026) says manual placement selection isn't supported in Smart+ and you must build a non-Smart+ campaign to exclude it. A Sep 2026 page says all eligible placements are on by default and "for campaigns where placement selection is editable" you can choose placements, without naming which. Check in Ads Manager. Placements are set when the ad group is created, so excluding later means a new ad group.
- **TikTok Shop:** since Jul 2025 GMV Max is "the default and only supported campaign type for TikTok Shop Ads". Shop-destination Sales campaigns can no longer create Product, Video or LIVE Shopping Ads. Existing campaigns can be upgraded; the upgrade uses each campaign's past ROI as its target ROI. The exact cut-over day is disputed (15 Jul or Sep 2025 in secondary sources). Two kinds: Product GMV Max and LIVE GMV Max.

## Bidding

- **Web value-based optimization (VBO):** Highest Value (default, spends the full budget, ROAS may fall) or Minimum ROAS (tries to stay above your target, no guarantee; a high target limits delivery) (unverified). VBO needs at least 20 attributed purchases with value and currency within 7 days (unverified).
- For Minimum ROAS, TikTok suggests starting from the last 7 days' actual ROAS, setting it relatively low to get through learning, and starting with Highest Value if unsure (unverified).
- Conversion bidding: TikTok's current bidding page names "maximum results" and "target cost per result". An older name (Cost Cap) still appears in at least one page title.
- **GMV Max:** you set an ROI target. TikTok's formulas: recommended ROI = historical non-LIVE GMV / historical ad cost; recommended budget = 2 x historical non-LIVE GMV / ROI target. Keep budget use below 80%. Lower ROI targets raise delivery. Target ROI only spends when the target can be met, so low spend usually means the target is too high (Jun 2026; PDF guide unverified). Practitioners describe a Max delivery mode that spends the whole budget and lets ROI float (unverified, search excerpt).

## Learning and edits

- Volatility "typically declines after about 25 campaign results or 7 days" (TikTok, Jun 2026). Older TikTok material and most blogs say about 50. Pausing, edits that retrigger learning and "unreasonable budget setting or creative volumes" slow it.
- Budget: change no more often than every two days; at most +40% per change during learning, +30% after. You can't switch daily and lifetime budgets once live. Campaign budget shouldn't be lower than ad group budget (Jul 2026).
- Budget scheduling doesn't avoid the reset: big scheduled changes can send an ad group back into learning (unverified).
- GMV Max: keep each ROI setting for at least three full days. "Frequent changes interrupt learning."

## Tracking

- Run Pixel and Events API together with the same `event_id`. Duplicates with the same event and ID within 48 hours are removed; TikTok keeps the first event received. Dedup isn't needed if each event type goes through only one channel (May 2025).
- Event Match Quality: a weighted average of match-key coverage. Keys that help: hashed email and phone (SHA256, email lowercased, phone in E.164), external_id, `_ttp` cookie, `ttclid`, plus IP and user agent on server events (unverified). TikTok publishes no "good" score; vendor numbers like 7+ are unverified.
- Shopify app data sharing: Standard = Pixel only; Enhanced = Pixel + Events API; Maximum = adds Advanced Matching, Shopify APIs and in-app checkout (beta). Pick Enhanced or Maximum (unverified).

## Attribution

- Web default: 7-day click, 1-day view (TikTok Attribution Manager, unverified). If the advertiser changed Attribution Manager, that becomes the ad group default.
- Ad group options: click 1, 7, 14 or 28 days; view off, 1 or 7 days. **Locked once the ad group is published**: make a new ad group to change it (Nov 2025).
- **Engaged view-through attribution (EVTA):** credits a conversion with no click after someone watched at least 6 seconds (or all of a shorter ad). For Sales, Lead generation and App promotion. Windows off, 1, 7 or 28 days. EVTA conversions are included in the Conversions column. Split them out with custom columns (VTA, CTA, EVTA) (Aug 2025).
- TikTok's pages disagree on window menus (one app-focused page lists CTA 1 or 7, EVTA 1 or 7, VTA off or 1). Whether EVTA is on by default for web Sales ad groups is not stated anywhere found: check the ad group.
- **GMV Max reporting:** practitioners report GMV Max is left out of TikTok's standard integrated report and has its own report endpoint; reporting tools added separate GMV Max cost fields in Aug 2026. Pull GMV Max spend separately or totals will be wrong.

## Why TikTok's numbers differ from the store

- Over: the Conversions column can include 1-day view and 6-second EVTA conversions that a store's click tracking never gives TikTok.
- Over on Shop: GMV Max "optimizes both paid and organic traffic", and TikTok's guide warns organic GMV can inflate reported ROI (flagged when ROI runs above 120% of target, unverified).
- Click quality: click-fraud vendors put TikTok invalid traffic at 24.2% and 12.5% and tie much of it to Pangle apps. The two numbers disagree and the vendors sell fraud tools. TikTok says it bans confirmed fraudulent sources (unverified).
- Under in store or last-click data: lift arrives late (Haus: 68% extra lift after the spend window) and partly off the store (Haus: 34% extra sales on Amazon and 57% in physical retail; 1.9x the value with omnichannel counted). Vendor data.
- Single-brand vendor case studies show Amazon halo (one Haus test: 4.14% lift on web store revenue, 5.11% on Amazon; one WorkMagic geo test: 9.5K total incremental orders against 3.5K directly attributed). Vendor framing, single brands.
- A "2.35x higher return than reported" headline exists, but its study and method are unknown. Don't use it.

## Creative

- TikTok: hook in the first 6 seconds, content proposition in the first 3; skip long intros and logo animations (unverified).
- Refresh every 2 to 4 weeks, or sooner if CTR or view rate falls (TikTok small-business guide, unverified). No 7-day rule found in TikTok sources.
- Tools: Smart Creative, Creative Fatigue Diagnosis, Auto Refresh, Symphony Creative Studio (unverified).
- GMV Max auto-selects all existing and future videos; "Affiliate videos often perform better and improve incremental GMV". Creator and affiliate supply is the main lever.
- For testing method, use the ad-creative-testing skill.

## Judging it fairly

- Same window as Meta, VTA and EVTA split from clicks, organic GMV removed from GMV Max, 14+ day test with Pixel plus Events API.
- Conversion Lift Study: test and control groups; an "exclusive managed service" for eligible accounts, with a minimum spend that depends on scope, a conversion objective and enough run time. No public spend or duration (Apr 2025).
- Without a rep: geo holdout or pause test. Measure longer than the spend window, don't stop early, and measure Amazon and retail, not only the web store. Track branded search in the holdout regions as a second signal.

## Common mistakes

- Spreading a small budget over many ad groups so none gets near 10x target CPA a day.
- Editing too often: budget more than every two days, more than +40% (learning) or +30% (after), pausing ad groups, changing GMV Max ROI within three days.
- Minimum ROAS or GMV Max ROI set too high, then reading low spend as a broken campaign.
- Purchase from both Pixel and Events API without a shared `event_id`.
- Shopify app left on Standard.
- Choosing the wrong attribution window and trying to fix it later.
- Taking the Conversions column at face value without splitting view-through and EVTA.
- Taking GMV Max ROI at face value with organic and affiliate GMV inside.
- Not noticing Smart+ runs on TikTok Ad Network, then blaming "TikTok" for cheap, low-intent clicks.
- Killing TikTok after one week on last-click numbers.
