# Sources: email-sms-flows

Last checked: 5 Nov 2026

The date below is the day each page was read. Email platforms, inbox providers and SMS rules change; open the page again before a decision depends on a detail. Nothing here is legal advice.

## Platforms and providers (read 5 Nov 2026)

| Fact | URL |
|---|---|
| Gmail, all senders: SPF or DKIM, PTR records, TLS, spam rate below 0.3%. Senders over 5,000 a day: SPF, DKIM, DMARC; one-click unsubscribe and a visible unsubscribe link. Monitoring target: spam below 0.10%, never 0.30% | https://support.google.com/a/answer/81126 |
| Apple Mail Privacy Protection downloads remote content in the background regardless of engagement; hides IP address | https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/ |
| Klaviyo preview text: display varies by device and inbox, example chart 34 (Gmail iOS) to 236 (Outlook.com) credited to Email on Acid; empty preview pulls the start of the email (page updated 7 Jul 2025) | https://help.klaviyo.com/hc/en-us/articles/115005082687 |
| Klaviyo Smart Sending: email 16 hours, SMS 24 hours by default; on in many pre-built flows; transactional never skipped (page updated 22 Oct 2026) | https://help.klaviyo.com/hc/en-us/articles/115002779311 |
| SMS segments: GSM-7 160 and 153, UCS-2 70 and 67; one UCS-2 character switches the message; curly quotes are not GSM-7; keep under 320 characters; Twilio bills per segment | https://www.twilio.com/docs/glossary/what-sms-character-limit |

## Regulation (read 5 Nov 2026)

| Fact | URL |
|---|---|
| 47 CFR 64.1200: prior express written consent for autodialed or prerecorded advertising and telemarketing calls to mobile numbers; no telephone solicitations before 8 a.m. or after 9 p.m. local time | https://www.law.cornell.edu/cfr/text/47/64.1200 |

## Not verified, so left out or marked

- Whether and how US courts and the FCC treat each kind of marketing text under the TCPA (stated only as how SMS platforms apply consent).
- State quiet hours and consent laws, A2P 10DLC registration, CTIA opt-out wording.
- CAN-SPAM, EU and UK consent rules (GDPR, ePrivacy, PECR).
- Gmail clipping size; Yahoo sender requirements.
- Generic flow timings and benchmark open, click or conversion rates (sources conflict; the skill uses the platform's defaults and the store's own data instead).

## Inspired by

Ideas and methods only, re-expressed in our own words for e-commerce. No text, examples or lists were copied.

- Checking overlap, re-entry and smart sending between browse, cart and checkout flows before writing, judging flows on revenue per recipient instead of opens, and skipping findings too small to matter, adapted from getzaymo/zaymo-claude-plugin `klaviyo-flow-audit` (MIT).
- No discount in the first recovery message, and mapping the abandonment doubt to the price band, adapted from coreyhaines31/marketingskills `sms` (MIT) and coleschaffer/dtc-copywriting-skills `cart-abandonment-flow` (MIT).
- One email with one job, and the preview text as the second half of the subject, adapted from coreyhaines31/marketingskills `emails` (MIT) and avectats7/copy-that-sells formats (MIT).
- Doing the SMS segment math, with sender identity and one link per text, adapted from coreyhaines31/marketingskills `sms` (MIT).
- Using "last chance" once and only when true, adapted from coreyhaines31/marketingskills `offers` (MIT).
