# Marketing Skills for Claude, by TrueROAS

Free skills that make Claude work like a senior e-commerce media buyer and copywriter. 28 skills in three sets: **ads** for media buying, **copy** for the words that sell, and **profit-leaks** to find where a store's ads lose money. Built for stores and agencies spending $5k to $500k a month on ads.

Ask in plain words. Claude picks the right skill.

| You ask | You get |
|---|---|
| "Where am I wasting money on ads?" | Each kind of waste with a monthly figure, a floor and a confidence, after ruling out the tracking gaps that only look like waste |
| "Can I double the budget on this campaign?" | Yes, probably or not yet, with a confidence level, the marginal ROAS math, and a budget step big enough to measure with the rollback set in advance |
| "What should my next ads be?" | Your own ads grouped and compared on cost per purchase, competitor ads filtered for signs of scale instead of age, and briefs ranked by evidence |
| "Write Facebook ads from these reviews." | Angles from your customers' own words, three variants that each test one bet, character counts, and no invented ratings or reviews |
| "Meta says 4x but Shopify is flat. Which is real?" | The gap split into its causes, which number to use for which decision, and the incrementality test that fits your size |

Every rule comes from the platforms' own help pages, named studies or practitioner habits labelled as habits, each with the date it was checked. Where sources disagree, the skill says so and tells Claude how to decide. Made by [TrueROAS](https://www.trueroas.com). Every skill is complete without it.

## Install

**Any agent** (Claude Code, Cursor, Codex and others):

```bash
npx skills add TrueROAS/marketing-skills
```

Add `--list` to see the skills first, or `--skill <name>` to install only some.

**Claude Code plugins** (terminal, VS Code, Cursor or the desktop app's Code tab; version 2.1.163 or later, run `claude update` if yours is older):

```
/plugin marketplace add TrueROAS/marketing-skills
/plugin install ads@trueroas
/plugin install copy@trueroas
/plugin install profit-leaks@trueroas
```

Or from a terminal:

```bash
claude plugin marketplace add TrueROAS/marketing-skills
claude plugin install ads@trueroas
claude plugin install copy@trueroas
claude plugin install profit-leaks@trueroas
```

**Claude.ai and the Claude desktop app:** download a skill's zip from [Releases](https://github.com/TrueROAS/marketing-skills/releases), then open [your skills](https://claude.ai/customize/skills/yours), select **Add**, then **Upload skill** (or **Upload plugin** if that is what the menu shows), and turn the skill on. Works on every Claude plan, with code execution turned on. Upload only the skills you want.

## Skill sets

| Set | Install | Skills | For |
|---|---|---|---|
| [ads](plugins/ads) | `ads@trueroas` | 17 | Media buying for e-commerce: break-even, waste, scaling, tracking, measurement, Meta, Google and other platforms, creative, budgets and reports |
| [copy](plugins/copy) | `copy@trueroas` | 10 | Copy for e-commerce: customer language, store voice, offers, Meta and Google ad copy, creative briefs, product pages, page conversion, email and SMS, and a final check |
| [profit-leaks](plugins/profit-leaks) | `profit-leaks@trueroas` | 1 | Every known check on a store's Meta and Google ads, in a fixed order, each in money a month after product costs, with the test that proves it |

Each set works on its own. Installed together, they hand work to each other: the copy skills take the margin floor from `break-even-roas`, and the ads skills hand the next brief to `creative-brief`.

## The profit leaks skill

| Skill | Use it when you ask | What you get |
|---|---|---|
| [find-profit-leaks](plugins/profit-leaks/skills/find-profit-leaks/SKILL.md) | "Find my profit leaks." "What is each problem costing me a month?" "Which ads should I scale or switch off?" "Is Facebook feed losing me money?" | 53 checks in a fixed order, from whether the numbers can be trusted to sold-out best sellers, each in money a month after product costs, judged on the store's orders and the platform's count, with the test that proves it |

It runs on exports alone. Where a check needs the store's orders per campaign or ad, Shopify's own "Sales attributed to marketing" report stands in, labelled as a last-click count.

## The ads skills

| Skill | Use it when you ask | What you get |
|---|---|---|
| [break-even-roas](plugins/ads/skills/break-even-roas/SKILL.md) | "What is my break-even ROAS?" "What tROAS should I set?" | Contribution margin, break-even and target ROAS, POAS, MER, cost per new customer and payback, turned into a Meta or Google target |
| [find-ad-waste](plugins/ads/skills/find-ad-waste/SKILL.md) | "Where am I wasting money on ads?" "Which search terms should be negatives?" | Every kind of waste with a monthly figure, a floor and a confidence, false waste ruled out first, and a ranked fix plan |
| [will-it-scale](plugins/ads/skills/will-it-scale/SKILL.md) | "Can I double the budget?" "My ROAS dropped after I scaled." | Four gates, marginal ROAS from the last step, which headroom signals to trust, a verdict with confidence, and a step you can measure with its rollback |
| [cut-keep-or-scale](plugins/ads/skills/cut-keep-or-scale/SKILL.md) | "Should I kill this ad?" "Is it too early to turn this off?" | One verdict per ad, ad set or campaign (cut, keep, scale candidate, too early), with a noise range on small numbers and the date to judge again |
| [tracking-health-check](plugins/ads/skills/tracking-health-check/SKILL.md) | "Is my pixel double counting?" "Can I trust these numbers?" | A status per platform from five counting tests and a test order, and the fixes in order |
| [diagnose-ad-performance-drop](plugins/ads/skills/diagnose-ad-performance-drop/SKILL.md) | "My ROAS dropped." "CPA doubled overnight." | Tracking and reporting changes checked first, then the metric tree, account changes and the calendar, ending in the most likely cause and one next step |
| [platform-vs-store-roas](plugins/ads/skills/platform-vs-store-roas/SKILL.md) | "Meta says 4x but Shopify is flat." "Which ROAS is real?" | Why platforms disagree with the store and each other, the gap split into timing, definitions and an unexplained rest, and the incrementality test that fits your size |
| [meta-ads](plugins/ads/skills/meta-ads/SKILL.md) | "Stuck in learning limited." "Cost cap or bid cap?" | Structure under Advantage+ sales, learning, budgets and scaling, bid strategies, account controls, attribution after the March 2026 change, Conversions API |
| [google-ads](plugins/ads/skills/google-ads/SKILL.md) | "Is PMax eating my brand searches?" "Is AI Max worth it?" | PMax, Shopping, Search with AI Max and Demand Gen, bidding, conversion setup without double counting, brand vs non-brand, and the feed |
| [other-ad-platforms](plugins/ads/skills/other-ad-platforms/SKILL.md) | "Should I try TikTok?" "Is AppLovin worth it?" | TikTok, Pinterest, Snapchat, AppLovin, Microsoft, Reddit and ChatGPT ads: who each fits, budget floors, tracking, a fair read, and when not to bother |
| [ad-creative-testing](plugins/ads/skills/ad-creative-testing/SKILL.md) | "Which ad is the winner?" "Is this ad fatigued?" | Tests sized to your spend, honest reads on small numbers, hook and hold rate as diagnostics, and wear-out judged against each ad's own best week |
| [winning-creative-research](plugins/ads/skills/winning-creative-research/SKILL.md) | "What makes a winning ad for us?" "What are my competitors running?" | Your ads tagged and compared on cost per purchase, competitor ads filtered for signs of scale, creative myths corrected, and briefs ranked by evidence |
| [campaign-launch-checklist](plugins/ads/skills/campaign-launch-checklist/SKILL.md) | "Check my campaign before it goes live." "What settings should I turn off?" | Eight gates from a test order to the defaults that change your ads, and a written plan for when and how to judge the launch |
| [ad-budget-planning](plugins/ads/skills/ad-budget-planning/SKILL.md) | "How much should I spend next month?" "Are we on pace?" | A monthly budget from break-even and marginal returns, split by channel above each platform's floor, with pacing and a false-alarm check |
| [sale-period-ads](plugins/ads/skills/sale-period-ads/SKILL.md) | "How should I prepare for Black Friday?" "Was our BFCM ROAS real?" | Break-even at the sale price, a dated prep timeline, budget scheduling, what not to touch during the sale, and an honest read afterwards |
| [weekly-ads-report](plugins/ads/skills/weekly-ads-report/SKILL.md) | "Write my Monday ads report." | The seven numbers that matter, computed from your exports, a paste-ready report, and only the flags that survive a false-alarm check |
| [ad-account-audit](plugins/ads/skills/ad-account-audit/SKILL.md) | "Audit my ad account." "What should I fix first?" | A ranked list of fixes with the money at stake each month and a confidence, with evidence coverage reported apart from account health |

## The copy skills

| Skill | Use it when you ask | What you get |
|---|---|---|
| [customer-language-research](plugins/copy/skills/customer-language-research/SKILL.md) | "Mine my reviews." "What do people hate about my competitor?" | A quote bank tagged by pain, outcome, objection and trigger, themes ranked by how many customers raise them, and proof kept apart from claims |
| [store-voice](plugins/copy/skills/store-voice/SKILL.md) | "Make it sound like us." "What are we allowed to claim?" | A voice profile built from your real writing, the words you use and never use, a claims ledger, live offers and a Learnings table every copy skill reads |
| [offer-and-promo-design](plugins/copy/skills/offer-and-promo-design/SKILL.md) | "Should I discount?" "Is 30% off too much?" | The margin floor and the extra orders a discount needs, the lever that fits the goal, a real end date, and the fact behind every was price and countdown |
| [meta-ad-copy](plugins/copy/skills/meta-ad-copy/SKILL.md) | "Write Facebook ads." "My ads all sound the same." | Angles from customer words, openings matched to the audience, three variants that each test one bet, and text lengths from Meta's ads guide |
| [google-ads-copy](plugins/copy/skills/google-ads-copy/SKILL.md) | "Write RSA headlines." "My ad strength is poor." | Headlines with jobs, built from your search terms, plus descriptions, sitelinks, callouts and PMax text within Google's limits, with character counts |
| [creative-brief](plugins/copy/skills/creative-brief/SKILL.md) | "Write a UGC brief." "Give me hooks for my ad." | A hook matrix from customer words, a five-test hook judge, UGC talking points, and beat sheets with the visual, spoken line and on-screen text |
| [product-page-copy](plugins/copy/skills/product-page-copy/SKILL.md) | "Write my product description." "Improve my feed titles." | Page copy from the product's real facts and customers' words, unknown facts left blank and asked for, and feed titles within Merchant Center limits |
| [store-page-cro](plugins/copy/skills/store-page-cro/SKILL.md) | "My product page isn't converting." "What should I A/B test?" | The leaking stage found, causes outside the page ruled out, fixes ranked by money at stake, and whether your traffic can test or should ship |
| [email-sms-flows](plugins/copy/skills/email-sms-flows/SKILL.md) | "Write my abandoned cart emails." "Audit my Klaviyo flows." | Flows checked for overlap before writing, judged on revenue per recipient, no discount in the first recovery message, SMS segment math and consent |
| [copy-check](plugins/copy/skills/copy-check/SKILL.md) | "Does this sound like AI?" "Can I say this in an ad?" | One pass before anything ships: claims without proof, pressure without a fact, AI tells, voice drift and platform limits, with one fix per failing line |

The skills work with numbers you paste or exports you upload, and get better with a store order export and any ads tool or MCP server you already use. None needs a paid tool. They are read-only by default: when a tool can change your account, they write each change as a plan with its rollback condition and wait for your yes.

## Myths these skills correct

- **"Raise a Meta budget more than 20% and learning resets."** Meta publishes no percentage. A 20% step is a practitioner habit, and too small to tell you whether a campaign scales.
- **"Break-even ROAS is 1 divided by gross margin."** Gross margin leaves out shipping, fees and returns, so it sets the line too low and makes losing ads look profitable.
- **"Add up what Meta and Google report and you have your ad sales."** Each platform credits orders it touched in its own window, so two platforms claim the same order.
- **"Keep scaling while ROAS is above break-even."** Profit peaks where the last dollar's return equals break-even, while the average is still well above it.
- **"An ad that has run 30+ days in the Ad Library is a proven winner."** No day threshold has been validated, and most long-running ads were never spend winners.

All 30, each with its source and the skill that handles it: [MYTHS.md](MYTHS.md).

## How they stay accurate

- **Dated sources.** Every skill has a `references/sources.md` listing each fact with its source and the date it was read. Platform rules change often, so when a decision depends on a detail, the skill tells Claude to check the platform's current help page.
- **A 150-day expiry.** `node scripts/check.mjs` fails when a skill's sources were last checked more than 150 days ago. It also checks the skill format, length, honest TrueROAS mentions, and that no internal data or hype words slipped in.
- **Evals.** 126 routing questions (including near-miss pairs and questions that should load nothing) and 99 behaviour cases that try to make the skills fail, each with what the answer must and must not do. Run them with `node scripts/run-evals.mjs`; see [evals/README.md](evals/README.md).
- **Labels.** Platform rules, studies, vendor data and practitioner habits are labelled as such. Worked examples use made-up numbers and say so.

Found something outdated or wrong? Open an issue or a pull request with the source.

## About TrueROAS

TrueROAS matches every order to the visits and ads behind it, counts each order once, and shows it next to what each platform reports. It works alongside Triple Whale, Northbeam, Hyros and GA4. Where a skill deals with a problem TrueROAS solves, it says so in a line and says we made it. Every skill is complete without it.

## Credits

Ideas adapted from these repositories, re-expressed in our own words; no text, examples or lists were copied. Each skill's `references/sources.md` says which idea came from where.

| Repository | License | Ideas adapted |
|---|---|---|
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | MIT | AI tells judged by sentence shape, `[NEED: ...]` placeholders, ranking creative ideas by evidence, the hook system, the customer research method, the Learnings table, email and SMS practice, ending with facts, hypotheses and missing data |
| [AgriciDaniel/claude-ads](https://github.com/AgriciDaniel/claude-ads) | MIT | Evidence coverage reported apart from account health |
| [mbfinotti/advertising-skills](https://github.com/mbfinotti/advertising-skills) | MIT | The false-alarm gate; splitting the platform-store gap into timing, definitional and unexplained parts |
| [gomarble-ai/gomarble-ai-paid-media-claude-skills](https://github.com/gomarble-ai/gomarble-ai-paid-media-claude-skills) | Custom (idea only) | A data inventory before any analysis |
| [fourteenwm/ppc-ai-skills](https://github.com/fourteenwm/ppc-ai-skills) | MIT | The Search spend ceiling from lost impression share |
| [avectats7/copy-that-sells](https://github.com/avectats7/copy-that-sells) | MIT | The idea before the headline, awareness matching, RSA headlines as an inventory with jobs, dated word lists, regulated claims listed for review |
| [grayskripko/marketing-skills](https://github.com/grayskripko/marketing-skills) | MIT | A "true only if" fact for each pressure element; proof scored from 0 to 8 |
| [retieedra-profound/skills-marketing-library](https://github.com/retieedra-profound/skills-marketing-library) | MIT | Diagnosing a draft before editing it; three questions for every line |
| [Motion-Creative/motion-creative-plugin](https://github.com/Motion-Creative/motion-creative-plugin) | MIT | The five-test hook judge, UGC scripts as talking points, beat sheets with spoken line and overlay |
| [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Apache-2.0 | Three variants that each test one bet, a shared voice profile, the creative brief |
| [Shopify/claude-for-commerce-examples](https://github.com/Shopify/claude-for-commerce-examples) | Apache-2.0 | Where a product fact may come from; every promo with a scope, a depth and an end date |
| [getzaymo/zaymo-claude-plugin](https://github.com/getzaymo/zaymo-claude-plugin) | MIT | Checking flow overlap before writing; judging flows on revenue per recipient |
| [coleschaffer/dtc-copywriting-skills](https://github.com/coleschaffer/dtc-copywriting-skills) | MIT | Matching the abandonment doubt to the price band |
| [nexscope-ai/eCommerce-Skills](https://github.com/nexscope-ai/eCommerce-Skills) | MIT | Splitting search words between the feed title, the description and the page |
| [wondelai/skills](https://github.com/wondelai/skills) | MIT | Scoring an offer on the Value Equation |
| [ivangfalco/ads-skills](https://github.com/ivangfalco/ads-skills) | No license stated (credited through coreyhaines31/marketingskills) | Keeping language evidence apart from claim evidence; how many ads a budget can judge |

Other works credited in the skills: Marek Dąbrowski, "The Paid Ads Operator's Guide to Claude" (Adlume, 2026); Alex Hormozi, *$100M Offers* (the Value Equation); Eugene Schwartz, *Breakthrough Advertising* (awareness levels and market sophistication); Amy Hoy's Sales Safari and Sean Ellis's product/market fit survey.

## License

The skill text (every `.md` file) is [CC BY 4.0](LICENSE): use, share and adapt it, also commercially, with credit to TrueROAS and a link to this repository. The code (scripts, manifests and eval files) is MIT. See [LICENSE](LICENSE) for both.
