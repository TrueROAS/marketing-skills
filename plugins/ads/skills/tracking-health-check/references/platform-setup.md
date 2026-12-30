# Platform setup: what to send, how dedup works, the traps

As of 5 Nov 2026. URLs in `sources.md`. "Unverified" means seen only in a search summary or the page would not load. Tracking features roll out gradually and change often: open the live page before acting on a detail.

## Default windows, so tests compare like with like

| Platform | Click window | View window | Views inside the headline Conversions number? |
|---|---|---|---|
| Meta | 7 days (link clicks only since March 2026); 1-day engage-through for non-link clicks | 1 day | Yes, on the default setting (practitioner reading of Meta's settings) |
| Google | 30 days (1 to 90) | 1 day; engaged view 3 days for web, 1 day for Demand Gen and PMax | Engaged-view conversions are in Conversions |
| TikTok | 7 days (search excerpt) | 1 day; engaged view-through (6 seconds, no click) is a setting whose default for web Sales isn't documented | Yes, including engaged view-through when on; split with custom columns |
| Pinterest | 30 days | 1 day | Yes, per the window chosen (a connector notice says 7/1, unverified) |
| Snapchat | 28 days (swipe) | 1 day, plus 2 days for engaged views of 5 seconds or more | Yes, on the default 28/1 |
| Microsoft | 30 days, last click | Optional, up to 30 days | No: views show separately under "View-through conversions" and "All conversions" |
| Reddit | 28 days | 1 day on the recommended click plus view setting | Yes, on the recommended setting |
| AppLovin | 7 days (192 hours), click only | 1 day, only in the "Clicks and views" mode | Depends on the mode; switching mode rewrites past numbers |
| ChatGPT ads | 30 days (7, 14 or 30) | 1 day (0 or 1) | No: reported separately; bidding and billing are click-based |

## Meta

- **Send both.** Meta: "Use the Conversions API in addition to the Meta Pixel, and share the same events using both tools", and send events "when they happen". Meta says the Conversions API is "less impacted than the Meta Pixel by browser loading errors, connectivity issues and ad blockers".
- **Fields.** `client_user_agent` is required for website events; send `external_id` and `event_id` on all events; `em`, `ph`, `client_ip_address`, `fn`, `ln` improve matching; refresh `fbp` and `fbc`, since cookie values change. Only matched events are used for attribution and optimization.
- **Dedup.** The browser `eventID` must equal the server `event_id`, with the same event name. "Events are only deduplicated if they are received within 48 hours" of the first. When the copies don't differ meaningfully, Meta generally keeps the first received. The fallback method (event name plus `fbp` and/or `external_id`) works only when the browser event arrives first.
- **Which counts are deduplicated.** Ads Manager counts are deduplicated and attributed. Events Manager "Total events" are not, and include organic traffic: never compare them with orders as a dedup check.
- **Match quality.** Event Match Quality is scored out of 10 per event. Practitioners: keep it at 7 or higher (CTC); no ROAS gain past about 7 in 29 accounts (Jetfuel). The Poor, OK, Good, Great bands are vendor bands, not confirmed as Meta's.
- **Reporting changes that look like breaks.** Since March 2026 click-through counts link clicks only; one 50-account comparison found reported 7-day-click ROAS fell 13% on average (practitioner). Since 12 Jan 2026 the Ads Insights API no longer returns 7-day view or 28-day view windows.
- **Lift tests** need "At least one high-quality conversions data source, such as Conversions API" (Meta).

## Google

- **Primary vs Secondary.** Primary actions feed the Conversions column and bidding. Secondary actions sit in "All conversions" for observation. GA4-imported actions are Secondary by default. Keep exactly one purchase source Primary per goal: the Google pages read describe no merge between a tag purchase and an uploaded purchase that are both Primary.
- **Non-purchase actions.** Google: "Non-purchase actions set to Primary with values can inflate conversion values."
- **Values.** Retailers should pass transaction-specific values. Conversion value rules change both reporting and Smart Bidding. Customer lifecycle goals add new-customer value to reported value: the "Original conv. value" column holds the unadjusted number.
- **Enhanced conversions.** Sends hashed email, name, address or phone. Web and leads merged into one on/off setting during Apr to Jun 2026; per trade press, Google Ads now accepts tag, Data Manager and API data at the same time. Google's pages give no lift number.
- **Offline uploads.** Click conversion uploads and enhanced conversions for leads moved to the Data Manager API on 15 Jun 2026. Developer tokens with no offline upload between 17 Dec 2025 and 15 Jun 2026 get an allowlist error (Google's API page; its help page says "January through June 2026" instead). For advertisers new to offline import, Google says start with enhanced conversions for leads.
- **Consent mode.** Basic blocks tags until consent and sends nothing if declined; Advanced sends cookieless pings. Modeling needs "700 ad clicks over a 7 day period, per country and domain grouping". Modeled conversions appear in the Conversions column. EEA traffic must pass `ad_user_data` and `ad_personalization`. Google reports consent mode uplift only after at least 7 full days, and only above a data threshold.
- **Reading dates.** The Conversions column is by click date; the "(by conv. time)" columns are by conversion date, the fair comparison with store orders (unverified page). Conversions can be reported up to 90 days after the click. Modeled conversions can take up to 5 days to settle (unverified).
- **Outages.** Data exclusions are only for conversion data outages. Exclude by click date and cover the conversion delay: Google's example is an upload issue 15 to 18 Oct with a 5-day delay, excluded 10 to 18 Oct. Don't remove the exclusion afterwards.
- **Why Google differs from the store (Google's list):** click vs conversion date; conversions up to 90 days after the click; look-back windows; count settings; Primary and Secondary; modeled cross-device conversions; view-through not in Conversions by default; invalid traffic removed; only conversions with a Google Ads interaction count.

## TikTok

- Run Pixel and Events API together and send the same `event_id` through both. Same-channel duplicates with the same event and ID within 48 hours are deduplicated; Pixel-to-Events API matches arriving after 5 minutes and within 48 hours are merged or deduplicated; TikTok keeps the first event. No dedup is needed if each event type goes through only one channel.
- Match keys: hashed email and phone (SHA-256, email lowercased, phone in E.164), `external_id`, the `_ttp` cookie, `ttclid`, plus IP and user agent on server events (pages read as search summaries).
- The Shopify app has three data-sharing levels: Standard (pixel only), Enhanced (pixel and Events API), Maximum (adds advanced matching and more). Pick Enhanced or Maximum (unverified).
- Attribution settings can't be changed once an ad group is published.
- GMV Max "optimizes both paid and organic traffic", so its reported ROI includes organic sales.

## Pinterest

- Pinterest tells advertisers to run both the Conversions API and the tag; its own data: 9.0% better average CPA and 23.7% more attributed conversions with both.
- Dedup on `event_id`, with the same event name; duplicates removed within 48 hours; use the order number for purchases; offline events can't be deduplicated (search summary).
- Product IDs in events must match the catalog. Don't install the Shopify app on top of a manually added tag.
- Pinterest's Shopify app reports last-click conversions only, so Shopify shows fewer Pinterest orders than Pinterest does (search summary).

## Snapchat

- Snap: "We recommend our web advertisers implement Conversions API alongside a Pixel integration."
- Dedup: pixel `client_dedup_id` must equal Conversions API `event_id` for the same pixel, identical strings including case, same event name, 48 hours. For purchases also send `transaction_id` (pixel) and `order_id` (API). Traps Snap names: auto-generated IDs the server can't match; a session ID reused across events (collapses real conversions); hard-coded, short or timestamp IDs (search summary).
- Hash: normalize, then SHA-256 lowercase hex.

## Microsoft Advertising

- Microsoft recommends the UET Conversions API together with the UET tag, not instead of it. Batches up to 1,000 events; `eventTime` within the last 90 days.
- Dedup: the same `eventId` and `eventName`, on the same UET tag ID, for the browser event and the server event. No dedup window is published.
- Send `msclkid` whenever you have it and store the latest for 90 days. Restate or retract (refunds) need a `transactionId`; without them refunded orders stay in Microsoft's revenue.
- A server event without `adStorageConsent` is treated as consent granted.
- Access is disputed: Microsoft's guide has no beta label, while practitioners reported per-account pilot approval in Aug 2026. Check in the account.
- The Microsoft Channel app for Shopify adds the UET tag to every page; adding a manual tag too can double count (practitioner).

## Reddit

- Run the pixel and Conversions API with deduplication; reusing one conversion ID across many events marks them as duplicates.
- Conversions API events must arrive within 7 days.
- Dynamic product ads need product IDs that match between catalog and pixel, with value and currency on Purchase.

## AppLovin

- Click IDs `aleid` and `alart` are appended to the destination URL automatically. Redirects are "the most common cause of dropped tracking parameters"; the symptom is "an extremely high bounce rate and near-zero downfunnel event conversions despite a normal click-through-rate".
- The pixel stores `aleid` in the `_axeid` cookie; without the pixel, store it server-side with a one-year expiry. The Conversion API requires `aleid` "if present in the URL".
- Send the same `dedupe_id` from pixel and server; a server event more than 5 minutes after the first with the same ID is dropped. Events from private IPs or localhost are ignored; one bad event fails a whole batch of up to 100.
- Validate the pixel with AppLovin's Pixel Helper. The reporting API is in UTC. Switching attribution mode rewrites past numbers in the UI.

## ChatGPT ads

- Pass `oppref` on server events, or click matching is lost. Send events that lack `oppref` too, or view-through drops out.
- Pixel `event_id` must equal the API `id`, with the same `custom_event_name`, or the event double counts.
- `amount` is an integer in minor units; events must be under 7 days old; one bad event fails the whole batch of up to 1,000.
- Keep paid ChatGPT clicks apart from organic ChatGPT referral traffic in analytics.
