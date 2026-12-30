# Text lengths and safe zones by placement

Read on 5 Nov 2026. Meta's ads guide pages carry no visible date, were served in Swedish to the reader, and change without notice. Before a bulk upload or a decision that depends on a number, open the placement's page again (URLs in `sources.md`).

## Meta

Meta lists these under "text recommendations". They are what Meta suggests for the text to display well, not the maximum the field accepts.

| Placement and format | Primary text | Headline | Ratio | Safe zone |
|---|---|---|---|---|
| Facebook Feed, image | 50 to 150 characters | 27 characters | not re-checked for image | n/a |
| Facebook Feed, video | 50 to 150 characters | 27 characters | 4:5 | n/a |
| Instagram Feed, image | 125 characters | 40 characters | 4:5 | n/a |
| Instagram Reels, video | 44 characters | not listed | 9:16 (1440 x 2560 recommended) | Keep at least 14% top, 35% bottom, 6% each side free of text, logos and key elements |
| Instagram Stories, video | 125 characters | not listed | 9:16 | About 14% top, 35% bottom, 6% sides |

What this means for writing:
- On Reels the primary text recommendation is 44 characters. Treat Reels copy as one short line, and put the argument in the video itself.
- Headline length differs by a factor of about 1.5 between Facebook Feed (27) and Instagram Feed (40). If one headline must serve both, write to 27.
- Description has no recommendation on the pages read. Treat it as optional.
- Text placed in the bottom 35% of a 9:16 asset can be covered by the caption, profile and button. Keep on-image headlines in the middle band.
- The Facebook Reels ads guide URL returned "not found" on 5 Nov 2026. Use the Instagram Reels row as the working guide and check Ads Manager's preview for Facebook Reels.

Not verified on Meta's own pages this pass, so do not state as Meta's rule:
- How many text options (primary texts, headlines) one ad in a Sales campaign accepts. Third-party guides say up to 5 each. Meta's dynamic creative page says up to 5 headline options, but the same page says dynamic creative may not be available for Sales ad sets since June 2024; Meta's text generation makes up to 5 variations. Check in Ads Manager.
- The hard maximum character counts of each field.
- Where exactly Meta truncates primary text with "See more" on each placement. Check the ad preview.
- The wording of Meta's personal attributes policy (title and summary seen in search only; the page renders client-side).

## TikTok

From TikTok's TopView ad specifications page (updated Oct 2026):

| Item | What TikTok says |
|---|---|
| Non-Spark ad captions | "They support max 100 characters" |
| Display | Keep captions within 50 characters for Chinese, Japanese and Korean, or 100 characters in other languages, so the "See more" message does not cover them |
| Spark Ads | Captions come from the organic post; the page says both "no caption limit" (Spark pull) and "max 100 characters or blank caption" (ad caption section). Treat 100 as the safe working length |
| Emoji and lines | "Emojis occupy a 2-character space". At most 4 lines show; past that, a "See more" message covers the text |

That page is for TopView, a reservation format. TikTok's auction in-feed ads page (updated Jun 2026) gives no character limit: it says at most 4 lines of caption show, emoji included, and that non-Spark captions take no clickable links, @ symbols or hashtags. Third-party guides give 1 to 100 or 12 to 100 characters for in-feed ad text; not verified. Check the in-feed spec in TikTok Ads Manager.

## Counting characters

- Count every character, including spaces and punctuation.
- In a spreadsheet, `=LEN(A2)` gives the count. Print the count next to every line you hand over.
- Emoji may count as more than one character in some tools. If a store's voice uses them, check the count in the platform's own preview.
