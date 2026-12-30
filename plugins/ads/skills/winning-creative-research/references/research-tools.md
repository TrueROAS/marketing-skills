# Research tools and the competitor teardown

Last checked: 5 Nov 2026. Sources with URLs are in `sources.md`. Ad libraries change their fields often; open the tool's help page before relying on a detail.

## Meta Ad Library

What it shows:
- **Outside the EU.** Practitioner Jon Loomer: for most ads, the ad and whether it is active, "and that's pretty much it". No spend, no results.
- **Ads delivered in the EU.** Loomer: targeting (location, age, gender), total EU reach broken down by country, age and gender, the beneficiary and payer, and how many ads use the same creative and text.
- **Archive.** Meta's transparency page (read only as a search excerpt): EU and UK ads are shown while active and archived for one year after the last impression; political and issue ads stay seven years.
- **Start date.** The "Started running on" date and the "multiple versions" label are visible in the tool and described in third-party guides, but were not found in Meta's own docs this pass.

How to use it for research:
- Search each competitor's Page. Where the brand sells in the EU, switch the location to an EU country to see reach.
- Record the creative, copy, format, first-seen date, the number of versions, and EU reach where shown.
- With an ads MCP server or tool that can search the Ad Library, pull the same fields; never guess a field that is not returned.

## Does a long-running ad mean a winner?

- Vendor guides use thresholds such as 14 days "likely profitable", 30+ days "almost certainly", 60+ days in others. None publishes a validation.
- Vendor lifespan figures conflict: a median of 4 days in one dataset (AdSpyder, 24,650 ads), 17 days in another (BrandMov), 51 days for stopped ads in a third (ShortsIntel, 546 ads). All read as search excerpts.
- The best check found is Motion's own-account data (Creative Benchmarks 2026: 578,750 creatives, 6,015 accounts, $1.29B Meta spend, 1 Sep 2025 to 1 Jan 2026). Motion's definitions: a winner spent 10x the account's median and at least $500; a mid-range ad spent for 28+ days without becoming a winner; a loser stopped before 28 days.
- Per spend tier, 38.0% to 46.0% of creatives were mid-range (28+ days, not a winner) and 3.7% to 8.2% were winners.
- Math: among ads still spending at day 28, at most 3.7 / (46.0 + 3.7) = 7.4% were winners for accounts under $10k a month, 8.1 / (38.0 + 8.1) = 18% for the large tier, and 8.2 / (39.6 + 8.2) = 17% for accounts over $1M a month. It is an upper bound, because some winners ran less than 28 days.
- Reading: survival screens out fast failures (about half of ads stop before 28 days) but most survivors are middling. Treat duration as "not a loser", never as "a winner".

**Signs of scale** (our inference, not validated):
1. EU reach in Meta Ad Library, a real magnitude.
2. The same creative used across many ads or ad sets.
3. The same concept relaunched in new versions over months.
4. A large share of the brand's active ads in one concept family.

## TikTok Creative Center and Commercial Content Library

- **Top Ads** (TikTok help, updated May 2025): "a collection of high-performing creatives that can be filtered by Region, Industry, Campaign Objective, and more". All included ads "are authorized by advertisers", so it is an opt-in sample. Each ad has "a second-by-second, frame-by-frame graph" of engagement. The graph's metrics (CTR, CVR, clicks, conversions, remain) are indexed 0 to 100, not raw values (search excerpt). Use the graph to see where viewers drop, not to rank ads by sales.
- **Keyword Insights** (Social Media Today, Mar 2023): common words and phrases in TikTok ads, how often each is used, the average CTR of ads using it, whether it appears as on-screen text or voiceover, with 7, 30 or 120-day filters. The article's advice: find the phrases, then watch the ads themselves for ideas on how to use them in the script, ad text and overlays.
- **Top Products**: trending products in TikTok ads, filterable by region, category and time frame. Third parties list popularity, CTR and CPA among the metrics (search excerpt; not confirmed on TikTok's page).
- **Commercial Content Library** (EU Digital Services Act repository): ads shown in the EU and EEA, with first and last shown dates, an estimated range of unique users reached, a targeting summary and a country split, no account needed (third-party guides, search excerpt). The European Commission's preliminary view in May 2025 was that TikTok's ad repository fell short of its legal duties (press, search excerpt).

## Google Ads Transparency Center

- Google: a searchable repository of advertisers and their ads (Search, Display, Gmail, YouTube), filterable by date and location. For some countries or regions it adds targeting information, the "Total number of recipients for each ad" and a topic label. API access exists for EEA ads.
- No spend. Verified advertisers show a legal name and location (practitioner, search excerpt).
- Use the EEA view for reach.

## Competitor teardown (practitioner practice, assembled for this skill)

1. List 5 to 10 direct competitors and about 5 adjacent brands that sell to the same buyer.
2. Pull their active ads: Meta Ad Library (EU view where possible), TikTok Top Ads by industry and objective, Google Ads Transparency Center.
3. Keep ads with a sign of scale, not just age.
4. Tag each with the same tag set used for the brand's own ads (`tagging-and-cohorts.md`).
5. Count which angles and formats repeat across brands, and note what nobody covers.
6. Write hypotheses, not copies: "the category leans on X, nobody does Y; test Y". Never copy a competitor's wording, footage or claims.

Recording sheet, one row per competitor ad:

```
brand | link | first seen | still active | EU reach | versions | concept family | angle | hook tactic | format | asset type | spokesperson | first frame | offer | length | ratio | sound | scale signals (0 to 4) | note
```

## Customer words as hook sources

- Collect review sentences, ad comments, support tickets and post-purchase survey answers.
- Group them by the job the product does, the objection, and the outcome.
- Turn the most frequent exact phrases into first-line hooks, and test one phrase per concept (practitioner method; no dataset tests it directly).
- Evidence for reviews is page evidence, not ad evidence: the Spiegel Research Center (2017) found a product with five reviews was 270% more likely to be bought than one with none, on product pages.
- A complaint supports a pain angle, never a number. Do not turn a review into a claim the brand cannot prove.
