# Attribution windows and what changed

Read on 5 Nov 2026. These settings change often and roll out gradually, so some accounts see older versions. Check the platform's help page and the account's own settings before relying on a detail.

## Default windows by platform

| Platform | Click window | View window | Are views inside the main Conversions number? | Notes |
|---|---|---|---|---|
| Meta | 1 or 7 days after a link click | 1-day view; plus 1-day engage-through (non-link click, or a video played 5 seconds) | Yes, per the attribution setting | Default for website conversions is 7-day click, 1-day engage-through, 1-day view (practitioner reading of Meta's settings). 28-day click shows only in Compare Attribution Settings |
| Google Ads | Default 30 days, range 1 to 90 | Default 1 day; engaged view range 1 to 30 days | Engaged-view conversions are in Conversions. View-through is not in Conversions by default | Data-driven attribution by default; last click is the only other model |
| GA4 | 90-day lookback for most key events (30 for first_visit and first_open) | | | "Paid and organic channels" applies to web only |
| TikTok (web) | 1, 7, 14 or 28 days | Off, 1 or 7 days; engaged view-through (6-second view) off, 1, 7 or 28 days | Yes. EVTA, when on, is included in Conversions (its default isn't documented); split it with custom columns | Locked once the ad group is published. TikTok's pages disagree on the menus. The 7-day click, 1-day view default was read only as a search excerpt |
| Pinterest | 30 days | 1 day | Yes, per the window chosen | Pinterest's page shows "1-day view and 30-day click". One third-party notice says the default moved to 7/1; unresolved |
| Snapchat | 28 days (swipe) | 1 day, plus 2 days for engaged views of 5 seconds or more | Yes, in the default | Ads Manager reportedly reports by impression time (unverified); the API defaults to conversion time |
| Microsoft Ads | 30 days, last click | Optional, up to 30 days | No. View-through appears under "View-through conversions" and "All conversions" | |
| Reddit | 28 days | 1 day on the recommended click and view setting | Yes, on the recommended setting | |
| ChatGPT ads | 7, 14 or 30 days (30 default) | 0 or 1 day | No. Reported separately; bidding and billing are click-based | |
| AppLovin | D7 (192 hours), click only | 1 day, only in "Clicks and views" mode | Depends on the mode. Switching mode rewrites past numbers | Default mode is not documented |

Before comparing platforms with each other or with the store, put them on the same click window and split out views.

## Date basis

- **Store:** order time, in the store's time zone.
- **Google Ads:** the Conversions column reports on the date of the ad click. Conversions can arrive up to 90 days after the click, so recent days fill in later. Google offers conversion-time columns for comparing with order dates (column name read as a search excerpt).
- **Meta:** the reporting-date rule was not verified for this skill. Check Meta's current help before comparing day by day.
- **Snapchat:** API by conversion time; Ads Manager reportedly by impression time (unverified).
- **AppLovin API:** UTC. **ChatGPT ads:** ad-event time by default.

## Meta changes, 2025 to 2026

| When | Change | Effect on reported numbers |
|---|---|---|
| 2025 | Incremental attribution model launched: "optimizes delivery for incremental conversions using models that predict whether a conversion is caused by an ad" | Reported results are expected to be lower than Standard. It is a model, not a test |
| 12 Jan 2026 | The Ads Insights API stopped returning 7-day view and 28-day view windows. 1-day click, 7-day click, 28-day click, 1-day engaged view and 1-day view remain | API reporting only. The default 7-day click, 1-day view setting was already in use, so default numbers did not drop because of this |
| From March 2026 | Click-through counts link clicks only. Likes, shares, saves and other non-link clicks moved to a 1-day "engage-through" window, and the video engaged-view threshold dropped from 10 to 5 seconds. Billing unchanged | Conversions 2 to 7 days after a non-link click are no longer reported. One practitioner comparison of 50 accounts found reported 7-day-click ROAS fell 13% on average, and suggested a 2.0x target should become about 1.74x |
| 2026 | Custom attribution: you share "how much credit is attributed to Meta for each purchase" from your own tool through the Conversions API or a supported partner, and delivery optimises on it. New campaigns only; needs 1 to 2 weeks of signals; "may not be available to you yet" | Reported and optimised results follow your tool's credit |

Meta's own list of reasons its numbers differ from other tools: people-based cross-device measurement, view-through credit, ad blockers stopping the pixel, lost referrer URLs, different metric definitions, aggregated reporting when data sharing is limited, Shops activity, and conversion modelling "where conversion data may be partial or missing". Ads Manager counts are deduplicated and attributed; Events Manager "Total events" are not deduplicated and include organic traffic.

Evidence on Meta's Incremental attribution against Standard, from one vendor's experiments: incremental attribution did worse than Standard on incremental ROAS from Jul 2024 to Jun 2025 (0.80x) and better from Jul 2025 to Jun 2026 (1.26x pooled). The vendor calls the sample "modest" and the reversal "real but still developing".

## Google changes and settings that move the number

| When | Change | Effect |
|---|---|---|
| 2023 | First click, linear, time decay and position-based models removed; data-driven is the default | Older reports are not comparable |
| Oct 2025 | New customer reporting no longer shows "Unknown" customers; Google estimates new vs existing for them | New-customer counts are partly modelled |
| Ongoing | Consent mode: modelled conversions appear inside Conversions and Conversion value. Modelling needs "700 ad clicks over a 7 day period, per country and domain grouping" | Part of the number is estimated |
| Ongoing | Customer lifecycle goals add new-customer value to conversion value | Use "Original conv. value" to compare with store revenue |
| Ongoing | Engaged-view conversions (YouTube) are inside Conversions | Separate with Segment, Conversions, Ad event type |

Google's own list of reasons its data differs: click date vs conversion date; conversions up to 90 days after the click; look-back windows; count settings; Primary vs secondary actions; modelled cross-device conversions; view-through not in Conversions by default; invalid traffic removed; Google only reports conversions with a Google Ads interaction.

## TikTok: why its number and the store's differ

- Over-credit risk: the Conversions column can include 1-day view and 6-second engaged-view conversions that a store's click data never gives TikTok.
- TikTok Shop: GMV Max "optimizes both paid and organic traffic", and TikTok warns organic GMV can inflate reported ROI.
- Under-credit risk: a vendor analysis of TikTok tests found "an additional 68% lift to their primary KPI in the post-treatment window", plus "an additional 34% of sales to Amazon and 57% of sales to physical retail". A 7-day window or a store click view misses both.
- Pixel and Events API need a shared event_id; duplicates within 48 hours are deduplicated and TikTok keeps the first event.
