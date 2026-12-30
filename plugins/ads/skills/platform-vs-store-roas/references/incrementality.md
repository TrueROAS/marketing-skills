# Incrementality: did the ads cause the sales?

Attribution says which ads were near a sale. Incrementality asks what would have happened without them. Use attribution to rank ads and channels against each other, and experiments to decide how much each channel deserves in total.

## What the research says

- **Observational methods miss.** 15 Facebook randomised experiments covering 500 million user-experiment observations: observational methods "often fail to produce the same effects as the randomized experiments, even after conditioning on extensive demographic and behavioral variables" (Gordon, Zettelmeyer, Bhargava, Chapsky, Marketing Science, 2019).
- **They tend to overstate.** 663 Facebook experiments: median measured lift was 29%, 18% and 5% for upper, mid and lower funnel. Double machine learning estimated 83%, 58% and 24%; propensity matching 173%, 176% and 64% (Gordon, Moakler, Zettelmeyer, Marketing Science, 2023; the authors were part-time Meta employees).
- **Even experiments are wide.** 25 retail field experiments: the median 95% confidence interval on ROI was more than 100 percentage points wide (Lewis and Rao, QJE, 2015).
- **Brand search can be near zero.** eBay's brand keyword ads had no measurable short-term benefit when stopped; traffic shifted to the organic result. Non-brand ads mostly reached frequent buyers; new and infrequent users were the ones influenced (Blake, Nosko, Tadelis, Econometrica, 2015).
- **Vendor data on Meta (Haus, which sells geo tests):** 640 Meta tests from 2024 to mid-2025, average advertiser spend $14M a year on Meta. Average lift to the primary KPI was 19%. For DTC-only brands, 7-day-click attribution under-reported incrementality by 15% on average. Average test length was 18.6 days plus an 8.8-day post window.
- **Meta's own view:** a Meta white paper (28 May 2025; 307 studies, 54 advertisers) argues rules-based attribution undervalues Meta by 31% at the median. Meta sells the ads, so read it as one side.

Different accounts get different answers. That is the reason to test your own.

## Methods

| Method | What it is | Minimums found | Notes |
|---|---|---|---|
| On/off (pause) test | Pause a channel for a period, watch total store orders | None formal | The test small brands actually run. Confounded by seasonality, other channels and the learning restart: on Meta, pausing an ad set for 7 days or longer is a significant edit. Meta warns against "testing informally, such as by turning ad sets or campaigns on and off manually" |
| Google Conversion Lift, user-based | Platform holdout with a Bayesian readout | At least 1,000 observed conversions and USD 5,000 minimum campaign budget; 7-day minimum, 14+ days recommended; holdback 1 to 50%; not available to every account. A quality threshold of 150 treatment and 65 control conversions; 80% credible intervals; results from day 4; conversions can take 10 days to process | Search and Performance Max are now listed |
| Google Conversion Lift, geo-based | Holdout by geography | Through a Google rep; single-country campaigns | Covers Search, Shopping and Performance Max |
| Meta Conversion Lift | Test group can see ads, control group cannot | Needs "at least one high-quality conversions data source, such as Conversions API". Spend and conversion minimums **not verified**: vendor sources disagree | Lift tests can raise CPM because of the control group |
| Meta Incremental attribution (a setting) | Meta's model of conversions "caused by" ads | None | A model, not a test. Vendor evidence on it has reversed over time |
| TikTok Conversion Lift Study | Test and control audiences | "Exclusive managed service"; minimum spend not published | |
| Geo holdout, DIY or with a vendor | Turn ads off (or on) in some regions; compare with a synthetic control built from the others | Needs location, outcome and time data, and enough steady volume per region | Meta's open-source GeoLift helps pick regions by power and minimum detectable effect (its docs were read as search excerpts) |
| MMM: Google Meridian | Open-source Bayesian media mix model | National model: two years of weekly data is too little to estimate reliably; Google suggests three years as one option. About 4 data points per parameter is "too low"; about 15 gives "some directional information". Geo-level data improves power | Answers budget split and diminishing returns, not per-ad questions |
| MMM: Meta Robyn | Open-source MMM from Meta's marketing scientists | The paper recommends at least two years of weekly data (not re-verified) | Same |

## A simple geo holdout design

A starting design, not a standard. It combines GeoLift's documented inputs, Google's lift rules and one vendor's averages.

1. **One question, one channel.** For example: what happens to total store orders if Meta prospecting stops in some regions?
2. **Data.** Daily store orders (or new-customer orders) by region, from the store, not the platform. Use as long a pre-period as you have.
3. **Pick regions.** Split into test and control groups whose pre-period trends match. Keep the holdout small enough to afford and large enough to detect a change.
4. **Run time.** The vendor's average was about 19 days plus about 9 days afterwards for late buyers. Avoid Black Friday, Cyber Monday and big launches. For slow, view-led channels like TikTok, measure longer and include Amazon and retail sales where you can.
5. **Hold everything else fixed.** No other channel changes in the test regions.
6. **Read it.** Lift = (test actual - synthetic control) / synthetic control, with an interval. Turn it into an incrementality factor for the channel.
7. **Repeat** every 6 to 12 months or after a big structural change (a practitioner habit).

## Is the brand big enough?

**Example (made-up):** a holdout region at 10 orders a day for 21 days collects about 210 orders. Counting noise alone gives a 95% range of roughly plus or minus 14% around that count. Add day-to-day swings, and real lifts of 5 to 20% become hard to separate from noise.

| Size | Realistic choice |
|---|---|
| A few orders a day | New-customer numbers as the daily proxy; a careful on/off test anchored on total store orders; Meta's Incremental attribution setting as a free, labelled model |
| At least $5,000 test budget and about 1,000 conversions in the window | Google Conversion Lift; Meta Conversion Lift if eligible |
| Many regions with steady daily volume | Geo holdouts, DIY or with a vendor |
| Three or more years of weekly multi-channel spend | MMM, calibrated with experiments |

The thresholds between rows are judgement calls built from the minimums above. A practitioner puts it more bluntly: "A brand doing a handful of orders a day in the holdout cannot detect a realistic lift" (quote taken from a secondary summary; not re-read for this skill).

## Turning a result into a target

```
Incrementality factor (IF) = incremental revenue measured / revenue the platform reported for the test period
Platform ROAS target       = business ROAS target / IF
```

Practitioner example: an IF of 50% and a 2.0 aMER target means a 4x platform ROAS target. Treat any benchmark as provisional until your own test reaches significance.

## Post-purchase survey: a check on view-through

For a store too small for a holdout, the cheapest independent signal on view-heavy channels (TikTok, Pinterest, Snapchat, YouTube) and on word of mouth.

1. **Ask one question** at checkout or on the thank-you page: "How did you first hear about us?" Use a pick-list (each ad platform you run, Google search, a friend or family member, a podcast or creator, other) plus a free-text box.
2. **Read monthly**, by channel: survey share of orders, click-tracked share of store orders, and the platform's claimed share.
3. **Interpret.** A channel named far more often in the survey than in click tracking is likely under-credited by clicks; a channel whose platform claim is far above both is likely over-credited by view-through. Answers rely on memory, so discount them: read the shares as direction, not credit.
4. **Keep it separate.** Never add survey answers to attributed orders or use them to rewrite credit. Use them to decide which channel deserves a holdout test first.
5. **Sample.** A share on a few dozen answers is noise. Math (exact Poisson, 95%): 30 answers naming a channel could stand for a true 20 to 43.
