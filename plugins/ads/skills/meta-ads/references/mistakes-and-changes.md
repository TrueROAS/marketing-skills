# Meta: money-wasting mistakes and what changed 2024 to 2026

Last checked: 5 Nov 2026. Sources with URLs are in `sources.md`.

## Mistakes that waste money

Use this table for an account check. For each row found, give the money at stake (spend in the affected campaigns over the last 28 days) and the fix.

| Mistake | What to do instead | Basis |
|---|---|---|
| Many ad sets, ads or Pages, so nothing exits learning | Consolidate. Use breakdowns instead of splits | Meta |
| Editing during learning; frequent budget changes; jumping a budget about 10x | Batch edits. Change budgets gradually | Meta |
| Testing by switching ad sets on and off by hand | A/B test or the built-in creative test | Meta |
| Killing ads on hourly, daily or placement breakdowns | Judge at campaign level (campaign budget) or ad set level (ad set budget), over a week | Meta (breakdown effect) |
| Turning off ads for poor past ROAS | Meta already moved spend away from them; "historical ROAS does not predict future ROAS" | Practitioner (CTC) |
| Cost or ROAS goal set too tight, then "Meta won't spend" | Start 10 to 20% looser than history. Adjust 5 to 10% | Meta |
| Comparing across attribution models or settings, or across the March 2026 click change | Use Compare Attribution Settings. Re-benchmark targets | Meta; CTC |
| Scaling retargeting or existing-customer-heavy campaigns on ROAS alone | Define existing customers in audience segments. Judge prospecting on new-customer CPA from your own measurement, as Meta advises | Meta |
| Near-duplicate creatives counted as "testing" | A new concept differs from the running ads on at least 2 of five dimensions (content style, message, hook type, format, spokesperson or visual identity), for example a new angle plus a new first frame, format or spokesperson. A new colour, crop, headline or copy on the same base asset does not count | Practitioner (CTC); Meta (diversification) |
| Pixel and Conversions API both sending purchases without a shared `event_id` | Deduplicate on event_id plus event name, within 48 hours | Meta |
| Reading Events Manager totals as conversions | They are not deduplicated and include organic traffic | Meta |
| Leaving defaults unchecked: creative enhancements, product browsing (from 28 Oct 2026), AI features under the 30 Oct 2026 terms | Audit Advantage+ creative and destination settings per ad. Screenshot the state | Meta; PPC Land reporting Meta's notices |
| Expecting ad set placement exclusions on Sales or Leads | Account-level exclusions by objective, or placement value rules | Meta |
| Automating edits too fast through the API or AI agents | Pace writes; a Meta API page reportedly limits ad set budget changes to 4 per hour (unverified) | Meta (seen in search) |
| Optimizing on a rare event the ad set cannot reach 50 times a week | Move up the funnel ("purchases to add to cart") or consolidate | Meta |
| Setting a ROAS goal equal to profit break-even without converting it to Meta's attributed basis | Convert with the Meta-to-store ratio (SKILL.md section 6) | Meta (goal measured on attributed value) |

## Dated changes

| When | Change | Basis |
|---|---|---|
| June 2024 | Dynamic creative no longer selectable for Sales and App ad sets; flexible ad format replaces it | Meta |
| 19 Nov 2024 | Meta for Business: at least 20 diversified ads in ASC, 20 to 30% of budget for testing new ads, launch weekly | Meta |
| 2 Dec 2024, 22 Apr 2025 | Andromeda retrieval engine; "creative diversification" becomes Meta's main stated lever | Meta |
| Early 2025 | Existing customer budget cap removed from ASC; replicate it by hand with exclusions or two ad sets | Meta (page undated; timing per Jon Loomer, seen in search) |
| 29 May 2025 | Advantage+ sales and app campaign experience replaces ASC and AAC; Advantage+ becomes an on/off state per lever | Meta developer blog (seen in search); Meta API docs |
| 2025 | Incremental attribution model launched | Meta; Jon Loomer |
| 2025, rolling | Daily budget flexibility up to 75% over daily, 7x weekly cap | Meta |
| 12 Jan 2026 | Ads Insights API stops returning 7-day view and 28-day view; breakdown history limits | Meta developer blog, 16 Oct 2025 |
| 3 Mar 2026, rollout from about 18 Mar | Click-through counts link clicks only; engage-through (1 day) replaces engaged-view | Meta; Jon Loomer; CTC |
| Jul 2026 | Haus: incremental attribution now beats standard (1.26x pooled) | Practitioner (Haus) |
| 2026, date not found | Custom attribution: third-party credit steers Meta optimization | Meta |
| About 26 Aug 2026 | "Creative diversity" column (Low, Medium, High), "estimated and in development" | Practitioner (CTC) |
| Aug to Oct 2026 | Ad set placement controls removed for Sales, Leads and App promotion; account-level exclusions by objective; placement value rules | Meta |
| 6 Oct 2026 | Customer lifecycle strategy ("Acquire new customers") reported open to all advertisers | Meta; Social Media Today |
| 28 Oct 2026 | Product browsing added to existing ads unless switched off | PPC Land reporting Meta's notice |
| 30 Oct 2026 | Commercial terms: advertisers "solely responsible" for AI features, including ones Meta turns on | PPC Land reporting Meta's terms |
| API v25 and v26, dates not verified | Legacy ASC creation fails, then legacy campaigns are blocked; campaigns with an existing-customer budget percentage are paused | Meta API docs |
