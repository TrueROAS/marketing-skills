# Tagging ads and comparing groups

Last checked: 5 Nov 2026. Sources with URLs are in `sources.md`. The formulas are arithmetic and need no source.

## The tag set

One tag set for the brand's own ads and for competitor ads. One primary value per tag; "unclear" is allowed. Tag what is on screen.

| Tag | Values | Note |
|---|---|---|
| Concept family id | C01, C02, ... | Same angle and same visual approach. Keep the id the same across every copy, cut and placement version |
| Angle | Problem, outcome, comparison, objection answered, gift, social proof, price or offer, founder story, how it works, other | The argument the ad makes |
| Hook tactic | Question, bold claim, before and after, demo first, problem callout, newness, sale announcement, price anchor, urgency, customer quote, pattern interrupt, other | First 1 to 3 seconds. Motion publishes 25+ hook tactics; this is a short version |
| Format | Demo, unboxing, testimonial, founder, offer-first banner, before and after, us vs them, listicle, reaction, other | Motion's published visual formats include these |
| Asset type | Creator or UGC, studio, product image with text, text only, carousel, animation | Motion's published asset types include these |
| Spokesperson | Founder, customer, creator, celebrity, none | |
| Content style | Talking head, voiceover with b-roll, text on screen, static, other | One of CTC's five dimensions |
| First frame | Product visible y/n, face y/n, text overlay y/n | Describe the frame in one line too |
| Product in first 2 s | y/n | |
| Brand cue early | None, product only, logo, logo slate | |
| Offer | None, % off, bundle, free shipping, gift | |
| Length | Up to 10 s, 11 to 20 s, 21 to 40 s, over 40 s, static | Buckets chosen for this skill |
| Ratio | 9:16, 4:5, 1:1, 16:9 | |
| Sound | Voice, music, none; captions y/n | |
| Handle | Creator (partnership or Spark ad) or brand | |
| Season | Promotion window y/n | |

Origins: CTC's five creative dimensions (content style, messaging theme, hook type, format, spokesperson or visual identity) and Motion's published label sets (hook tactics, visual formats, asset types), plus first frame, offer, length, ratio, sound, handle and season added for this skill.

## Spreadsheet layout

One row per ad, own ads only for the money columns:

```
ad id | name | platform | ad set | launch date | attribution setting | spend | impressions | link clicks | 3-s plays | ThruPlays | platform purchases | store orders | store revenue | new-customer orders | share of ad set spend, first 14 days | <tag columns>
```

Then a pivot per tag value: count of ads, sum of spend, sum of purchases (store orders where available), sum of revenue. Add the CPA and its range.

Name ads so they pool later, for example `C07 | comparison | founder | video | 30s | v2 | T14`: concept id, angle, spokesperson, format, length, version, test id.

## Formulas (Google Sheets or Excel)

k = purchases, S = spend.
- Count, 95% range: lower `=IF(k=0, 0, GAMMA.INV(0.025, k, 1))`, upper `=GAMMA.INV(0.975, k+1, 1)`.
- CPA range: `=S / upper` to `=S / lower`.
- Rate range (hook rate, CTR): x successes out of n trials, `=BETA.INV(0.025, x+0.5, n-x+0.5)` to `=BETA.INV(0.975, x+0.5, n-x+0.5)`.
- Purchases needed per group to see a cost gap of R at 80% power: about `=16 / LN(R)^2`. 2x needs about 33; 1.5x about 97.
- Spend use ratio (Motion's measure): share of spend / share of ads, per group. Above 1 means Meta spends more on that group than its count. A "what Meta likes" signal only.

Noise reference (exact Poisson, 95%):

| Purchases seen | 5 | 10 | 20 | 30 | 50 | 100 | 200 |
|---|---|---|---|---|---|---|---|
| True count could be | 1.6 to 11.7 | 4.8 to 18.4 | 12.2 to 30.9 | 20.2 to 42.8 | 37.1 to 65.9 | 81.4 to 121.6 | 173.2 to 229.7 |

## Comparison rules

1. Same attribution setting, overlapping dates, same optimization event, same account. Prefer ads from the same ad set.
2. Same season. Motion's hook and format tables cover a window that includes Black Friday and Cyber Monday, so offer-led ads rank high there. Compare sale-week ads with sale-week ads.
3. Leave out never-tested ads: under about 1% of the ad set's spend in the first two weeks (a starting point, not a platform rule).
4. A group wins only when its whole CPA range beats the other's. Overlapping ranges mean no difference yet.
5. Within the brand's own account and season. Motion found leaders change by vertical, so another brand's winner is a hypothesis for yours.
6. Each in-platform result means "as the platform delivered it". Meta shows each ad to a different mix of people (divergent delivery), and a Meta-authored study found settings can reduce the imbalance in A/B tests but "no configuration guarantees eliminating" it. A lift test is the only causal answer about a format.

## Metric definitions

| Metric | Formula | Role | Note |
|---|---|---|---|
| Hook rate | 3-second video plays / impressions | Explains | TikTok has 2-second and 6-second views (search excerpt), so TikTok "hook rate" is not Meta's |
| Hold rate | ThruPlays / impressions (or ThruPlays / 3-second plays) | Explains | ThruPlay is commonly described as 15 seconds or to the end; Meta's own wording was not verified |
| Link CTR | Link clicks / impressions | Explains | Link clicks include on-Facebook destinations; outbound clicks count only clicks that leave Meta (practitioner, Jon Loomer) |
| Landing page view rate | Landing page views / link clicks | Not creative | Page speed, tracking, accidental taps |
| Conversion rate | Purchases / link clicks | Mostly page, price, offer | |
| Cost per purchase, ROAS | Spend / purchases; value / spend | Selects | Store-matched orders where possible |
| New-customer share | New-customer orders / orders | Context | From store data |
| Spend share | Ad spend / ad set spend | Meta's forecast | Not a result |
| YouTube engaged view | 10 s of a skippable in-stream ad, 5 s in-feed, 5 s or a click on Shorts | Explains | Google |

Typical Meta ranges (vendor data, Biddy, 479 video ads, 17 US accounts, $10.1M, Jun to Aug 2026): hook rate median 20.9% (middle half 14.2% to 30.4%, top 10% at 44.8% or more); hold rate (ThruPlays / impressions) median 4.6% (3.0% to 7.3%). Use the account's own median as the baseline. Do not call any CTR benchmark good or bad: published CTR medians conflict and use different click definitions.

## Volume of new creatives, by spend (Motion, vendor data)

| Monthly Meta spend | Creatives tested per week | Hit rate |
|---|---|---|
| Under $10k | 2.8 | 4.0% |
| $10k to $50k | 4.1 | 6.4% |
| $50k to $200k | 6.6 | 8.1% |
| $200k to $1M | 11.2 | 8.6% |
| Over $1M | 18.8 | 8.8% |

- In Motion's medium tier, the top 25% of accounts tested 15.9 creatives a week against 6.6 for all, and found 2.0 winners a month against 0.7. Motion: "The ratio of winners to volume stays consistent; the absolute output doesn't." Association, not cause.
- Hit rate is per account, unweighted, and says nothing about profit.
- Meta for Business (19 Nov 2024): launch new ads weekly, at least 20 diversified ads in an Advantage+ shopping campaign, 20% to 30% of budget on testing new ads.
