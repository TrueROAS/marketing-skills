# Email rules and facts

Read 5 Nov 2026 (URLs in `sources.md`). Inbox providers and email platforms change their rules; check the page before a decision depends on it. Not legal advice.

## Subject and preview text

- Klaviyo says (help page updated 7 Jul 2025) that how much preview text shows depends on the device and inbox, that smaller screens show fewer characters, and to "Keep preview text concise". Its example chart, credited to Email on Acid, runs from 34 characters (Gmail on iOS) to 236 (Outlook.com), and Klaviyo calls those counts examples, not guaranteed limits.
- If preview text is empty, inboxes pull the beginning of the email, which can be image alt text or the navigation bar.
- So: the point of the preview in its first 30 or so characters; the subject and preview read as one sentence in two parts; neither repeats the other.

Made-up pairs:

| Subject | Preview | Why it works |
|---|---|---|
| Your duvet cover is still in your cart (38) | Check the size guide first. Returns are free for 30 days (56) | Item first, then the doubt answered |
| The pan is back in 12 inch (26) | 340 restocked this morning. Last batch sold out in 9 days (57) | Restock news, then a real number `[NEED: stock and sell-out log]` |

## Gmail sender requirements (Gmail Help, "Email sender guidelines")

For all senders to Gmail accounts (requirements):
- "Set up SPF or DKIM email authentication for your sending domains."
- Valid forward and reverse DNS (PTR) records, a TLS connection, messages formatted to RFC 5322.
- "Keep spam rates reported in Postmaster Tools below 0.3%."

For senders of more than 5,000 messages a day to Gmail accounts, also:
- "Set up SPF and DKIM email authentication for your domain."
- "Set up DMARC email authentication for your sending domain." (Google says the DMARC policy can be set to none.)
- "Marketing messages and subscribed messages must support one-click unsubscribe", and "include a clearly visible unsubscribe link in the message body."
- Spam rate below 0.30%.

Google's monitoring advice on the same page (a target, not a requirement): "Keep spam rates reported in Postmaster Tools below 0.10% and avoid ever reaching a spam rate of 0.30% or higher."

The page read does not state how fast unsubscribes must be honoured or a message size limit. Smaller senders: meet the bulk-sender rules anyway; email platforms set most of them up when the sending domain is authenticated.

## Opens are not a reliable metric

Apple says Mail Privacy Protection "downloads remote content in the background by default, regardless of whether you engage with the email", through relays that hide the IP address. The tracking pixel loads whether or not the person read the email, so opens from Apple Mail users are inflated. Judge on clicks, placed orders and revenue per recipient. Do not use opens to decide who is engaged for sunset flows.

## Klaviyo Smart Sending (help page updated 22 Oct 2026)

- "By default, the email Smart Sending window is 16 hours."
- "By default, the SMS Smart Sending window is 24 hours."
- "Smart Sending is enabled for flow messages in many pre-built flows."
- "Messages marked as transactional in Klaviyo are never skipped by Smart Sending."

Other platforms have similar frequency caps under other names; check the platform's docs.

## Consent outside the US

EU and UK rules on marketing email and SMS consent (GDPR, ePrivacy, PECR) were not verified for this skill. Use the platform's consent settings for those regions and have the merchant confirm with counsel.

## Not verified, so left out

- Gmail clipping size for long emails.
- CAN-SPAM details beyond what the platforms enforce.
- Yahoo's sender requirements (similar to Gmail's in practice, not read this pass).
