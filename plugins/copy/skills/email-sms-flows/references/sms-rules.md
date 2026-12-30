# SMS rules and facts

Read 5 Nov 2026 (URLs in `sources.md`). Not legal advice: SMS consent rules carry real penalties, so the merchant confirms its setup with counsel and its SMS platform.

## Segment math (Twilio)

| Encoding | One message | Per segment when split |
|---|---|---|
| GSM-7 | 160 characters | 153 characters |
| UCS-2 | 70 characters | 67 characters |

- Twilio says: "If your message includes a UCS-2 character like an emoji or a Chinese hanzi, SMS switches to the UCS-2 encoding." One emoji turns a 160-character message into three segments.
- Twilio also says GSM-7 "doesn't include curly quotation marks". Word processors and some AI tools insert curly quotes and apostrophes; they switch the message to UCS-2 too. Use straight quotes.
- Twilio suggests keeping messages under 320 characters and checking segments with its segment calculator before sending.
- Twilio says it "bills SMS per message segment sent"; other SMS platforms price their own way, so check the platform's pricing. Removing one non-GSM character can save a segment on every message sent.

Made-up examples:

| Text | Characters | Encoding | Segments |
|---|---|---|---|
| Acme Linen: your duvet cover is saved. Back to checkout: example.com/c/8Kx Reply STOP to opt out | 96 | GSM-7 | 1 |
| Same text with one emoji added | about 98 | UCS-2 | 2 |
| Same text with one curly quote or apostrophe in place of a straight one | 96 | UCS-2 | 2 |

## Consent and timing in the US (47 CFR 64.1200, FCC rule)

- Calls that include or introduce an advertisement, or are telemarketing, made with an autodialer or an artificial or prerecorded voice to mobile numbers need "prior express written consent of the called party".
- Telephone solicitations may not be made "before the hour of 8 a.m. or after 9 p.m. (local time at the called party's location)".
- US SMS platforms apply consent rules to marketing texts and offer quiet-hours settings. Some states set stricter rules; the platform's compliance settings and counsel decide.

## Writing rules (practice)

- Store name in the first words, so the reader knows who is texting.
- One link and one action.
- Opt-out instructions as the platform and carriers require.
- Straight quotes, no emoji unless the extra segments are worth it.
- Send inside quiet hours in the recipient's time zone.
- Fewer texts than emails; keep SMS for checkout abandonment, shipping, and real launches or sales.

## Not verified, so left out

- Carrier and CTIA wording rules for opt-out and sender identification.
- A2P 10DLC registration steps.
- State-by-state quiet hours and consent rules.
- EU and UK SMS consent rules.
