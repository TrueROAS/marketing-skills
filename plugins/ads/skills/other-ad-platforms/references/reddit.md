# Reddit

As of 5 Nov 2026. Reddit help pages show no date; they were read 5 Nov 2026. URLs in `sources.md`. "Unverified" means seen only in a search summary.

## Who it works for

- Dynamic Product Ads (DPA) reached general availability in May 2025; they show catalog items next to related subreddit conversations (unverified, search excerpt). Reddit said DPA gave 2x ROAS when run alongside standard conversion campaigns (Reddit's own claim).
- Reddit-commissioned TransUnion MMM meta-analysis (Q1 2023 to Q4 2025): 7x average ROAS for EMEA retail advertisers, $12.52 incremental return per dollar in North America, a 13% halo on other channels. Commissioned by Reddit, not independent.
- Practitioners: works best for products that come up naturally in subreddit discussion (unverified).
- DPAs work only for physical products (unverified).

## Budget and learning

- Reddit's cost page states no minimum daily budget. One agency reports $5 a day for standard campaigns and $20 a day or $620 lifetime for Max campaigns (unverified).
- "New ad groups take around 20 optimization events to exit the learning phase." Reddit: "Set your budget to achieve at least 20 optimization events." For Sales, an ad group that hasn't exited "after seven days" shows Learning Limited. Campaign budget (CBO) campaigns learn at campaign level.
- Learning may be extended or restarted, partly or fully, by: bid or budget changes over 20%; bid strategy, targeting, placement or creative changes; pausing for seven days or more.

## Campaign types and bidding

- Sales objective for e-commerce. DPA runs under Sales with a catalog mapped to the pixel. One pixel maps to one catalog; product IDs must match. ViewContent, AddToCart and Purchase need product IDs; Purchase also needs currency and value.
- DPA structure Reddit recommends: two ad groups with equal budgets, one prospecting (exclude recent purchasers) and one retargeting (viewed or added to cart without buying), 30-day retargeting lookback. Start with a multi-category product set "to accrue signal before narrowing over time" (the catalog page says keep "All Products" for the first 30 days, unverified).
- Placements: image and carousel ads in feed and conversation placements; Collection ads feed only. Reddit recommends splitting between feed and conversation.
- Bidding for Sales: lowest cost, cost cap and target cost (beta); manual bidding in any objective. Target cost needs at least 200 events in the last 28 days for Sales. CBO is available "for all objectives except sales with a catalog".
- **"Starting February 10, 2027, cost cap will no longer be available for lower funnel objectives"** (Sales, App promotion, Lead generation).
- Target ROAS or value bidding: not found in Reddit's docs.
- **Max campaigns (beta):** automated, for Traffic, App promotion, Sales and Leads. Sales needs the pixel or CAPI. At least 3 headlines, 1 media asset and one audience hint; image and video only. New or edited campaigns go through a "calibration period" of unstated length.
- Collection Ads and a Shopify integration were announced in spring 2026 (unverified, search excerpt).

## Tracking

- Reddit recommends CAPI together with the pixel, and "Event deduplication is required for advertisers using both."
- CAPI events "must be sent within seven days after they occur".
- Match keys: IP address and click ID strongly recommended; email, user agent and the pixel UUID also suggested.
- Dedup (unverified, search excerpt): a conversion ID plus event name matched between pixel and CAPI is the most accurate method; a fallback matches advertiser, event type, timestamp, IP, user agent and screen size. Reusing one conversion ID across many events marks them as duplicates. In Tag Manager, several tags for the same event with different metadata can break dedup (unverified).
- Shopify: the free "Reddit Ads (Beta)" app went worldwide on 27 May 2026. It installs the pixel and syncs the catalog. Whether it also sets up CAPI is not stated.
- The click-ID parameter name and cookie lifetime were not confirmed.

## Attribution

- Two types: "Click-through" (default window 28 days) and "View-through and click-through (recommended)" (28-day click, 1-day view). Options 1, 7 or 28 days; the view window can't be longer than the click window. Settings in Events Manager, Attribution Settings.
- One agency blog (Sep 2026) says the default is 7-day click, which contradicts Reddit's page. Trust the page and check the account.
- Practitioners: window changes apply only to new conversions; reporting can lag 24 to 48 hours; view-through inflates numbers, cross-device paths and opt-outs deflate them.

## Creative

- Practitioners consistently advise native-looking posts in a tone that fits the subreddit and no polished, stock-style visuals ("Redditors can smell a corporate ad") (unverified).
- Conversation placements sit inside comment threads, under the post and above the first comment (unverified).
- How comments on ads work (on by default, moderation) was not verified.

## Judging it fairly

- Align windows first (Reddit defaults to 28-day click), separate click from view, judge with a lift test or holdout rather than last click.
- Reddit launched first-party Conversion Lift and Brand Lift in Aug 2023. Later coverage says Conversion Lift works with pixel, CAPI or an app measurement partner and launched for Reddit-managed advertisers in the US, Canada, UK, Germany and Australia (unverified). No public minimum spend, holdout size or duration.
- Reddit's 13% halo figure comes from its own commissioned study.

## Common mistakes

- Product IDs that don't match between catalog and pixel, or no value and currency on Purchase.
- Pixel and CAPI without dedup, or one conversion ID reused across events.
- CAPI events more than 7 days late.
- Changing bid or budget by more than 20%, or targeting, placement or creative, during learning; pausing 7+ days. Reddit says these may extend or restart learning.
- A budget too small for about 20 optimization events.
- Narrowing DPA product sets too early.
- Building a long-term plan on cost cap for Sales.
- Comparing Reddit's 28-day-click numbers with shorter windows elsewhere, or deciding on same-day data.
- Polished, corporate creative.
