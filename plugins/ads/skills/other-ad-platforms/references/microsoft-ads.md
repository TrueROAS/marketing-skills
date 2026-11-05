# Microsoft Advertising (Bing, Copilot, Audience Network)

As of 5 Nov 2026. URLs in `sources.md`. Microsoft's developer docs (learn.microsoft.com) loaded well; several claims rest on Microsoft Q&A answers, which are support answers, not help articles, and are labeled that way. "Unverified" means seen only in a search summary.

## Who it works for

- Microsoft's network stats (comScore PC data, page roughly 3 to 4 years old): 73% of search users under 45, 44% female, 36% in the top 25% of household income. The "older, desktop, higher income" picture is only partly backed by this. No 2026 demographic numbers found.
- Retail signals from Microsoft (US, Oct 2026 blog): the average holiday conversion journey is 52 days; October clicks drive 56% of November conversions and 35% of December's (2025 data); shopping research is 12.2% of Copilot chats (Apr to Jun 2026).
- Minimum budget: no public number found.

## Campaign types and bidding

- For retail Microsoft recommends Performance Max, AI Max or Shopping across Bing and Copilot, Search and PMax on broad match, and separate prospecting and retargeting campaigns (Oct 2026).
- Campaigns that can serve in Copilot: Performance Max, AI Max, Search (exact, phrase, broad), Multimedia ads and Shopping ads (unverified). Count Copilot as a separate surface: "Bing" results are no longer search-only.
- AI Max for search was a closed pilot in Jun 2026.
- 2026 PMax additions: new-customer acquisition goals, more exclusions and publisher transparency, an experiments framework, search term insights. May 2026: a website (publisher) report and landing page reporting to catch bad Final URL expansion; search terms and auction insights rolling out.
- Microsoft claims PMax gives an average 8% increase in incremental conversions (internal data, no method shared). Test it with the experiments framework.
- Copilot Checkout launched Jan 2026; Shopify merchants are automatically eligible (unverified).
- **Bidding changes:**
  - From 4 Aug 2025, Target CPA and Target ROAS are not standalone strategies for new campaigns: Target CPA is an optional target inside Maximize Conversions, Target ROAS inside Maximize Conversion Value. Existing campaigns keep running; portfolios still offer them. Microsoft says the algorithms are unchanged (trade press quoting Microsoft).
  - From 1 Oct 2026, Max CPC (the bid cap) is no longer available when creating new non-portfolio campaigns (trade press quoting Microsoft). Enhanced CPC is still available on Microsoft.
  - New API features are REST-only from 1 Oct 2026; SOAP retires 31 Jan 2027 (trade press).

## Learning and minimum data

- PMax needs a learning period; frequent budget, bid, goal or asset changes can reset it (unverified). Judge PMax over 2 to 4 weeks or 2 to 3 conversion cycles; retail campaigns should get first impressions within 3 days (Microsoft blog, Nov 2024).
- Judge placement data over "a few weeks or conversion cycles"; frequent manual placement exclusions can interfere with learning.
- Maximize Conversions (Microsoft Q&A support answer, Oct 2023): have 30 conversions in the previous 30 days, expect about 2 weeks of learning, then run 2 to 4 more weeks before evaluating. Don't change budgets or goals during learning. Don't use it if most conversions happen more than 7 days after the click.

## Tracking

- The Microsoft Channel app for Shopify pushes the catalog to Microsoft Merchant Center and adds the UET tag to every page. Adding UET by hand too can create duplicate tags (Shopify community).
- **UET Conversions API:** server-to-server events, recommended together with UET, not instead of it. Batches up to 1,000 events. Dedup: the same `eventId` and `eventName` and the same UET tag ID on both. No dedup window published. `eventTime` must be within the last 90 days and still inside the goal's window (Microsoft Learn, updated 29 Oct 2026).
- Send `msclkid` whenever you have it; store the latest for 90 days. A client-side ID Sync pixel is required for remarketing and "strongly recommended" for measurement.
- Consent: if `adStorageConsent` is left out, CAPI treats the event as consent granted. Events marked "D" aren't used for attribution or retargeting.
- **Refunds stay counted** unless you send restate or retract with a `transactionId`.
- CAPI access is disputed: the Learn guide has no beta label, but practitioners reported per-account pilot approval in Aug 2026 and a Q&A thread reports "Authorization Token not available". Check in the account.
- Enhanced conversions: send hashed email and phone on all events (normalize: trim, remove dots and +alias from the local part, lowercase, SHA-256). Offline import accepts a hashed email or phone; msclkid becomes optional then (unverified). With Maximize Conversions, upload offline conversions daily, ideally within 2 days (2023 support answer).

## Attribution

- Conversion window per goal from 1 minute to 90 days, default 30 days (quoted in Microsoft Q&A).
- Default model: Last Click. View-through conversions stay out of "Conversions" and appear under "View-through conversions" and "All conversions". The view window can be up to 30 days and needs the account setting `IncludeViewThroughConversions` on. A 2020 Microsoft post set the default view window at 1 day; no newer default found.
- Microsoft treats its own tracking as the source of truth and expects some gap with GA4 (Q&A).
- Over-reporting: last click inside 30 days only sees Microsoft clicks, so an order touched by Google, Meta and Microsoft can be claimed in full by each; brand search is where the overlap is biggest. "All conversions" includes views, and Audience Network impressions can earn view credit: use "Conversions" for store comparisons.
- Under-reporting: browser-only UET loses conversions to ad blockers, consent denials and lost `msclkid` (redirects, broken tracking templates). Holiday journeys averaging 52 days can fall outside 30 days.

## Creative and feed

- Shopping and Copilot product cards: clear titles, descriptions, availability and prices. "Offer Highlights" (free delivery, guarantees, returns) through a custom feed field, live for retail in English-speaking markets.
- Merchant Center supports supplemental feeds. Import Center can pull campaigns from Google, Meta and Pinterest.
- PMax Final URL expansion can send people to wrong pages; check the landing page report.
- Google imports: tracking templates and UTMs can break, match types may need resetting, and Microsoft needs its own negative lists (practitioners).
- Advertisers in Microsoft's forum report ads created for them without asking, linked to auto-applied recommendations.

## Judging it fairly

- Microsoft search mostly catches the same intent as Google. Split brand from non-brand before comparing ROAS and use the search terms report.
- Watch Audience Network spend inside "Search" campaigns: one forum thread reported 77% of a search campaign's spend going to display traffic.
- Copilot ads: Microsoft reports 5.7x higher CTR than Search and calls it "observed, non-causal". Not an ROI figure.
- Compare desktop vs mobile store conversion rates before judging: Microsoft's audience data is PC-based.

## Common mistakes

- Blind Google import with scheduled imports left on. In a May 2026 forum case, auto-import turned paused campaigns back on at the Google budget. Sources disagree on keeping recurring imports at all.
- Assuming imported conversion goals work: validate UET and goals after import.
- Copying Google bids 1:1. One practitioner cuts them 20 to 30%: a rule of thumb, not Microsoft's.
- Audience Network inside Search campaigns: eligible by default. Microsoft support says there's no full self-serve opt-out; the best control is ad distribution "Microsoft sites and select traffic" at ad group level, plus website exclusions and the publisher report (Q&A moderators; some forum answers claim a -100% bid adjustment works).
- Search partners left on: set per ad group, easy to miss (practitioner).
- Auto-applied recommendations: older coverage (about 2022) says advertisers were opted in by default; opt out under Recommendations, Auto-apply. Confirm the current default in the account.
- Channel app tag plus a manual UET tag, or CAPI and UET without a shared eventId.
- Maximize Conversions with long conversion lags or under 30 conversions a month.
