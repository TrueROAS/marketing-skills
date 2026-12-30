# Measuring a budget step

How to get a marginal ROAS you can act on. Sources are in [sources.md](sources.md); the arithmetic is in [math.md](math.md).

## Evidence ladder, strongest first

1. A concurrent control: extra budget in some regions only (a stacked spend test), or holdout, flat and scaled regions at the same time. Store-verified outcome.
2. Switchback weeks (high and low budget weeks on a schedule set in advance), or several before/after steps decided in advance, with enough orders.
3. A single before/after step: directional.
4. An MMM response curve near spend you have tried, calibrated with an experiment.
5. Platform simulators and planners.
6. A regression of daily revenue on daily spend that the platform paced.
7. Average ROAS plus headroom signals only.

Why day-level regressions sit near the bottom: platforms move spend toward high-demand days (Meta "may spend up to 75% over your daily budget on some days"; Google "might spend up to twice your average daily budget"), so spend rises on days that would have sold more anyway. In 15 large Facebook experiments, observational methods "often fail to produce the same effects as the randomized experiments". Use a regression only on spend changes you chose, as a rough prior.

## A before/after step, done properly

1. **Decide the step and the dates before you start,** not in reaction to a good week. Raising budget right after a lucky week builds regression to the mean into the read.
2. **Baseline = several weeks,** not the week that triggered the idea.
3. **Use complete weeks with the same weekdays.** Drop the newest days: conversions arrive late, and Google reports them on the click date.
4. **Skip the settling days.** Meta: wait at least 7 days after a goal change before evaluating; a budget change can reset learning "depending on the magnitude". Google: judge over "2 conversion cycles or a 2 week window (whichever is longer)" after a change; budget changes do not trigger Learning. TikTok: learning "typically declines after about 25 campaign results or 7 days".
5. **Measure store-verified revenue,** new-customer revenue for prospecting, next to the platform's number.
6. **Freeze everything else** (creative, targeting, promos, other channels) or write down what changed.
7. **Compute marginal ROAS with its range** (math.md section 4), adjusted for the calendar when an untouched series exists (section 6).
8. **Read once at the end.** Checking every day and stopping the first time it looks good or bad inflates false results. Stop early only for a tracking break or spend running far over plan.
9. **Re-baseline.** The new level is the next step's "before".

Haus, which sells incrementality tests, calls this a "sequential back-to-back" test, recommends it for most brands as "the least disruptive", and warns it "doesn't control for seasonality since the tests run at different times".

## Adding a control

- **Stacked spend test.** Keep business as usual everywhere and add budget in a subset of regions; compare regions. It gives "only the marginal read, not average efficiency". Haus warns Meta "may deprioritize regions with heavy spend" in the main campaign, so watch delivery.
- **3-cell test.** Holdout, flat and scaled regions at the same time. Controls for seasonality, but duplicated campaigns "may need time to exit the learning phase".
- **Google's geo experiment method** randomly assigns regions to treatment and control; incremental ROAS "is the slope of a curve of the response metric plotted against the underlying advertising spend". Pretests commonly run 4 to 8 weeks and tests 3 to 5 weeks.
- **Switchback.** Alternate budget levels by week on a fixed schedule. Ads carry over and platforms relearn, so use blocks of at least a week and drop the first days of each block.
- **Rest of the account.** Divide the changed campaign's before/after ratio by the same ratio for the rest of the account. Cheap, but the rest of the account absorbs any budget you moved and any spillover.

## Learn this account's own scaling record

Better than any generic step size: look back at past budget changes.

1. List every budget raise and cut from the change history, with date, size and budget type (campaign budget, ad set budget, Google bid strategy).
2. Bucket by size: under 15%, 15 to 30%, over 30%.
3. For each, compare the 7 days before with days 4 to 14 after (skip days 1 to 3), divided by the same ratio for the rest of the account. List anything else that changed in the window.
4. Report per bucket: the median settled change in cost per order or ROAS, and how many got better, stayed the same or got worse.
5. Fewer than 3 cases in a bucket is a hint, not a rule. Label each case's confidence by its order count (under 10 low, under 30 medium).

## Write the plan before the change

Every step gets a written plan, and Claude never changes the account unless the person asks. With a write-capable ads tool connected, show the plan and wait for a yes for each change.

```
Object:            <campaign or ad set, platform, budget type>
Now:               <budget, average ROAS, orders per week, on which number>
Change:            <new budget, or the dated steps to get there>
Read window:       <dates, after the settling days>
Metric:            <store-verified (new-customer) revenue and orders, plus the platform number>
Expected:          <marginal ROAS you expect and why>
Keep if:           <marginal ROAS range wholly above break-even>
Hold and extend:   <best estimate above break-even, range spans it>
Roll back if:      <best estimate below break-even after the window, or whole range below>
Stop early only if: <tracking break, or spend far over plan>
Nothing else changes on this object until the read is done.
```

A budget step is reversible within a week or two; a cut ad loses its learning. That is why a scale test can run on lower confidence than a cut.
