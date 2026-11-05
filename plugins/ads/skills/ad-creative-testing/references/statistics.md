# Statistics for creative tests

Everything here is arithmetic you can check. It assumes purchase counts behave roughly like Poisson counts, which is the best case: real ad data is noisier, because delivery shifts day to day and order values vary.

## How noisy is a purchase count?

Exact 95% ranges (Garwood method) for the "true" count behind what you saw:

| Purchases seen | 95% range of the true count | As % of what you saw |
|---|---|---|
| 3 | 0.6 to 8.8 | -79% / +192% |
| 5 | 1.6 to 11.7 | -68% / +133% |
| 10 | 4.8 to 18.4 | -52% / +84% |
| 20 | 12.2 to 30.9 | -39% / +54% |
| 30 | 20.2 to 42.8 | -33% / +43% |
| 50 | 37.1 to 65.9 | -26% / +32% |
| 100 | 81.4 to 121.6 | -19% / +22% |
| 200 | 173.2 to 229.7 | -13% / +15% |

CPA range = spend / upper count to spend / lower count. ROAS range is at least as wide.

Example: an ad spent $400 and got 5 orders of $80, so ROAS 1.0x. The true order count could be 1.6 to 11.7, so true ROAS could be anywhere from about 0.3x to 2.3x. Against a 2.0x break-even, this ad cannot be judged yet.

## Identical ads look different

Two ads with exactly the same true performance, each expected to get a given number of purchases:

| Expected purchases each | Chance one shows at least 1.5x the other | At least 2x |
|---|---|---|
| 10 | 41% | 17% |
| 20 | 22% | 4% |
| 30 | 13% | 1% |

With four or more ads in an ad set, the best-looking one is very often just lucky. Treat a single-round winner as provisional until it repeats.

## How many conversions to tell two ads apart

Two ads, equal spend, 80% power, 5% two-sided error: conversions per ad needed is about **16 / (ln R)²**, where R is the cost ratio you want to detect. Turned round, with x conversions per ad the smallest gap you can reliably see is about **e^(4 / √x)**.

| Conversions per ad | 10 | 20 | 33 | 50 | 100 | 321 | 1,761 |
|---|---|---|---|---|---|---|---|
| Smallest reliable gap | 3.5x | 2.5x | 2.0x | 1.8x | 1.5x | 1.25x | 1.1x |

More arms make it worse: each extra arm splits the same budget and adds another chance of a lucky winner.

Budget per arm = conversions needed x expected CPA. Days needed = total test budget / daily test budget.

## Spreadsheet formulas (Google Sheets or Excel)

k = purchases, S = spend, x = successes, n = trials for a rate (for example 3-second plays out of impressions).

- Count, 95% range: lower `=IF(k=0, 0, GAMMA.INV(0.025, k, 1))`, upper `=GAMMA.INV(0.975, k+1, 1)`.
- CPA range: `=S / upper` to `=S / lower`.
- Rate, 95% range (hook rate, CTR, conversion rate): `=BETA.INV(0.025, x+0.5, n-x+0.5)` to `=BETA.INV(0.975, x+0.5, n-x+0.5)`.
- Quick rate check: a 20% hook rate on 1,000 impressions is about plus or minus 2.5 points; on 3,000 impressions about plus or minus 1.4 points.
- Two ads, exact test: ad A got a purchases on spend Sa, ad B got b on Sb. Let n = a + b and p = Sa / (Sa + Sb). If the ads have equal CPA, a behaves like Binomial(n, p). Chance of seeing a or fewer by luck: `=BINOM.DIST(a, n, p, TRUE)`. Chance of a or more: `=1 - BINOM.DIST(a-1, n, p, TRUE)`.
- Zero purchases: if an ad's true CPA equals your target, the chance it gets zero purchases after spending m times the target CPA is `=EXP(-m)`: about 14% at 2x, 5% at 3x.

## Pooling by concept family

Single ads rarely reach readable volume. Tag each ad with its family (same angle and format, any hook or edit) and sum spend and purchases per family. A family of five ads with 10 purchases each reads like one ad with 50.

Name ads so they pool later, for example `C07 | comparison | founder | video | 30s | v2 | T14`: concept id, angle, spokesperson, format, length, version, test id. Keep the concept id the same across every copy and placement version.

## Stopping rules

- Fix the end date and the sample before launch, and look once at the end.
- Evan Miller's simulation: checking after every observation and stopping the first time a test "looks significant" gave a 26.1% false-positive rate, "more than five times" the nominal 5%. He calls it "sort of a worst-case scenario".
- Meta's A/B tests give a "confidence percentage" from simulating outcomes "tens of thousands of times", and Meta's current pages state no fixed threshold. Pick yours before launch and write it in the plan.
- Meta's built-in creative test gives no confidence level at all ("A confidence level is not included"). Compute ranges yourself with the formulas above.
