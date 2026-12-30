# Creative metrics, fatigue and diversity

Last checked: 5 Nov 2026. Sources with URLs are in `sources.md`.

## Hook rate and hold rate

- **Hook rate** = 3-second video plays / impressions.
- **Hold rate** = ThruPlays / impressions.
- **3-second-to-ThruPlay retention** = ThruPlays / 3-second plays. Some people call this hold rate, so always state which formula you use.
- ThruPlay is commonly described as a play of 15 seconds, or to the end if the video is shorter. Meta's own Help Center wording was not verified here.
- Meta's engage-through attribution uses a different threshold: a video played 5 seconds (or 97% of a shorter video). Do not mix it up with the 3-second metric.
- TikTok's engaged view-through uses a 6-second view.

**Benchmarks (practitioner).** Biddy, 479 video ads, 17 US accounts, $10.1M spend, Jun to Aug 2026:

| Metric | Median | Middle 50% |
|---|---|---|
| Hook rate | 20.9% | 14.2% to 30.4% |
| Hold rate | 4.6% | 3.0% to 7.3% |

- The top 10% of hook rates were 44.8% or more.
- Within accounts, hook rate was nearly uncorrelated with spend.
- The top hook-rate quartile had about 1.5x CTR but about 1.4x CPM, and "didn't have a lower cost per purchase".
- Use your own account median as the baseline. Benchmarks from other accounts only say whether you are far off.

## Diagnose by stage

Math: CPA = CPM / (1,000 x CTR x CVR), with CTR as link clicks per impression and CVR as purchases per link click. A CPA gap between two ads is a product of these stage ratios, so find which stage differs.

| Stage | Measure | If weak |
|---|---|---|
| Stop the scroll | Hook rate vs account median | First frame and opening |
| Keep watching | Hold rate or retention | Body and pacing |
| Click | Link CTR | Offer and call to action |
| Page loads | Landing page views / link clicks | Not creative. Foxwell flags a slide to 60 to 70% as a real problem; check page speed, tracking, accidental taps and product browsing |
| Buy | Purchases / landing page views | Not creative: page, price, offer, checkout |
| Price of attention | CPM | Auction and ad quality. Meta ranks on bid, estimated action rates and ad quality, and says "Engaging in clickbait and engagement bait does not improve ad performance" |

Only stages with enough events get a verdict: use the rate formulas in `statistics.md`. When a number is surprising, check tracking before blaming the creative.

## Fatigue

**Meta's definition** (ad sets with one creative):
- Meta considers "all recent exposures of the ad's image or video, including those from other campaigns from your Page", and compares the ad's cost per result with your past ads.
- **Creative limited:** cost per result above past ads but under 2x.
- **Creative fatigue:** cost per result "more than or equal to twice as much as ads you ran in the past".
- Meta's recommendations: create a "materially different" new ad ("keeping your original ad active ... may maximize results"), expand the audience, or try Advantage+ creative.
- A pre-launch warning appears if fatigue may occur in the first 7 days.

**Practitioner signals:** frequency climbing, CTR falling week over week, CPM rising with flat conversions. Foxwell Digital: "falling CTR, concentrated frequency" point to real problems, while "A steady CTR with rising CPA is usually healthy exploration." No sourced frequency threshold exists; do not quote one as a rule.

**TikTok (read only as search excerpts, verify):** the small-business creative playbook says refresh every 2 to 4 weeks, or sooner if CTR or view rate falls; TikTok's Creative Codes material warns not to swap creative too early; no 7-day rule was found. Ads Manager tools reportedly include Smart Creative, Creative Fatigue Diagnosis and Auto Refresh.

**Before calling fatigue,** rule out tracking, the store (site-wide conversion rate) and the auction (CPM across the account). Fatigue shows on one ad or family; a drop across all ads at once points to something account-wide.

## Wear-out against the ad's own best week

A method, not a platform rule. The numbers are starting values to tune per account.

| Step | Detail |
|---|---|
| Bucket | 7-day buckets per ad: impressions, reach, frequency, link clicks, 3-second plays. Daily frequency sits near 1 and reach cannot be summed across days, so daily data hides repetition |
| Eligible | Ad at least 7 days old; only weeks with at least 1,000 impressions; at least 2 such weeks |
| Peak | The ad's best week on link CTR (or hook rate for video) |
| Flag | This week 30% or more below the peak while 7-day frequency is 2 or more |
| Confirm | Cost per purchase over the same weeks. CTR down with a steady cost per purchase: "wearing out, not collapsed", keep it and prepare the replacement. Both down: replace |
| States | New (under 7 days), too little data, peaking, steady, wearing out |
| Lifespan | Median days from launch to the first worn week across worn ads; under 3 worn ads is only a hint. Plan a new ad about 7 days before that lifespan runs out |

Reading order for any fatigue question: hook rate trend, link CTR trend, CPM together with CTR, then frequency. Frequency alone never proves fatigue or saturation. Group near-identical variants into families before judging repetition, because Meta counts exposures of the same image or video across ads (practitioners add the same point).

Two kinds of wear-out (Braun and Moe, Marketing Science 2013): repetition (the same person sees the ad again) and copy wear-out (the ad ages over time). Pausing restores repetition wear-out. In their data, varying which creative each person saw by their history raised expected visits 12.7% and conversions 13.8%.

## Creative diversity

- **Meta (22 Apr 2025):** "Meta Andromeda has already led to an 8% improvement in ads quality." Creative diversification is "creating a wide range of ad creatives with different themes, messages, and visuals to cater to diverse audience segments". "The biggest constraint you can put on your Meta strategy is the constraints you place on your creative process." Meta also reports that Advantage+ creative image generation gave "11% higher click-through-rate and 7.6% higher conversion rate" (Meta's own figure).
- **Meta (Sep 2026, via Marketing Brew):** a spokesperson called diversification a "longstanding best practice"; Meta's guidance is "deliberately outcome-based (not model-specific), like 'diversify your creative, test, and let the system optimize'". Meta gave no recommended creative count. Relevant Audience: "Meta declined to explain how its models represent creative."
- **Creative diversity column (from about 26 Aug 2026, per CTC):** rates each ad set Low, Medium or High; Meta labels it "estimated and in development".
- **CTC's five dimensions (9 Sep 2026):** content style, messaging theme, hook type, format, spokesperson or visual identity. Each family should differ on at least 2 (3 of 5 for Q4). Colour, crop, headline or copy changes on the same base asset do not count, and neither does the same opening frame. This is CTC's reading; Meta's method is not public.
- **Practitioner reading of targeting:** Foxwell Digital (9 Oct 2026) reports buyers seeing the creative decide who sees the ad, with interest inputs treated as hints.

- **Meta (16 Dec 2025):** the system "groups together ads that share key visual and thematic attributes"; "When multiple ads look or feel alike, these are seen as variations of the same creative". Iteration is "two ads with identical visuals, but different text CTAs"; diversification is "two distinctly different pieces of creative". Meta asks for ads "truly different in look, feel, storyline, and message", and gives no count. This is stronger and more direct than the practitioner readings above.

## Volume

- Motion's 2026 creative benchmarks (578,750 creatives, 6,015 accounts, $1.29B Meta spend, 1 Sep 2025 to 1 Jan 2026): spend winners (10x the account's median spend and at least $500) were 3.7% of creatives in accounts under $10k a month and 8.2% over $1M. Motion: low hit rates are "a statistical feature, not a quality signal", and a spend winner can still lose money.

| Monthly Meta spend | Creatives tested per week | Hit rate |
|---|---|---|
| Under $10k | 2.8 | 4.0% |
| $10k to $50k | 4.1 | 6.4% |
| $50k to $200k | 6.6 | 8.1% |
| $200k to $1M | 11.2 | 8.6% |
| Over $1M | 18.8 | 8.8% |

- In Motion's medium tier, the top 25% of accounts tested 15.9 creatives a week against 6.6 for all, and found 2.0 winners a month against 0.7: "The ratio of winners to volume stays consistent; the absolute output doesn't." Association, not cause.
- Meta for Business (19 Nov 2024): at least 20 diversified ads in ASC, 20 to 30% of budget on testing new ads, new ads weekly.
- TikTok (search excerpt, verify): hook in the first 6 seconds and the content proposition in the first 3 seconds; skip long intros and logo animations.
- Meta's Reels and Stories safe zones: check Meta's current Ads Guide before producing. The percentages in circulation were not re-checked here.
