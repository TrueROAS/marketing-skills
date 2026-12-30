# Myths these skills correct

Rules that get repeated in courses, threads and other AI prompts, checked against what the platforms publish, studies and plain arithmetic. When someone states one of these, the skill named below corrects it once, plainly, and moves on.

Each entry gives the myth, what the evidence says, the source with the date it was read, and the skill that handles it. Platforms change their rules often: if a source below has moved on, open an issue or a pull request with the new page.

Last checked: 5 Nov 2026.

## Money and measurement

### 1. "Break-even ROAS is 1 divided by your gross margin."

Gross margin leaves out shipping, payment fees and returns, so it sets break-even too low and makes losing ads look profitable. Use contribution margin on the same revenue basis the ROAS uses; in a worked example with made-up numbers the gap is 1.58x (gross margin) against 2.0x (contribution margin).

Source: [Common Thread Collective, building useful measurements for profitability](https://commonthreadco.com/blogs/coachs-corner/building-useful-measurements-for-profitability), read 5 Nov 2026.
Skill: `break-even-roas`

### 2. "A 3:1 LTV to CAC ratio is the rule."

The 3:1 figure comes from SaaS, and its author calls it a guideline. For a store, compute lifetime value on contribution (not revenue), state the payback window, and decide on cash, not on a ratio from another industry.

Source: [David Skok, SaaS Metrics 2.0](https://www.forentrepreneurs.com/saas-metrics-2/), read 5 Nov 2026.
Skill: `break-even-roas`

### 3. "Add up what Meta, Google and TikTok report and you have your ad sales."

Each platform credits any order with one of its own clicks or views inside its own window, so two platforms can claim the same order and the total can exceed what the store sold. Meta itself says that when you use an outside analytics tool, you should evaluate performance there.

Source: [Meta Business Help, attribution models and settings](https://www.facebook.com/business/help/460276478298895), read 5 Nov 2026.
Skill: `platform-vs-store-roas`

### 4. "Meta always over-reports."

The gap goes both ways. A vendor's 640 Meta incrementality tests found 7-day click attribution under-reported incrementality by 15% on average for DTC brands, while academic work on Facebook experiments found observational methods overstated lift. Each account has to test its own.

Sources: [Haus, lessons from 640 incrementality experiments](https://www.haus.io/blog/the-meta-report-lessons-from-640-haus-incrementality-experiments) (published 28 Jul 2025) and [Gordon et al., 663 Facebook experiments](https://arxiv.org/abs/2201.07055), both read 5 Nov 2026.
Skill: `platform-vs-store-roas`

### 5. "Platform and store numbers should match. Any gap means tracking is broken."

Platforms count with their own windows and credit views the store cannot see, so a steady gap is normal for an account. Sources put a "normal" gap anywhere from 10 to 15% to 40 to 70%, which is why the account's own stable ratio is the baseline and a sudden jump is the alarm.

Sources: [Shopify Community thread on a 30% discrepancy](https://community.shopify.com/t/anyone-else-experiencing-30-conversion-discrepancy-between-google-ads-and-shopify-analytics/96159) and [Core PPC on Shopify attribution](https://coreppc.com/shopify/shopify-attribution-not-matching/), both read 5 Nov 2026.
Skills: `platform-vs-store-roas`, `tracking-health-check`

### 6. "If Events Manager's total purchases match my orders, deduplication works."

Meta says Events Manager's "Total events" are not deduplicated and include organic traffic, so they are not a dedup check. The check is a shared event ID between the pixel and the Conversions API, proved with a test order.

Source: [Meta Business Help, deduplicated and total events](https://www.facebook.com/business/help/337196340694086), read 5 Nov 2026.
Skill: `tracking-health-check`

### 7. "Server-side tracking replaces the pixel."

Meta says to use the Conversions API in addition to the pixel and to send the same events through both. The server side adds what browsers lose; it does not replace the browser tag.

Source: [Meta for Developers, Conversions API best practices](https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices), read 5 Nov 2026.
Skills: `tracking-health-check`, `meta-ads`

### 8. "My Meta ROAS targets from before March 2026 still apply."

Since about 18 March 2026, Meta's click-through attribution counts link clicks only, and other clicks moved to a 1-day engage-through window. One practitioner comparison of 50 accounts found reported 7-day-click ROAS fell 13% on average with no change in the ads, so targets set earlier need re-benchmarking.

Sources: [Meta Business Help, attribution settings](https://www.facebook.com/business/help/460276478298895) and [Common Thread Collective, why your Meta ROAS dropped overnight](https://commonthreadco.com/blogs/coachs-corner/why-your-meta-roas-dropped-overnight), both read 5 Nov 2026.
Skills: `meta-ads`, `diagnose-ad-performance-drop`

## Budgets and scaling

### 9. "Raise a Meta budget more than 20% and learning resets."

Meta publishes no percentage. It says a budget change may or may not be significant "depending on the magnitude": $100 to $101 is unlikely to reset learning, $100 to $1,000 may. Raising 20 to 25% at a time is a practitioner habit for stability, not Meta's rule.

Source: [Meta Business Help, about the learning phase](https://www.facebook.com/business/help/316478108955072), read 5 Nov 2026.
Skills: `meta-ads`, `will-it-scale`

### 10. "A 20% budget step will show whether a campaign scales."

A 20% step is safe for delivery and too small to measure. At 100 orders per window and a 3.0x ROAS, the 95% range on the marginal ROAS of a 20% step is about plus or minus 6x, so the step tells you nothing until several steps are read together or the step is bigger.

Source: arithmetic in [`will-it-scale/references/math.md`](plugins/ads/skills/will-it-scale/references/math.md), checked 5 Nov 2026.
Skill: `will-it-scale`

### 11. "Keep scaling while ROAS stays above break-even."

Profit peaks where the return on the last dollar (marginal ROAS) equals break-even, and at that point the average is still well above break-even. Scaling until the average reaches break-even spends the profit away. A study of 288 brands' TV advertising found most established brands over-invest at the margin.

Sources: [Google Meridian, ROI, mROI and response curves](https://developers.google.com/meridian/docs/basics/roi-mroi-response-curves) and [Shapiro, Hitsch and Tuchman, Econometrica 2021](https://econpapers.repec.org/RePEc:wly:emetrp:v:89:y:2021:i:4:p:1855-1879), both read 5 Nov 2026.
Skills: `will-it-scale`, `ad-budget-planning`

### 12. "A high ROAS on a small budget will hold when you scale it."

Picking the best of many noisy rows picks luck. In a simulation of 20 ads that all truly ran at 2.0x with about 10 orders each, the best-looking ad showed about 3.3x on average. Small spend also sits on the steep start of the curve and leans to warm buyers.

Sources: [Efron, Tweedie's formula and selection bias, JASA 2011](https://doi.org/10.1198/jasa.2011.tm11181) and the simulation in [`will-it-scale/references/math.md`](plugins/ads/skills/will-it-scale/references/math.md), both checked 5 Nov 2026.
Skills: `will-it-scale`, `cut-keep-or-scale`

### 13. "Move budget from the 1.5x campaign to the 3x campaign and you gain the difference."

That arithmetic treats average ROAS as if it were the return on the next dollar. The money moved earns the receiving campaign's marginal return, which is lower than its average, so every such projection overstates the gain. Measure a step instead.

Source: [Google, optimise for marginal ROI instead of average ROI](https://business.google.com/uk/accelerate/resources/articles/optimize-for-marginal-roi-instead-of-average-roi/) (Jan 2026), read 5 Nov 2026.
Skill: `ad-budget-planning`

### 14. "Raising a Google budget resets Smart Bidding's learning."

Google says budget, target, creative and targeting changes never trigger "Learning". A new bid strategy, adding or removing campaigns, or a conversion goal change does, and learning never lasts more than 7 days.

Source: [Google Ads Help, duration of the learning period](https://support.google.com/google-ads/answer/13020501), read 5 Nov 2026.
Skills: `google-ads`, `will-it-scale`

### 15. "The platform's budget recommendation tells me what more spend will bring."

Meta says Opportunity Score "does not reflect your actual or future performance, even if your score is high". Google's bid and budget simulators look back over recent days and are not shown when a campaign is limited by budget. Use them as hints, never as the marginal return.

Sources: [Meta Business Help, Opportunity Score](https://www.facebook.com/business/help/804913634782260) and [Google Ads Help, bid, budget and target simulators](https://support.google.com/google-ads/answer/2470105), both read 5 Nov 2026.
Skill: `will-it-scale`

### 16. "Turn off the placement, age group or hour with the worst cost per result."

Meta calls this misreading the "breakdown effect": a segment with a higher average cost per result can be the cheapest at the margin. Judge at the level the platform optimizes: the campaign with a campaign budget, the ad set with ad set budgets.

Source: [Meta Business Help, the breakdown effect](https://www.facebook.com/business/help/1364841787225722), read 5 Nov 2026.
Skills: `cut-keep-or-scale`, `find-ad-waste`

### 17. "Frequency above 3 means the ad is fatigued."

No platform publishes a frequency threshold. Meta defines fatigue on cost per result: "Creative fatigue" means cost per result at least twice that of ads you ran in the past. Read hook rate, click-through rate and cost per purchase against the ad's own best week before calling it dead.

Source: [Meta Business Help, creative fatigue and creative limited](https://www.facebook.com/business/help/1346816142327858), read 5 Nov 2026.
Skills: `ad-creative-testing`, `find-ad-waste`

### 18. "Paid brand search is always waste." (Or: "always worth it.")

A large study at eBay found brand keyword ads had no measurable short-term benefit: when they were paused, the traffic moved to the organic result. A weaker brand, or competitors bidding on the name, changes that. Test a pause or a bid cap and read total store sales.

Source: [Blake, Nosko and Tadelis, Econometrica 2015](https://faculty.haas.berkeley.edu/stadelis/BNT_ECMA_rev.pdf), read 5 Nov 2026.
Skills: `find-ad-waste`, `google-ads`

## Google and sale periods

### 19. "Add a data exclusion for Black Friday so Smart Bidding isn't confused."

Google says data exclusions are only for conversion data outages, such as a broken tag or failed uploads, not for promotions. Using one for a sale hides the very data the bidder needs.

Source: [Google Ads Help, data exclusions for conversion data outages](https://support.google.com/google-ads/answer/10276486), read 5 Nov 2026.
Skills: `sale-period-ads`, `google-ads`

### 20. "Set a seasonality adjustment for all of November."

Google built seasonality adjustments for "short events of 1 to 7 days" and says they may not work as well past 14 days. For longer promotions, change targets by hand.

Source: [Google Ads Help, about seasonality adjustments](https://support.google.com/google-ads/answer/10369906), read 5 Nov 2026.
Skill: `sale-period-ads`

### 21. "AI Max adds about 7% more conversions, so turn it on for the store."

Google's 7% figure is labelled as data for non-retail advertisers. An analysis of 250+ retail campaigns found AI Max conversions came at roughly 35% lower ROAS than other match types in the same campaigns. Run it as an experiment, and not on a campaign limited by budget.

Sources: [Google Ads and Commerce blog, AI Max](https://blog.google/products/ads-commerce/dsa-upgrade-to-ai-max-2026/) and [PPC Land on AI Max for Shopping, citing Smarter Ecommerce](https://ppc.land/google-brings-ai-max-to-shopping-campaigns-targeting-conversational-queries/), both read 5 Nov 2026.
Skill: `google-ads`

## Creative

### 22. "An ad that has run 30+ days in the Ad Library is a proven winner."

No validation of any day threshold exists. In one vendor's data on hundreds of thousands of Meta creatives, most ads still spending at day 28 never became spend winners. Age says the brand keeps paying for it, not that it makes money. Look for signs of scale instead.

Source: [Motion creative benchmarks 2026, methodology](https://runneth.com/library/research/creative-benchmarks-2026/methodology), read 5 Nov 2026.
Skill: `winning-creative-research`

### 23. "A high hook rate means a winning ad."

In a vendor sample of 479 Meta video ads, the top hook-rate quarter had about 1.5x the click-through rate and about 1.4x the CPM, and did not have a lower cost per purchase. Hook and hold rate explain where an ad loses people; cost per purchase picks the winner.

Source: [Biddy, hook rate benchmarks](https://www.biddyco.com/blog-posts/hook-rate-benchmarks-meta) (published 27 Sep 2026), read 5 Nov 2026.
Skills: `ad-creative-testing`, `winning-creative-research`

### 24. "The ad Meta spends the most on is the best ad."

Spend follows Meta's prediction of what will convert, not proof that it did, and a spend winner can still lose money. Compare groups of ads on cost per purchase, with a range, on store orders where possible.

Sources: [Motion creative benchmarks 2026, methodology](https://runneth.com/library/research/creative-benchmarks-2026/methodology) and [Meta, demystifying creative diversification](https://www.facebook.com/business/news/demystifying-creative-diversification) (16 Dec 2025), both read 5 Nov 2026.
Skills: `winning-creative-research`, `ad-creative-testing`

### 25. "New headlines and colours on the same video add creative diversity."

Meta says its system groups ads that share key visual and thematic attributes, and that ads which look or feel alike are seen as variations of the same creative. A new concept changes the angle and at least one more of format, first frame, spokesperson or visual style.

Source: [Meta, demystifying creative diversification](https://www.facebook.com/business/news/demystifying-creative-diversification) (16 Dec 2025), read 5 Nov 2026.
Skills: `ad-creative-testing`, `creative-brief`, `meta-ad-copy`

## Copy, email and offers

### 26. "Meta primary text is 125 characters and the headline 40, on every placement."

Meta's ads guide gives text recommendations per placement, and they differ: for a Facebook Feed image it recommends 50 to 150 characters of primary text and a 27-character headline; for an Instagram Feed image, 125 and 40. Check the placement's current page.

Source: [Meta ads guide, Facebook Feed image](https://www.facebook.com/business/ads-guide/update/image/facebook-feed), read 5 Nov 2026.
Skills: `meta-ad-copy`, `copy-check`

### 27. "An SMS holds 160 characters."

Only in the GSM-7 character set. One emoji or curly quote switches the whole message to UCS-2, which holds 70 characters, or 67 per part when the message is split, so a 150-character text with one emoji goes out as three parts.

Source: [Twilio, what the SMS character limit is](https://www.twilio.com/docs/glossary/what-sms-character-limit), read 5 Nov 2026.
Skills: `email-sms-flows`, `copy-check`

### 28. "A flow with a high open rate is working."

Apple's Mail Privacy Protection downloads email content in the background whether or not the person reads it, so opens are inflated. Judge flows on revenue per recipient and placed order rate, with unsubscribes and spam complaints as the cost.

Source: [Apple, Mail Privacy Protection](https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/), read 5 Nov 2026.
Skill: `email-sms-flows`

### 29. "Raise prices a few weeks before the sale so the 'was' price looks bigger."

In the EU, the earlier price shown next to a reduction must be the lowest price of at least the 30 days before it, so a short price rise does not move the reference.

Source: [EU Directive 98/6/EC, Article 6a (consolidated text)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:01998L0006-20220528), read 5 Nov 2026.
Skills: `offer-and-promo-design`, `copy-check`

### 30. "It's fine to show only the good reviews."

In the US, the FTC's rule on consumer reviews, in force since 21 Oct 2024, bars presenting reviews as if they were all or most of them while low ratings are held back, and requires incentives to be disclosed.

Source: [16 CFR Part 465](https://www.law.cornell.edu/cfr/text/16/part-465) and [FTC questions and answers on the rule](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers), both read 5 Nov 2026.
Skills: `copy-check`, `store-page-cro`
