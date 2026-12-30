# Snapchat

As of 5 Nov 2026. Snap's Business Help Center would not load for this research, so every claim from it is a search summary and marked "unverified". Snap's developer docs and forbusiness.snapchat.com pages did load. URLs in `sources.md`.

## Who it works for

- Scale: Q3 2026 daily active users 495M (up 4%), monthly 977M; North America daily users 92M (down 6%), revenue up 13% (Snap earnings, 4 Nov 2026). Snap will switch to monthly users as its main audience metric from Q1 2027.
- Snap says it reaches "90% of 13-34-year-olds in the U.S."; also "80% of Snapchatters are over 18", 50% over 25 and 25% over 35 (Snap marketing figures, unverified).
- Snap claims a "half-day faster time to conversion than other major social platforms" from TransUnion data; method not described (trade press).
- No Snap doc names best-fit categories or price bands. Inference only: lower-priced, visual, trend or gift products fit a young, mobile, chat-first audience better than high-consideration items.

## Budget and time

- Minimum $5 a day per ad set (API minimum, all currencies). A campaign spend cap, if set, must be at least $20 (unverified).
- Snap's pricing page recommends $20 to $50 a day (unverified); its e-commerce guide says "at least $30 a day" for the first ad and no changes for the first 4 days. Dynamic Shopping Ads launched from Shopify need at least $20 (unverified).
- Exploration phase "4 days or more, depending on your campaign objective" (unverified).
- Wait until the ad set has "30 - 50 conversions that align with your bid goal" (unverified). Another Snap page says "at least 50+ attributed conversions of each type over a rolling 7-day period" for pixel goals (unverified, context unclear).

## Campaign types and bidding

- Objective: Sales / Website Conversions, optimizing for Pixel Purchase. Snap's guide: broad targeting with "just one targeting parameter, then select Expand Audience Automatically".
- Dynamic Product Ads need the pixel passing `item_id` on Page View, View Content, Add to Cart and Purchase matching catalog IDs; "above 80%" match means ready. Snap suggests separate prospecting and retargeting campaigns (unverified).
- Dynamic Product Ads inside Sponsored Snaps (Chat) went global in Sep 2026 (trade press). Sponsored Snaps joined the main auction in 2025.
- API bid strategies today: AUTO_BID, LOWEST_COST_WITH_MAX_BID, TARGET_COST. **"The MIN_ROAS bid strategy and roas_value_micro were deprecated on 10 February 2025."** For Pixel Purchase the bid is a goal, not a cap.
- Snap recommends Auto-Bid when full delivery matters more than a strict CPA; Target Cost aims to keep average CPA at or below target (unverified). One Snap case study showed Target Cost beating Auto-Bid for one retailer (Snap-published, one advertiser).
- Value Optimization (bid on purchase value) is "currently in beta" for web and app; Third-Party Web Optimization (optimize to purchases measured in a tool such as Google Analytics) is in open beta; Omnichannel Optimization is alpha (trade press, Sep 2026).
- Optimization window: SWIPE_28DAY_VIEW_1DAY (default) or SWIPE_7DAY ("7/0"). Snap's e-commerce guide: "Select the 7/0 Optimization Window to prioritize clicks over views in the ad auction." Eligibility rules for 7/0 come only from third-party blogs.
- Low volume: optimize for Landing Page Views first and build a pixel audience from Add to Cart.

## Learning and edits

- "The first 1-4 days are the most important, so avoid adjusting your ad during that time to prevent the exploration phase from starting over" (unverified). Snap publishes no list of which edits reset it.

## Tracking

- "We recommend our web advertisers implement Conversions API alongside a Pixel integration."
- Dedup (whole bullet unverified, search excerpt): Pixel `client_dedup_id` must equal CAPI `event_id` for the same Pixel ID, identical strings including case; event names must match; 48-hour window. For purchases also send `transaction_id` (pixel) and `order_id` (CAPI); that pair can dedup up to 30 days. A separate Snap page lists a 1-second window for ADD_CART and PAGE_VIEW: the docs disagree.
- Dedup traps Snap names: letting the pixel auto-generate the ID; reusing a session ID across events (collapses real conversions); hardcoded, too-short or timestamp-based IDs (unverified).
- Hashing: normalize, then SHA-256 lowercase hex; email trimmed; phone with country code.
- Event Quality Score exists; low scores tie to missing transaction IDs, low item ID volume and mismatched labels. No public target (unverified).
- Shopify: the Snapchat Ads app installs the pixel and syncs the catalog; the listing doesn't mention CAPI. How CAPI is enabled through the app is unverified. Snap recommends setting the pixel to "Always on" in Shopify (unverified).

## Attribution and reporting

- Default 28-day swipe (click) and 1-day view. Options: swipe 1, 7 or 28 days; view none, 1, 3 or 6 hours, 1 day or 7 days. 28-day view was retired in 2021.
- Engaged views: 28 days post-swipe, 2 days post-view for views of 5 seconds or more, 1 day for shorter views. Separate Click Through, View Through and Engaged View columns exist (columns unverified).
- Snap's "click" is broad: tapping a story tile or sharing a Lens counts (unverified).
- Since 22 Aug 2024 Ads Manager reports by **impression time**, while the API defaults to conversion time, so the UI and API can show different daily numbers (unverified for the UI change).
- Since Nov 2024 Snap counts 5-second video views as clicks when reporting to app measurement partners (unverified, search excerpt). That is app-side; no source says it applies to web.
- Why Snap reads higher than store data: 28-day swipe is four times Meta's 7-day click default; view and engaged-view credit; a broad click definition; modeled conversions; impression-time dating.
- Why last click reads lower: mobile, view-led journeys that finish on another device, in a marketplace or in store (Snap's own argument).

## Creative

- Full-screen vertical 9:16, 1080 x 1920, 3 to 180 seconds (unverified).
- Short: about five or six seconds with the offer in the first two seconds; Sponsored Snaps: UGC-style video under 10 seconds (unverified, search excerpt).
- Snap says 64% of ads are viewed with sound on (internal data, unverified); still add captions.
- Native, UGC-style ads "typically get viewed in full" more than polished ones (unverified).
- Product, offer and branding in the first frame; one product line and one message per ad.
- Sponsored Snaps appear in Chat; headline 24 to 28 characters, casual (unverified).
- Test for "a few weeks" before picking a creative winner.

## Judging it fairly

- Same click window as Meta and Google (7-day click), click-only and click+view separate, conversion-time dating against store orders, a holdout as referee. Snap itself recommends pairing last click with MMM and experiments.
- Lift: Brand Lift and Conversion Lift need "a minimum budget and audience reach requirement based on country and study type"; ask a rep. Snap recommends including all campaigns for the brand so the control group doesn't see other ads (unverified).
- Snap-commissioned evidence: a 2022 TransUnion meta-analysis of 17 brands said "89-96% of the incremental value of non-paid search channels were from view-based conversions". Treat as vendor.

## Common mistakes

- $5 a day expecting conversion optimization to work.
- Editing in the first 4 days (Snap's e-commerce guide; a search excerpt from another Snap page says 1 to 4).
- Narrow targeting instead of one parameter plus Expand Audience.
- Leaving the 28/1 optimization window when you want click-driven purchases (Snap points e-commerce to 7/0).
- Planning around Minimum ROAS bidding, retired 10 Feb 2025.
- Pixel-only tracking; CAPI without a matching ID; reused session IDs.
- Dynamic Ads with item IDs below 80% catalog match.
- Comparing Snap's impression-dated 28/1 number with store orders day by day.
- Polished TV-style creative, slow openings.
- Retargeting-only dynamic ads read as a channel win.
