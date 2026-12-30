# Google Ads text limits

Read on Google's own pages on 5 Nov 2026 (URLs in `sources.md`). Google's help pages show no "last updated" date, so open the page again before a bulk upload.

## Responsive search ads (Google Ads Help, "About responsive search ads")

| Field | Limit | Count |
|---|---|---|
| Headline | Up to 30 characters | Minimum 3, up to 15 |
| Description | Up to 90 characters | Minimum 2, up to 4 |
| Display path | Up to 15 characters each | 2 fields |

- Double-width characters (Korean, Japanese, Chinese) count as 2.
- "Assets can be shown in any order, so make sure they make sense individually or in combinations."
- "a minimum of one headline and one description will be selected to show in different combinations and orders."
- Pinning "isn't recommended for most advertisers". Headline positions 1 and 2 and description position 1 always show if pinned; headline 3 and description 2 are not guaranteed. If every position is pinned, unpinned assets do not show.
- Tip on the same page: "Implement at least 2 responsive search ads (RSA) with Good or Excellent Ad Strength per ad group."
- The page gives no maximum number of RSAs per ad group. Practitioners commonly cite 3 enabled RSAs per ad group; not verified.

## Ad Strength (Google Ads Help, "About Ad Strength for responsive search ads")

- "Ad Strength doesn't determine whether your ad is eligible to serve."
- "A keyword must be contained entirely within a single headline to improve Ad Strength."
- "Avoid repeating the same content across different assets."
- "Avoid pinning headlines or descriptions unless necessary, as it limits the system's ability to test combinations." If pinning is needed for compliance, pin several distinct versions to the same position.
- Google's figure: advertisers who improved Ad Strength from Poor to Excellent found 15% more clicks and conversions on average (internal data, 15 to 20 Aug 2025). Google's own data over five days; treat as Google's claim, not a forecast for one account.

## Sitelinks

| Field | Limit | Source |
|---|---|---|
| Sitelink text | 25 characters in most languages, 12 in double-width languages | Google Ads Help, sitelink assets |
| Description line 1 and 2 | 1 to 35 characters each; if one is set, the other must be too | Google Ads API reference, SitelinkAsset (the help page gives no number) |

- Search and PMax: at least 2 sitelinks needed to show; up to 6 on desktop, up to 8 on mobile.
- Google recommends "at least 6 sitelinks with descriptions for all your high-volume ad groups, asset groups, and campaigns".
- Demand Gen: up to 4; same or similar sitelink texts will not serve together.

## Callouts

- "Callout text is limited to 25 characters in most languages" (12 in double-width languages).
- Up to 10 callouts can show, depending on space, browser and device.
- Google's advice: business-wide facts at account or campaign level, specific ones at ad group level; be specific; keep it brief.

## Structured snippets

- Choose a header from Google's fixed list: Amenities, Brands, Courses, Degree programs, Destinations, Featured hotels, Insurance coverage, Models, Neighborhoods, Service catalog, Shows, Styles, Types.
- Enter at least 3 values; Google suggests at least 4.
- Header and values must match; a mismatch is the most likely cause of disapproval.
- Lower levels override higher ones (ad group over campaign over account). Snippets are not clickable.
- The help page gives no character limit for values. The Google Ads API reference (StructuredSnippetAsset, read 5 Nov 2026) says 3 to 10 values of 1 to 25 characters each.

## Performance Max (Google Ads Help, "Performance Max campaigns specs and format requirements")

| Asset | Limit | Count |
|---|---|---|
| Headline | 30 characters max; include at least one with 15 characters or less | Minimum 3, maximum 15; recommended 11+ |
| Long headline | 90 characters max | Minimum 1, maximum 5; recommended 2+ |
| Description | 90 characters max | Minimum 2, maximum 5; recommended 4+. Google's PMax text best-practices page gives a minimum of 3; write at least 3 |
| Business name | 25 characters max; no extra symbols or promotional text; matches the domain or the verified business name | 1 |
| Call to action | Automated by default, or pick from a list | 1 |

Some public guides say one PMax description must be 60 characters or less. The current spec page does not say so (checked 5 Nov 2026).

## Merchant Center promotions

- Promotion title up to 60 characters; promotions run at most 183 days; Google reviews each one; shipping promotions need a code; available in a listed set of countries (as recorded in the ads set's Google research, read 5 Nov 2026).

## Editorial policy (Google Ads policy, "Editorial")

Not allowed, among others: capitalisation not used correctly or for its intended purpose; punctuation or symbols not used correctly or for their intended purpose; gimmicky spacing; "Non-standard, gimmicky, or unnecessary repetition of names, words, or phrases"; ads or destinations that "don't name the product, service, or entity they are promoting"; text that is incomprehensible. The page gives no exact rule for a single exclamation mark. Google's "Punctuation and symbols" policy page bans punctuation repeated in a row ("flowers!!") and gimmicky symbols, and lists emoji as invalid or unsupported characters.

## Not verified, so left out or marked

- Maximum enabled RSAs per ad group.
- Google's trademark policy details for competitor names in ad text.
- Where each PMax text asset appears on each channel.
