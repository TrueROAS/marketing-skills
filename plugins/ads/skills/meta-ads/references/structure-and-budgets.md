# Structure, audiences and budgets on Meta

Last checked: 5 Nov 2026. Meta rolls features out gradually, so some accounts see older versions. Sources with URLs are in `sources.md`.

## Advantage+ sales campaigns

- **What Meta says.** Advantage+ shopping campaigns (ASC) were replaced by Advantage+ sales campaigns, "the most efficient way for advertisers using the sales objective to drive online sales". "The most advanced AI optimizations are enabled when your sales campaign uses Advantage+ audience, placement and budget." Meta's figure: "Advertisers who used Advantage+ sales campaigns saw 9% improvement in cost per conversion, on average."
- **Meta's best practices on the same page:** connect first-party data (Conversions API, Pixel); "Provide a wide variety of diverse creative assets"; use value tools; "Build audience segments to enable reporting breakdowns for new, engaged or existing audiences".
- **A state, not a type.** With the Sales, App promotion or Leads objective you start in the "Advantage+ campaign setup". Narrow budget, audience or placements too far and the section shows "Advantage+ off".
  - Budget stays on with campaign budget, whether there is one ad set or several, and with optional spending limits. It turns off with "multiple ad sets in your campaign and ... not using campaign budget".
  - Audience stays on while your settings are suggestions. "You can raise the minimum age up to 25 or exclude a custom audience without turning Advantage+ off." It turns off if you choose "Further limit the reach of your ads" and untick "Use as a suggestion".
  - Placements turn off if you "exclude placements in any ad set, or opt out of Mobile or Desktop devices".
  - "Using account-level controls will not affect your campaign's Advantage+ state." "Manual campaign features are all still available."
- **API.** The `advantage_state` field is read-only and shows Advantage+ only when campaign budget, Advantage+ audience (or geo-only targeting) and no ad set placement exclusions are all true. Advantage+ sales campaigns "can contain more than one ad set". From Marketing API v25.0 creating legacy ASC or AAC campaigns fails; in v26.0 legacy campaigns cannot be edited and "campaigns using `existing_customer_budget_percentage` are paused". "Migration resets learning." The calendar dates of v25 and v26 were not verified.
- **Meta and an outside test disagree.** Meta: 9% better cost per conversion, and for Advantage+ audience alone "7.2% lower cost per result with the Sales and App promotion objectives". Haus, 640 incrementality tests from 2024 to mid-2025: Advantage+ "reported 2.4% higher ROAS than Manual, but drove 12% lower DTC iROAS"; it was 9% better at the midpoint and 12% worse by the end; 58% of brands saw higher iROAS on manual. Haus sells incrementality testing and Meta sells the product. Decide with your own test on store sales.

## Audience

- **How Advantage+ audience works (Meta).** It "lets you use Meta's advanced AI to find the audience ... instead of defining that audience yourself". Your inputs act as suggestions. "If you're running a retargeting campaign, then Advantage+ audience isn't recommended."
- **Controls vs suggestions (Meta).** Controls are hard limits: location, minimum age, custom audience exclusions, languages. "With suggestions, ads are shown to other audiences when it's likely to improve performance, but not outside your Controls." Custom audience exclusions "are always set as controls".
- **Account-level controls (Meta)** apply to every auction campaign in the account: locations, minimum age, brand-protection exclusions, excluding your own employees, placement controls. Changes reach existing campaigns within up to 48 hours.
- **Practitioner reading.** Foxwell Digital (9 Oct 2026) reports buyers seeing interest inputs treated as hints after Andromeda, with the creative deciding who sees the ad.

## New, engaged and existing customers

- **The cap is gone (Meta).** "Existing customer budget cap, which allowed Advantage+ sales campaign advertisers to choose whether or not to spend on existing customers, is no longer available. You can still do the same thing manually."
  - Spend nothing on existing customers: use a campaign budget and add a custom audience exclusion under Controls.
  - Cap the share: two ad sets under one campaign budget. Ad set 1 includes the existing-customer custom audiences ("Use as a suggestion" unticked) and has an ad set spending limit. Ad set 2 excludes those audiences and uses the same creative.
- **Audience segments (Meta).** Under Advertising settings, Audience segments:
  - "New audience: People who have not interacted with your products or services."
  - "Engaged audience: ... aware of your business or have interacted ... but have not made a purchase."
  - "Existing customers: An audience you define ... as people that have purchased products or signed up for your services."
  - Existing customers can come from website, app, catalog, customer list, offline, shopping and lead-form sources. Segments set up earlier on Advantage+ sales campaigns now apply to all sales campaigns in the account.
- **Customer lifecycle strategy (Meta),** ad set level, Sales objective: "Get conversions from all audiences" (lower cost per result) or "Acquire new customers", with "Exclude existing customers" and "Also exclude engaged audiences". Meta warns it "may increase your cost per result" and says: "We recommend evaluating performance using your new customer metrics (new customer CPA) from your measurement tools, rather than overall campaign CPA alone." Social Media Today reported a rollout to all advertisers on 6 Oct 2026; Meta's page does not say how far the rollout has reached.
- **Definitions disagree.** A vendor, EasyInsights, defines a new customer as no purchase in the last 180 days. Meta's page has no 180-day rule: existing customers are the audiences you define and exclude.

## Consolidation and ad counts

- **Meta:** "When you create many ads and ad sets, the delivery system learns less about each ad and ad set." "By combining similar ad sets, you also combine learnings."
- Meta advises combining ad sets split by audience (use breakdowns instead), small geographic areas, placement (use Advantage+ placements with asset customization) and language.
- "One ad can contain multiple (up to 10) creative assets." Dynamic creative can no longer be chosen for Sales or App ad sets (since June 2024); flexible ad format replaces it.
- **Ad limits per Page (Meta),** by the Page's highest monthly spend:

| Highest monthly spend | Ad limit |
|---|---|
| Under $100k | 250 |
| Under $1M | 1,000 |
| Under $10M | 5,000 |
| $10M or more | 20,000 |

  Dynamic creative, Advantage+ placements and Advantage+ catalog ads each count as one ad. Creating more Pages to get around the limit makes them "bid against each other in the ad auction".
- **Meta contradicts itself on ad count.** A Meta for Business post (19 Nov 2024) recommends "maintaining at least 20 diversified ads in Advantage+ shopping campaigns", "dedicating 20-30% of your overall ad budget towards testing new ads", and launching new ads "on a weekly basis". The Help Center still says to "avoid high ad volumes" during learning. They fit together if the count is ads, not ad sets: many different ads in few ad sets.
- **One practitioner structure (CTC, 7 Jul 2026):** Sales objective, value optimization with a minimum ROAS target; ad sets on 7-day click, broad targeting, with acquisition and retention exclusions; "evergreen" campaigns split into acquisition and retention; up to 150 ads per evergreen ad set; a separate "underspend recovery" campaign for ads that spent under 3x the CPA target.

## Campaign budget vs ad set budget

- **Campaign budget (Meta's "Advantage+ campaign budget").** It "is best suited for campaigns with at least 2 ad sets". It "may not spend your budget equally ... we might spend most of your budget on one ad set". So "analyze results at the campaign level, rather than at the ad set level".
- **Ad set budget** "allows you to set different bid strategies or budget schedules for multiple ad sets". "A campaign with one ad set works the same as an ad set budget." Each campaign has one bid strategy, so a different bid strategy needs its own campaign.
- **Daily budget is a weekly average (Meta).** Meta "may spend up to 75% over your daily budget on some days". "On a weekly basis, we won't spend more than 7 times your daily budget." Rolling out gradually. Practitioners report the old allowance was lower; that history was not verified here.
- **Not verified:** whether ad set budgets "share" part of their budget with each other, and by how much.

## When to split campaigns

Meta's reasons are few: a different bid strategy (needs its own campaign), different budget schedules (ad set budgets), business constraints account controls cannot express, and retargeting, where Meta does not recommend Advantage+ audience.

Practitioner reasons: acquisition vs retention ("evergreen" vs time-bound "marketing moment" campaigns, CTC), and a separate bid cap or cost cap "bid surface" campaign that reuses the same creative (CTC; Foxwell Digital, 2 Oct 2026).
