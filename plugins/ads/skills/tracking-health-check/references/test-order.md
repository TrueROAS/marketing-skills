# Test order and daily check

A method, not a platform rule. It proves the setup end to end on one real order and then keeps watching it with one number per platform.

## Before the test

1. Write down the current state per platform: which tools send purchases (browser tag, server API, partner app), which Google actions are Primary, and the attribution setting.
2. Pick a cheap product you can refund. A 100% discount order may carry a value of zero and prove nothing about values.
3. Note the time and your time zone. Some platforms report in UTC or by impression time.

## The test

1. **Click path.** Open a live ad's final URL with its UTM parameters and the platform's click ID parameter added with a dummy value (for example `ttclid` on TikTok, `msclkid` on Microsoft, `aleid` on AppLovin; check each platform's help page for its exact name). Walk through product page, cart and checkout. At each step the parameters must still be in the URL or stored by the tag. If one disappears, find the redirect that drops it.
2. **Buy.** Place the order with an email you can recognise. Note the order ID and net value (ex VAT, after discount).
3. **Store side.** The order shows the UTM source, medium and campaign (or landing page and referrer). If the store or analytics credits a payment gateway or checkout domain instead, fix the referral exclusions.
4. **Browser and server events.** In each platform's events or diagnostics view (Meta Events Manager, AppLovin's Pixel Helper, Pinterest's deduplication view, Snapchat's event quality page, and so on), the purchase arrives from both the browser and the server; where the view shows event IDs, they match, with the same event name. Value and currency are right. For ChatGPT ads the value is an integer in minor units.
5. **Counting, not attribution.** A dummy click ID won't attribute the order to an ad, so ad reports won't show this order, and Meta's Events Manager totals aren't deduplicated. The dedup proof is step 4: both copies arrive with the same event ID and event name. Whether the platform then counts each real order once is checked by the daily ratio below (test 4 in SKILL.md).
6. **Refund** the order and mark it as a test so it stays out of every analysis. Check the refund reaches platforms that support it (Microsoft retracts with the transaction ID).

Repeat after any change to theme, checkout, apps, tag manager, consent banner, domain or redirects: each can move or remove a tag.

## The daily check

| What | How | Act when |
|---|---|---|
| Ratio per platform | Platform purchases / store orders (or the gap ratio on revenue), complete days only | Outside the platform's normal range: check tracking before any budget decision |
| Normal range | 10th to 90th percentile of the ratio over at least 6 past weeks; restart it from the date of any tracking fix | Under 6 weeks of history: treat it as provisional |
| Quiet actions | Conversion actions at 0 that were above 0 last week | Any: name it first, treat that platform as unreliable from that date |
| Tagging | Live ads without UTMs or tracking templates | Any ad with spend |
| Small stores | Under about 20 orders a day | Read weekly, not daily |

## A dated log

Keep one line per tracking change: date, platform, what changed, expected effect on the ratio, actual effect after a week. Every later diagnosis, audit or waste hunt starts by reading it.
