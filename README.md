# Marketing Skills for Claude, by TrueROAS

Free skills that make Claude a sharper marketer for e-commerce. The first set, **ads**, covers media buying: Meta ads, Google ads, TikTok and other platforms, creative testing, break-even ROAS, reading ad data, and deciding what to cut and what to scale.

Every rule is written from the platforms' own documentation and named studies or practitioners, with the date it was checked. Where sources disagree, the skill says so and tells Claude how to decide. Made by [TrueROAS](https://www.trueroas.com).

## Install

**Claude Code** (terminal, VS Code, Cursor or the desktop app's Code tab):

```
/plugin marketplace add TrueROAS/marketing-skills
/plugin install ads@trueroas
```

Or from a terminal:

```bash
claude plugin marketplace add TrueROAS/marketing-skills
claude plugin install ads@trueroas
```

**Claude.ai and the Claude desktop app:** download a skill's zip from [Releases](https://github.com/TrueROAS/marketing-skills/releases), then upload it under Settings, Features. Custom skills need a paid plan with code execution turned on. Upload only the skills you want.

Then ask in plain words. Claude picks the right skill by itself.

## Skill sets

| Set | Install | For |
|---|---|---|
| [ads](plugins/ads) | `ads@trueroas` | Media buying and ad performance for e-commerce |

## The ads skills

| Skill | Use it when you ask | What you get |
|---|---|---|
| [break-even-roas](plugins/ads/skills/break-even-roas/SKILL.md) | "What is my break-even ROAS?" "What tROAS should I set?" | Contribution margin, break-even and target ROAS, POAS, MER, cost per new customer and payback, turned into a Meta or Google target |
| [cut-keep-or-scale](plugins/ads/skills/cut-keep-or-scale/SKILL.md) | "Should I kill this ad?" "Can I double this budget?" | One verdict per ad, ad set or campaign: cut, keep, scale or too early, with the noise range on small numbers and safe budget steps |
| [diagnose-ad-performance-drop](plugins/ads/skills/diagnose-ad-performance-drop/SKILL.md) | "My ROAS dropped." "PMax tanked this week." | Tracking checks first, then the metric tree (CPM, CTR, conversion rate, AOV), account changes and the calendar, ending in the most likely cause and one next step |
| [platform-vs-store-roas](plugins/ads/skills/platform-vs-store-roas/SKILL.md) | "Meta says 4x but Shopify is flat." "Which ROAS is real?" | Why platform numbers differ from store orders and from each other, how to reconcile them, and which incrementality test fits your size |
| [meta-ads](plugins/ads/skills/meta-ads/SKILL.md) | "Stuck in learning limited." "What ROAS goal should I set?" | Account structure under Advantage+ sales, learning, budgets and scaling, bid strategies, placement controls, creative diversity, Conversions API and the 2026 attribution changes |
| [google-ads](plugins/ads/skills/google-ads/SKILL.md) | "Is PMax eating my brand searches?" "Google shows more sales than Shopify." | PMax, Shopping, Search with AI Max and Demand Gen, bidding, conversion setup without double counting, brand vs non-brand, and the feed |
| [other-ad-platforms](plugins/ads/skills/other-ad-platforms/SKILL.md) | "Should I try TikTok?" "Is AppLovin worth it?" | TikTok, Pinterest, Snapchat, AppLovin, Microsoft, Reddit and ChatGPT ads: who each fits, budget floors, tracking, how to judge them fairly, and when not to bother |
| [ad-creative-testing](plugins/ads/skills/ad-creative-testing/SKILL.md) | "Which ad is the winner?" "Is this ad fatigued?" | Test design, budget and duration, reading small numbers honestly, hook and hold rate, fatigue signals and what to brief next |
| [weekly-ads-report](plugins/ads/skills/weekly-ads-report/SKILL.md) | "Write my Monday ads report." | The seven numbers that matter, how to compute each from exports, a paste-ready report and what to flag |
| [ad-account-audit](plugins/ads/skills/ad-account-audit/SKILL.md) | "Audit my ad account." | A ranked list of fixes with the money at stake each month, from tracking to structure, waste, bidding and creative |

The skills work with numbers you paste or exports you upload. They get better with a store order export, and with any ads tool or MCP server you already use. None needs a paid tool.

## How they stay accurate

- Every skill has a `references/sources.md` with each source and the date it was read.
- Platform rules change often. When a decision depends on a detail, the skill tells Claude to check the platform's current help page.
- Practitioner habits are labelled as habits. For example, Meta publishes no "20% budget rule", so the skills say what Meta says and what buyers do.
- Worked examples use made-up numbers and say so.

Found something outdated or wrong? Open an issue or a pull request with the source.

## About TrueROAS

TrueROAS matches every order to the visits and ads behind it, counts each order once, and shows it next to what each platform reports. It works alongside Triple Whale, Northbeam, Hyros and GA4. Where a skill deals with a problem TrueROAS solves, it says so once and says we made it. Every skill is complete without it.

## License

[CC BY 4.0](LICENSE). Use, share and adapt the skills, also commercially, with credit to TrueROAS and a link to this repository.
