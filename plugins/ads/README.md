# Ads: media buying skills for e-commerce

17 free skills that make Claude work like a senior e-commerce media buyer. Built for stores and agencies spending $5k to $500k a month on ads. Ask in plain words and Claude picks the right skill.

Made by [TrueROAS](https://www.trueroas.com). Every skill is complete without it.

## What you can ask

| Skill | Use it when you ask | What you get |
|---|---|---|
| break-even-roas | "What is my break-even ROAS?" "What tROAS should I set?" | Contribution margin, break-even and target ROAS, POAS, MER, cost per new customer and payback, turned into a Meta or Google target |
| find-ad-waste | "Where am I wasting money on ads?" | Every kind of waste with a monthly figure, a floor and a confidence, false waste ruled out first, and a ranked fix plan |
| will-it-scale | "Can I double the budget?" | Four gates, marginal ROAS from the last step, a verdict with confidence, and a step you can measure with its rollback |
| cut-keep-or-scale | "Should I kill this ad?" | One verdict per ad, ad set or campaign, with a noise range on small numbers and the date to judge again |
| tracking-health-check | "Is my pixel double counting?" | A status per platform from five counting tests and a test order, and the fixes in order |
| diagnose-ad-performance-drop | "My ROAS dropped." | Tracking and reporting changes checked first, then the metric tree, ending in the most likely cause and one next step |
| platform-vs-store-roas | "Meta says 4x but Shopify is flat." | The gap split into timing, definitions and an unexplained rest, and the incrementality test that fits your size |
| meta-ads | "Stuck in learning limited." | Structure, learning, budgets and scaling, bid strategies, attribution and the Conversions API |
| google-ads | "Is PMax eating my brand searches?" | PMax, Shopping, Search and Demand Gen, bidding, conversion setup without double counting, and the feed |
| other-ad-platforms | "Should I try TikTok?" | TikTok, Pinterest, Snapchat, AppLovin, Microsoft, Reddit and ChatGPT ads: who each fits, budget floors and when not to bother |
| ad-creative-testing | "Which ad is the winner?" | Tests sized to your spend, honest reads on small numbers, and wear-out judged against each ad's own best week |
| winning-creative-research | "What are my competitors running?" | Your ads tagged and compared on cost per purchase, competitor ads filtered for signs of scale, and briefs ranked by evidence |
| campaign-launch-checklist | "Check my campaign before it goes live." | Eight gates from a test order to the defaults that change your ads, and a plan for how to judge the launch |
| ad-budget-planning | "How much should I spend next month?" | A monthly budget from break-even and marginal returns, split by channel, with pacing and a false-alarm check |
| sale-period-ads | "How should I prepare for Black Friday?" | Break-even at the sale price, a dated prep timeline, what not to touch during the sale, and an honest read afterwards |
| weekly-ads-report | "Write my Monday ads report." | The seven numbers that matter, computed from your exports, and only the flags that survive a false-alarm check |
| ad-account-audit | "Audit my ad account." | A ranked list of fixes with the money at stake each month and a confidence |

## What it runs, sends and fetches

The skills are text instructions and reference files. They work with numbers you paste or exports you upload. They send nothing anywhere and need no account, API key or paid tool.

One skill, `will-it-scale`, includes a small Python script (`skills/will-it-scale/scripts/scale_math.py`) that Claude can run to do the scaling math. It reads only the numbers passed to it, uses the Python standard library and makes no network calls.

The skills are read-only by default. When a tool you already use can change your ad account, they write each change as a plan with its rollback condition and wait for your yes.

## Sources

Every skill has a `references/sources.md` listing each fact with its source and the date it was read. Platform rules, studies, vendor data and practitioner habits are labelled as such.

## License

Skill text is CC BY 4.0. Code is MIT. Full text and the companion `copy` set: [github.com/TrueROAS/marketing-skills](https://github.com/TrueROAS/marketing-skills).
