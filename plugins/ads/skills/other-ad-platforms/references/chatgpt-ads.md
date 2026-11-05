# ChatGPT ads (OpenAI)

As of 5 Nov 2026. help.openai.com and openai.com blocked the research fetcher, so claims from them come from search summaries or trade press quoting them (marked). OpenAI's developer docs (developers.openai.com/ads) loaded and are the strongest source. URLs in `sources.md`.

**Status: new and unproven.** Ads were confirmed for US Free and Go users on 16 Jan 2026, a pilot launched 9 Feb 2026, and the self-serve Ads Manager opened as a beta to US businesses on 5 May 2026. By 21 Oct 2026 ads were sold in 89 countries, through partners or self-serve; not every country has self-serve. OpenAI says its incrementality work is "still in its early stages". No independent lift study exists yet.

## Who sees ads, and who it suits

- Logged-in adults on the Free and Go plans. Plus, Pro, Business and Enterprise are ad-free. No ads to under-18s or predicted minors, and none near health, mental health or political topics (trade press summarizing OpenAI, Jan 2026 rules). Logged-out users reportedly began seeing ads on 23 Apr 2026.
- Ads appear below the answer, are labeled, and per OpenAI don't influence answers.
- No public data on which products or price points work. OpenAI's own examples are high-consideration categories. Practitioner reports on lead and order quality are mixed and anecdotal.

## Budget and setup

- Minimum $25 per campaign per day (also C$25, A$25, NZ$25, GBP 15, JPY 2,500, KRW 25,000) (OpenAI help page, unverified).
- Structure: Campaign (objective, budget, dates, targeting), Ad group ("context hints"), Ad. Matching uses conversation context and intent, not keywords; context hints guide but don't guarantee delivery (trade press quoting OpenAI).
- Objectives: Reach (CPM), Clicks (CPC; OpenAI suggests a $3 to $5 starting max bid), Conversions.
- **Conversion-optimized campaigns (oCPC):** you set a CPA bid but pay per valid click. Open beta for standard and product-feed campaigns; the account must have conversion bidding enabled. Exactly one active standard event; custom events can't be the goal. **You can't convert an existing CPM or CPC campaign to oCPC, and you can't change the goal or event after creation.** Optimization learns from click-through and view-through conversions.
- Targeting added in 2026: location (3 Jun), custom audiences (25 Aug), web platform targeting (10 Sep), daily account spend limits (9 Sep); device targeting (21 Aug, trade press).
- Product feed campaigns: a CSV in OpenAI's own product file schema; product sets filter by brand, category, price, item ID or custom labels; country-level targeting only; product-level reporting.
- Learning phase: no rules or minimum conversion count published. OpenAI says to use "a conversion event with enough volume to evaluate performance".

## Tracking

- JavaScript Measurement Pixel, a no-JS image tag and a server-side Conversions API.
- CAPI: up to 1,000 events per batch, and **one failed event fails the whole batch**. `timestamp_ms` must be within the last 7 days and no more than 10 minutes in the future.
- Dedup on Pixel ID + `event_name` + `id`: use the same value for the API `id` and the Pixel `event_id`. First event wins. No dedup window published.
- Click ID: `oppref` is added to the landing URL. The Pixel picks it up; the API doesn't, so capture it yourself and send it unmodified with server events. The Pixel's `__obref` cookie can be sent as `user.obref` (since 16 Jul 2026).
- Matching fields: SHA-256 email, phone, external ID, names; raw IP and user agent; location fields; Android GAID (IDFA not supported). At most 3 values per field.
- **Value:** `data.amount` is an integer in minor units (4200 = $42.00) with `currency`. Sending 42.00 is a common bug.
- Send all conversions, not only those with an `oppref`, or view-through can't be counted.
- Shopify: the "ChatGPT Ads" app syncs the catalog and sets up the Pixel plus a server pixel. US-only for now (unverified).
- Organic ChatGPT traffic is separate: it depends on `utm_source=chatgpt.com` and mostly arrives without a referrer. When that tag was missing for about a week in Oct 2026, organic visits showed as Direct. This hit organic links, not ad clicks, which carry `oppref`.

## Attribution

- Click-through window 7, 14 or 30 days, **default 30**. View-through 0 or 1 day, **default 1**. Time basis: ad-event time (default) or conversion time. Added 30 Sep 2026.
- If a conversion qualifies for both, the click wins. View-through is reported as a separate metric, not inside Conversions. CPA, post-click conversion rate, bidding and billing are click-based.
- OpenAI's data: 52.7% of eligible one-day view-through conversions happened within an hour of the impression. That shows timing, not that the ad caused the sale.

## Creative

- Ad unit: advertiser name, favicon, title, description, landing URL, image. API limits: title 3 to 50 characters, body up to 100. Logos should not be the main image.
- Multi-image ads: 4 to 6 square images (26 Oct 2026).
- Product ads use one template per product-feed ad group with macros such as `{{product.title}}` and `{{product.price}}`.
- **Creative enhancements are on by default from 30 Oct 2026** for self-serve and BPO accounts, not sales-managed ones. The system can rewrite or create headlines and descriptions, translate text, resize images and **change the destination URL** to another page on your site. Versions can run without approval and not all are previewable. One toggle (account or campaign, campaign wins) turns off all four; earlier opt-outs are kept (trade press quoting OpenAI; help page unverified).

## Judging it fairly

- Compare on click-through only (that's what OpenAI bids and bills on), on a 7-day click window to line up with Meta and Google. Keep view-through as a separate lens.
- Keep paid ChatGPT ads separate from organic AI referral traffic.
- Early published results are OpenAI or vendor numbers with no spend, dates or sample sizes (for example, one brand's attributed CPA 15.3% below its search benchmark; one geo test claimed 2.3x more incremental orders than last click, with no interval shared).
- The fair test is a geo or holdout test. OpenAI names Haus, Measured and WorkMagic for geo experiments.

## Common mistakes

- Not capturing `oppref` (or obref) for server events.
- Different `event_id` on the pixel and `id` on the API.
- Sending only events that have an `oppref`.
- Value as a decimal, events older than 7 days, or a batch where one bad event fails all.
- Starting a CPC campaign and planning to switch it to conversion bidding later.
- Leaving creative enhancements on without checking: they can change copy and the landing page, which breaks landing-page tests and claims review.
- Judging on Conversions plus view-through, or on the 30-day default window.
- Expecting to reach paying subscribers.
