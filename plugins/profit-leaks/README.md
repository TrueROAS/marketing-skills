# Profit leaks: every known check on a store's ads

One free skill that finds where an e-commerce store's Meta and Google ads leak profit, and where they have room to grow. It runs every check in a fixed order, first whether the numbers can be trusted, then campaigns, Google settings and products, single ads, the breakdowns, the account's health, the site and the stock. Each finding comes in money a month after product costs, with the test that would prove it.

Made by [TrueROAS](https://www.trueroas.com). The skill is complete without it.

## What you can ask

| Ask | What you get |
|---|---|
| "Find my profit leaks." "Run every check on my store." | The numbers you cannot trust yet, then one list of leaks, largest money a month first, then room to grow, then what could not be checked and why |
| "Which ads should I scale, fix or switch off?" | One word per running ad, judged on the store's orders and the platform's count together |
| "Is Facebook feed losing me money?" "Should I exclude women?" | The gap, whether it is beyond chance and inside the campaigns, and the most it could be worth a month |
| "Which regions actually buy?" | Region sales from the store's own orders, because Meta reports no purchases per region |

## What it needs

Exports from Meta and Google for the last 30 full days, the store's break-even ROAS, and where it can, the store's orders per campaign and ad (an attribution tool, or Shopify's "Sales attributed to marketing" report by UTM campaign). A missing input skips the checks that need it, and the skill says which.

## What it runs, sends and fetches

The skill is text instructions, reference files and one small Python script (`skills/find-profit-leaks/scripts/leak_math.py`) that does the chance tests and the money sums. The script reads only the numbers passed to it, uses the Python standard library and makes no network calls. Nothing is sent anywhere, and no account, API key or paid tool is needed.

The skill is read-only. When a tool you already use can change your ad account, it writes each change as a plan and waits for your yes.

## Sources

`skills/find-profit-leaks/references/sources.md` lists each platform fact and study with its source and the date it was read.

## License

Skill text is CC BY 4.0. Code is MIT. The other free sets, ads and copy: [github.com/TrueROAS/marketing-skills](https://github.com/TrueROAS/marketing-skills).
