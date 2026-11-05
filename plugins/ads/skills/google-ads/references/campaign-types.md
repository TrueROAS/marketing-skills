# Campaign types for e-commerce

As of 5 Nov 2026. URLs for every fact are in `sources.md`. "Unverified" means seen only in a search summary.

## Performance Max (PMax)

**What it is.** One goal-based campaign that serves across YouTube, Display, Search, Discover, Gmail and Maps (Google).

**Routing.**
- Against Search: a Search exact-match keyword identical to the query is "prioritized to serve over Performance Max". Search themes have the same priority as phrase and broad keywords (Google). After a Search campaign moves to AI Max, its broad keywords no longer get exact-match priority, so Google suggests adding exact copies.
- Against Standard Shopping: no automatic priority since Oct 2024. When both can serve the same product, the higher Ad Rank serves. Rollout completed 23 Oct 2024 (Google's email and Ads Liaison, reported by Search Engine Roundtable).

**PMax vs Standard Shopping, the evidence disagrees.**
- Google: advertisers who moved from Standard Shopping to PMax "saw a 25% average increase in conversion value at a similar ROAS". Google recommends an experiment to check.
- Optmyzr (9,199 accounts, 24,702 campaigns, 7 Oct 2024): Standard Shopping had "fairly impressive wins" over PMax, and 82% of advertisers ran PMax alongside other types. Practitioners such as ZATO say they always keep Standard Shopping.
- How to decide: run both, or test one against the other with a campaign experiment. Keep Standard Shopping when you need product-level control or a clean Shopping read.

**Channel performance report.**
- Shows Search, Display, YouTube, Discover, Maps, Gmail and Search partners: impressions, clicks, conversions, value, cost and "results" for the goal's primary actions.
- Format filter: "Ads using product data" (Shopping ads on Search, YouTube Search, Maps, partners, plus dynamic remarketing), "Ads using video", "All ads".
- Status column flags feed issues, policy issues and budget limits.
- Uses each conversion action's own attribution model. Store visits are not split by channel. Data only after 6 Jun 2025.
- "You can't directly control budget allocation per channel." Google suggests allowing "a 1-2 week learning period after major changes" when reading it.

**Search terms.** Available for all PMax campaigns and through the API (Google). In Jul 2025 Google did not show cost per PMax search term, so CPA and ROAS per term could not be computed (Optmyzr). Not re-checked: look in the account.

**Negative keywords.**
- Campaign-level negatives work for all PMax campaigns and apply to Search and Shopping inventory only.
- Account-level negatives also apply to PMax.
- Campaign-level negative keyword lists can be shared across PMax campaigns (2025).
- The per-campaign limit is not on Google's page. Secondary sources say anything from 100 to 10,000: unverified, check the account.

**Brand exclusions.**
- Apply to Search, Shopping and YouTube search inventory in PMax. A checkbox lets Shopping ads keep showing on excluded brands (Google).
- Optmyzr (2024): 97% of advertisers did not use brand list exclusions, and results were "roughly flat" either way.
- PMax can still match fuzzy brand variants with exclusions on (Optmyzr). Check the search terms report after turning them on.

**Structure.**
- Up to 1,000 listing groups per asset group. More "is not a best practice"; "use custom labels to group items, and then target those labels" (Google).
- Use asset groups for themed assets or audiences. Products can be split across asset groups.
- Google says consolidate where you can, and split for different countries or languages, different budgets or ROAS targets, or product groups such as new products, top sellers, high margin or holiday.
- Run for "at least 6 weeks" before judging (Google).

**Settings Google recommends on, and their controls.**
- Text customization and Final URL expansion. Google claims Final URL expansion lifted conversions or value "by an average of over 9% at a similar CPA or ROAS" (Google's own number). Control it with URL exclusions, account negatives and brand exclusions.
- At least one video: Google reports a 12% average lift in conversions (Google's own number, not audited).
- Optmyzr found 92% use audience signals and 71% search themes, with results flat or mixed.

**Volume.** Google lists no conversion minimum for PMax on its Target ROAS page. Optmyzr found campaigns with 60+ conversions in 30 days did better in its sample; below that they did worse (practitioner).

**2026 additions** (practitioner report, Mar 2026): exclude first-party customer lists, a budget report inside the campaign, age and gender reporting, placement report split by network.

**Use PMax when** the feed is clean, conversion values are real and there is enough volume to pool.

## Standard Shopping

- Competes with PMax on Ad Rank since Oct 2024.
- Target ROAS needs "at least 15 conversions in the past 30 days" (Google). Lower the target for volume, raise it for efficiency.
- **AI Max for Shopping** (announced 30 Apr 2026): text customization from feed attributes, Final URL expansion (can be turned off) and "Optimal Format Selection" (text ad or Shopping ad per query). Google's post gives no Shopping results and no date for general availability; trade press calls it a beta. Treat as opt-in and test it with an experiment.

## Search and AI Max for Search

- **AI Max is a layer, not a campaign type.** It adds search term matching (broad plus keywordless), text customization and Final URL expansion. Controls: brand inclusions (campaign and ad group), brand exclusions (campaign), URL inclusions and exclusions, locations of interest. The search terms report shows an "AI Max" match type and a source column (Google).
- "AI Max won't be effective if campaigns are limited by budget" (Google).
- **Status.** Reported out of beta on 15 Apr 2026 (unverified). Google moved the campaign-level broad match setting and automatically created assets to AI Max from Sep 2026, and Dynamic Search Ads move in Feb 2027 (Google blog, updated 11 Jun 2026).
- **Results disagree.**
  - Google: the full suite gives "an average of 7% more conversions or conversion value at a similar CPA/ROAS" against search term matching alone, from "Google internal data, 2026; for non-Retail advertisers". Retail is excluded.
  - Smarter Ecommerce, 250+ retail campaigns (reported by PPC Land, May 2026): AI Max conversions came at roughly 35% lower ROAS than other match types in the same campaigns.
  - How to decide: run AI Max as a campaign experiment, compare the "AI Max" match-type rows with break-even ROAS, and keep exact copies of the keywords that matter.
- **Brand exclusions on Search** moved into AI Max on 27 May 2025. New brand lists on a Search campaign need AI Max on. PMax is not affected.
- **Ads in AI Overviews and AI Mode**: reported as eligible for PMax, Shopping and broad-match Search including AI Max, with no separate reporting and no opt-out (unverified).
- **Role in e-commerce:** brand (exact match, own campaign) and non-brand category or problem terms where you want query control PMax doesn't give.

## Demand Gen

- **Budget.** Two Google pages give two multiples: "at least 10 times your target CPA" (performance guide) and "at least 20 times your average target CPA" (low-budget page). The low-budget page also says "at least $100 USD per day, per ad group will help avoid a cold start" and "at least $500 USD per ad group, per day will help drive effective and efficient performance", and "Ad groups with more than 50 conversions perform better".
- **Judging.** Google: "at least 50 conversions" for a foundation; wait for "at least 30-50 conversions" before evaluating changes; avoid changes for "approximately, a month"; look back about 30 days.
- **Value bidding** needs 50 conversions with value in the past 35 days (10 in the past 7), or 100 across all Demand Gen campaigns (Google).
- **E-commerce setup.** Connect the product feed; run all channels unless there is a reason not to. Channel controls per campaign: YouTube (including Shorts), Discover, Gmail, Display (Google, Jan 2025).
- Demand Gen has "platform-comparable" columns that include view-through conversions (Google, Jan 2025). Don't compare them with click-based numbers.
- **Google's ROAS claim:** 58% higher ROAS than video action campaigns, from a Nielsen MMM meta-analysis Google commissioned (2024, 53,153 campaigns). Vendor-commissioned.
- **Absorbing other types.** Video action campaigns could not be created from Apr 2025, were auto-upgraded to Demand Gen from Jul 2025, and the last were upgraded by Apr 2026 (Google's page, unverified). Standalone Display campaigns are being retired into Demand Gen (announced 26 May 2026; end of creation reported as late 2026 or Jan 2027; trade press, unverified).
- **Use it** for prospecting and product-feed video once Search, Shopping and PMax are healthy and the budget meets Google's floor. Below the floor, read it as reach, not as a conversion test.

## YouTube

- Conversion-focused YouTube now runs through Demand Gen or PMax.
- **Engaged-view conversions (EVC):** at least 10 seconds of a skippable in-stream ad (or all of it if shorter); 5 seconds for in-feed; 5 seconds or a CTA click for Shorts. Default EVC window 1 day for Demand Gen and PMax, 3 days for web conversions generally. EVCs are included in the **Conversions** column. Split them out with Segment, Conversions, Ad event type (Google).
- **Branded searches** metric (beta): counts brand searches on Google and YouTube after an ad view, reporting only, for YouTube and Demand Gen (unverified).
- Click-based tools never see a view-only buyer, so YouTube will look weaker in store data than in Google. That gap is expected. Test it with Conversion Lift or a region test when the budget allows.
