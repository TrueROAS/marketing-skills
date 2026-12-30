---
name: store-voice
description: Builds and keeps the store's voice profile, the one file every copy skill reads so drafts sound like the store and only say what it can prove. Captures how the store writes from 10 to 20 real samples, the words it uses and never uses, a claims ledger (allowed with a source, needs evidence, never), store-wide facts such as shipping and returns, the offers running with their end dates, and a Learnings table of what tests showed. Use when someone says "make it sound like us", "set up our brand voice", "write brand guidelines", "tone of voice", "this doesn't sound like our brand", "what are we allowed to claim", "add this to words we never use", "log this test result", "remember that we never say that", or "our copy all sounds different". The copy-check skill uses its banned words and claims ledger.
---

# Store voice

One file that every copy skill reads: `store-voice.md`. It holds how the store writes, the words it never uses, what it may claim, store-wide facts, the offers running and what tests have shown. Correct a draft once, record it here, and every skill gets it right the next time.

## Step 0: Check what exists

- If `store-voice.md` exists, read it and update it. Ask what changed; do not rebuild from scratch.
- If the store has a brand book, read it, but treat it as a description of the voice they want. The samples show the voice they have. Where the two disagree, ask which wins.
- If `customer-language.md` exists (from `customer-language-research`), take its word gap list into Step 4.

## Step 1: Collect real samples

Ask for 10 to 20 pieces the store wrote and stands behind, from several channels:

- The emails and ads that sold best, judged on orders where possible, not opens or likes
- Product descriptions the founder is proud of
- Support replies customers thanked them for
- The about page, founder posts or interviews in the founder's own words
- Packaging inserts, order confirmation text, social captions

Also ask for two or three "not us" examples (old copy, a competitor, a rejected draft) and what is wrong with each. Leave out AI drafts nobody edited and agency templates the store never signed off.

With fewer than five samples, build a provisional profile, label it provisional, and ask the founder:

1. How would you describe your customer to a friend?
2. What would you never say in an ad?
3. Which brands' writing do you like, and why?
4. How do you sign off an email to a customer?
5. What do customers thank you for?

## Step 2: Mechanics

Rules anyone can check, each with a real line from the samples.

| Item | Decide |
|---|---|
| Who speaks | "We", "I" (the founder), or the brand name |
| The reader | "You"; first names in emails or not |
| Sentence length | Typical length in the samples; how short the shortest go |
| Contractions | Yes or no |
| Spelling and formats | US or UK English (or the store's language); currency format; dates |
| Capitals | Sentence case or Title Case headings; product names exactly as written |
| Emoji | None, or which ones and where |
| Exclamation marks | Never, or at most one per piece |
| Dashes | No em dashes in short copy (they read as generated); in long copy only if the samples use them |
| Humour | None, dry or playful; swearing or not |
| Numbers | Digits or words |
| Email and SMS | Greeting, sign-off, sender name |
| Money talk | "Sale", "offer", "deal"; words never used about price |

## Step 3: Traits

Three to five traits. Write each in three parts:

| Trait | Means | Does not mean | Real line from the samples |
|---|---|---|---|
| Plainspoken (made-up example) | The fact first, short sentences | Cold or blunt | "Washes at 40. Dries flat in a few hours." |

A trait with no real sample line is a wish, not the voice. Label it "aim" until the store has written something that shows it. Write the profile in the store's own language: a Swedish store gets Swedish samples and Swedish word lists.

## Step 4: Words

- **Product words:** every product name exactly as written, plus the names customers use (from the word gap list).
- **Use:** phrases that are the store's own.
- **Never use:** each banned word with its reason: brand choice, legal or category risk ("cure", "detox" for a supplement brand), or sounds like a competitor. The `copy-check` skill reads this list.
- **Competitors:** whether copy may name them.

## Step 5: Claims ledger

| Claim | State | Source, or what would allow it | Where it may run | Checked |
|---|---|---|---|---|
| "Free returns within 30 days" | Allowed | Returns policy page | Everywhere | 5 Nov 2026 |
| "Our bestselling sheet" | Needs evidence | Sales report naming the period and range it beats | n/a | 5 Nov 2026 |
| "Hypoallergenic" | Never | No test; a medical-sounding claim | n/a | 5 Nov 2026 |

(Rows invented to show the format.)

- **Allowed** needs a document the store could show a regulator or a doubtful customer.
- **Needs evidence** names the evidence. When it arrives, the claim moves to Allowed with the date.
- **Never** gives the reason.
- Claims that age (review averages, "bestseller", customer counts) get re-checked monthly. Past their date they go back to Needs evidence.
- Category rules are strict for health, food and supplements, cosmetics, kids and environmental claims. In the EU, generic claims such as "eco-friendly" are banned from 27 Sep 2026 unless the trader can show recognised excellent environmental performance; in the US, the FTC expects competent and reliable scientific evidence for health claims. Detail and other markets: `copy-check`.

## Step 6: Store facts and offers

**Facts.** Shipping times and costs per market, free shipping threshold, returns window and who pays return shipping, guarantee terms, where products are made, payment options, support hours. Each one links to its policy page or document. A value that only seems likely is still made up: leave it blank and ask.

**Offers running.** Offer, scope (products, customers, channels), depth, start, end with date, time and time zone, and any code. `offer-and-promo-design` writes these rows; `copy-check` reads the end dates to test urgency lines. Delete an offer the day it ends.

## Step 7: Learnings

| Learning | Evidence | Applies to | Status | Date |
|---|---|---|---|---|
| Problem-first hooks beat product-first for cold traffic | Two tests, dates, purchases per variant, cost per purchase, store orders or platform-reported | Meta prospecting | Active | 2 Oct 2026 |

(Row invented to show the format.)

- "Worked well" is not a learning. Record the metric, the comparison, the dates and the sample. Let the ads set's `ad-creative-testing` decide whether a result is real or too early, and record only what it calls.
- Say whether the numbers are store orders or what the platform reported. For "which copy sold", store orders are the better judge.
- Status: Active (use it), Watch (one result, needs a repeat), Retired (stopped holding).
- Drafting skills read Active rows first, never offer a Retired angle as new, and say when a draft goes against a learning.

Judging copy on store orders by hand means matching orders to ads in a spreadsheet. If you want it every day, TrueROAS (made by the team behind these skills) matches every order to the visits and ads behind it, counts each order once, and shows it next to what the platform reports: trueroas.com.

## Step 8: Corrections

When the person corrects a draft ("we'd never say that", "too formal"), ask once whether it is a rule for everything. If yes, add it to Words or Mechanics with the date. A one-off taste call stays out of the file.

## Step 9: Test the voice

Show the founder three lines on the same subject: one from a real sample, two new drafts written from the profile. If they cannot pick the real one, the profile works. If they can, ask what gave it away and add that to Mechanics.

## Answer and save

Save as `store-voice.md` (layout: [references/voice-profile-template.md](references/voice-profile-template.md)): at the project root in Claude Code, in the Project's knowledge on claude.ai, or pasted at the start of a chat. Keep it under about 150 lines so it is read in full; move retired learnings and ended offers to an archive section.

In chat, give the voice in two or three plain sentences, the traits table, the never-use list, the claims that need evidence, and then the file.

## References

- [references/voice-profile-template.md](references/voice-profile-template.md): the full file layout with every section.
- [references/sources.md](references/sources.md): sources, dates, and the skills this one borrows ideas from.
