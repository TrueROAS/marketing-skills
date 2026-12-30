# False waste: data traps that fake waste or hide it

As of 5 Nov 2026. URLs in `sources.md`. "Unverified" means the claim was seen only in a search summary or the page would not load; check the live page before relying on it.

A first look at an account usually shows more "waste" than there is, and hides some that is real. Both come from counting. Run these before any money call. The full setup and proof procedure is the tracking-health-check skill.

## 1. Traps that make spend look wasted

| Trap | How to spot it | What to say |
|---|---|---|
| Lost tagging | The store-verified share of a platform's claim falls well below its usual level, for one platform or one campaign | "Can't judge, fix tagging." Judge that platform on its own numbers for the period, and show how much of its claim is view-only. A threshold is only an example (for instance under half of the claim); the account's own usual ratio is the baseline |
| Untagged ads | Many ads with real platform conversions and zero store-verified sales | "Can't judge, fix the tag", never "pause" |
| Sales keyed elsewhere | A campaign at zero while its channel has store sales | The sales are under another key (a UTM name, an old campaign); map them before judging |
| Partial ad-level coverage | Store sales matched to single ads add up to much less than the channel's store-verified sales | Per-ad and per-campaign returns read too low. Compare ads with each other, never with break-even |
| Payment and checkout domains | Orders credited to a payment gateway, a checkout domain or a login domain | They steal credit from the ad that brought the buyer. Exclude them as referrals in the analytics tool (GA4 calls these unwanted referrals; check its current help page), then re-read |
| Analytics can't see the clicks | GA4 sessions from a platform far below that platform's link clicks | GA4 then says the ads bring nothing. Check UTMs and click IDs. Consent loss and page speed also lower the ratio |
| Click IDs stripped by redirects | AppLovin names redirects "the most common cause of dropped tracking parameters"; the symptom it gives is "an extremely high bounce rate and near-zero downfunnel event conversions despite a normal click-through-rate" | Tracking, not waste. Fix the redirect, then judge |
| A signal went quiet | A conversion action records 0 after recording more than 0 the period before; or the share of orders traced to any source falls below its usual range | Name it first; treat that platform as unreliable from that date |
| Incomplete recent days | The newest days are low | End the window at least 3 days ago (a working rule). Google reports on the click date, says conversions can be reported up to 90 days after the click, and says to exclude the latest conversion-delay period; read the delay from the Days to conversion segment |
| Slow, view-led platforms | Pinterest says 75% of its conversions happen more than a week after exposure and "up to 95%" of tag conversions are views (its own 2022 figures). Haus found TikTok's lift kept arriving after the test, with extra sales on Amazon and in retail | A click-only shortfall on these platforms is **Test**, not waste. Judge over weeks, and with a holdout where the budget allows |
| The store, not the ads | Add-to-cart or checkout rate falls for most traffic sources, organic and direct included, while click costs hold | The site, offer or stock. Cutting ads won't fix it. If the store-wide rate fell but most sources held, a low-converting source grew (mix shift) |
| A sale or launch inside the window | Results moved with the calendar | Never read a sale period as the effect of an ad change |

## 2. Traps that hide waste by inflating results

| Trap | Platform says | Check |
|---|---|---|
| Two purchase actions counted | Google: Primary actions feed the Conversions column and bidding; GA4 imports are Secondary by default | More than one purchase action with counted conversions, or Google purchases above store orders. The Google pages read describe no merge between a tag action and an upload action, so treat two Primary purchase actions as a double count |
| Non-purchase actions counted | Google: non-purchase actions set to Primary with values "can inflate conversion values" | Any add to cart, page view or app event with counted conversions; report its share |
| Pixel and server both count | Meta deduplicates only on the same event ID and event name, within 48 hours. Events Manager "Total events" are not deduplicated and include organic traffic, so they are no dedup check | Meta purchases near twice the orders the store credits to Meta, with little view share |
| View and engaged-view credit | Meta's default is 7-day click, 1-day engage-through, 1-day view (practitioner reading of Meta's settings). Google engaged-view conversions sit in the Conversions column. TikTok engaged view-through (6 seconds, no click), when on, sits in Conversions; its default for web Sales isn't documented. Microsoft keeps views out of Conversions | Judge retargeting and video on click-through and store numbers. Split views out with each platform's columns |
| Added value | Google lifecycle goals add new-customer value to reported conversion value; the "Original conv. value" column holds the real number | Read ROAS on original value |
| Organic sales counted as paid | TikTok says GMV Max "optimizes both paid and organic traffic" and organic GMV can inflate reported ROI | Strip organic GMV before judging |
| Refunds still counted | Microsoft: refunded orders stay in revenue unless retracted with a transaction ID | Compare with net store revenue |
| Everyone claims the same order | Each platform sees only its own touches | When platform purchases summed exceed store orders, no single platform's ROAS can be taken at face value. Say "they can claim the same order", never "the platform lies" |

Doubling inflates rows that sell. It cannot create sales on a zero row, so zero-sale rows, wrong-intent search terms and spend that cannot sell stay judgeable while counting is being fixed.

## 3. Traffic quality against the store's own averages

Use when a placement, network, source or landing page looks suspicious. Compare each row with the store's own average, never with an industry benchmark. Starting points, not rules:

| Label | When (rows with at least 100 sessions) |
|---|---|
| Junk | Engagement under 3 seconds and bounce over 90% |
| Weak | Add-to-cart rate under half the store average, or bounce over 1.3x the store average |
| Strong | Add-to-cart rate and bounce at or better than average |

Add link clicks against landing page views per placement (accidental taps). A practitioner (Foxwell) treats outbound clicks to landing page views sliding to 60 to 70% as a real problem. A placement whose click rate is several times the account's median (for example 3x, on at least 1,000 impressions) with zero purchases is a candidate for accidental clicks. Junk labels say where clicks don't become visits; they never prove a placement's sales are worthless, because Meta's breakdown effect applies to sales by placement.
