# AI tells in store copy

Word lists checked: 5 Nov 2026. The words models overuse shift with each model version, so refresh the word lists every few months. The sentence shapes change much more slowly; check them first.

Most of these are old copywriting devices. They read as generated when they appear by default, several at once, and with no fact behind them. So some are banned outright and some are capped.

- **Ban:** a tell even once in a piece of copy.
- **Cap:** fine once per piece (one ad, one email, one page section), a tell when repeated or stacked.
- **Short copy:** ad text, headlines, subject lines, preview text, SMS, product titles, buttons. **Long copy:** product descriptions, emails, landing page sections.

## How to scan

With a shell, run each search string over the copy (`grep -n -i -E '<pattern>' copy.txt`; use `grep -P` for the em dash: GNU grep or `rg`, since macOS grep has no `-P`). Without one, read for the shapes. A hit is a place to look, not a verdict: read the sentence and decide.

## Shapes

| Shape | Looks like (made-up examples) | Search for | Fix | Level |
|---|---|---|---|---|
| Staged contrast | "It's not a moisturiser, it's a reset." "More than a hoodie." "Less scrolling, more sleeping." | `n't\b[^.!?]{0,60}[,.;] *(it|they|this)('s| is| are)`, `\bnot (just|only)\b`, `\bmore than (a|an|just)\b`, `\bless \w+, more\b` | State the real claim with its fact | Ban |
| Absence list | "No parabens. No fillers. Just skin." "Zero sugar, zero guilt." | `\b(no|zero) \w+[.,] *(no|zero)\b`, `\bjust \w+\.$` | Say what is in it. One absence buyers ask about may stay | Ban |
| Tail pile-up | "Made from merino, keeping you warm all winter long." | `, (ensuring|making|giving|leaving|helping|allowing|keeping|so you can)\b` | End at the claim. A new fact gets its own sentence | Ban |
| Answering its own question | "The secret? Cold brew." "Why linen? Because..." | `\b(the (secret|result|catch|best part|difference|trick))\?`, `\bwhy \w+\? *because\b` | Delete the question, keep the answer | Ban |
| Drumroll | "Here's the thing: it works." "One word: comfort." | `(here's the (thing|deal|truth|kicker)|the truth is|one word|spoiler)\b` | Say it as a plain sentence | Ban |
| Stock opener | "Imagine waking up...", "Whether you're a runner or a walker...", "In a world of fast fashion...", "Introducing..." | `^(imagine|whether you're|in a world|introducing|meet your new|say hello to|look no further)` | Open with the product, the problem in the buyer's words, or the offer | Ban |
| Tidy closer | "Because you deserve it." "Your skin will thank you." "Comfort, redefined." | Read the last line of each piece | End on the offer, a fact, a review line or the call to action | Ban |
| Wisdom line | "Great sleep starts with great sheets." | Read lines that state a general truth | Replace with the specific fact it gestures at, or cut | Ban |
| Talking about the copy | "Here's why this matters." "Let's break it down." | `(here's why|let's (break|dive|talk)|the takeaway)` | Delete | Ban |
| Em dash in short copy | "Soft, warm" + U+2014 + "made to last" | `grep -P '\x{2014}'` (and a spaced en dash, `\x{2013}`) | Full stop, comma, colon or brackets | Ban in short copy; in long copy only if the voice profile allows it. Readers still take it as a sign of AI, though newer models avoid it (see below), so its absence proves nothing |
| Groups of three | "Soft, breathable and sustainable." "Look good, feel good, do good." | Count lists of exactly three | Use as many items as there are real facts; often the single strongest one | Cap |
| Fragment run | "Light. Strong. Yours." | Three or more sentences under 4 words in a row | Merge into one sentence that carries a fact | Cap |
| Even rhythm | Every sentence 12 to 18 words; every section the same size | Look at sentence and section lengths | Let the important part run long and the minor part shrink | Cap |
| Dodging "is" | "Serves as the perfect gift." "Boasts a 10-year warranty." | `\b(serves as|stands as|boasts|represents|acts as)\b` | Use "is", "has" or the real verb | Cap |
| Product as hero, buyer absent | "Our formula empowers your skin." | `\b(our|the) (formula|product|solution|blend) (empowers|enables|allows|helps)\b` | Make the buyer or a concrete action the subject | Cap |
| Synonym rotation | One product called a formula, a blend, a solution and an elixir | Read the nouns for the product | Use the word customers use, every time | Cap |
| Fake range | "From the gym to the boardroom." | `\bfrom (the )?\w+ to (the )?\w+\b` | Name the real use | Cap |

## Words

Replace the word with the fact it stands in for. Swapping it for a synonym creates a new tell.

- **Inflated verbs (cap: two in one piece means rewrite):** elevate, transform, revolutionise, empower, enhance, optimise, harness, unleash, redefine, reimagine, curate, indulge, discover, experience (as a verb in "experience the difference"), plus the hype verbs that promise lift-off, power-ups or opening doors.
- **Empty product adjectives (cap):** premium, luxurious, high-quality, timeless, versatile, effortless, seamless, innovative, cutting-edge, ultimate, essential, iconic, must-have, perfect (as in "perfect for any occasion").
- **Store-copy stock phrases (ban):** "crafted with care", "designed with you in mind", "made with love" (unless the voice profile owns it), "take your X to the next level", "say goodbye to X", "the X you deserve", "experience the difference", "look no further", "elevate your routine", "treat yourself to", "join thousands of happy customers" (unless the number is real and sourced).
- **Model vocabulary (ban):** delve, tapestry, testament, realm, embark, beacon, multifaceted, myriad, plethora, meticulous, intricate, utilise, leverage (as a verb), landscape (unless literal), journey (unless literal), "plays a crucial role", "in today's fast-paced world".
- **Empty intensifiers (cap):** truly, really, incredibly, genuinely, simply, absolutely, literally, deeply.
- **Filler transitions (ban in short copy):** moreover, additionally, furthermore, importantly, "it's worth noting", "at the end of the day", "ultimately".
- **Weasel sources (ban):** "experts agree", "studies show", "dermatologists love", "customers rave". Name the source or cut it.

## Formatting tells

- Emoji as bullet points or headings (cap; ban unless the voice profile uses them).
- A bold label on every bullet, or every bullet starting with the same word.
- Title Case On Every Heading, unless the brand style uses it.
- Exclamation marks in a row, or one in every line.
- Decorative arrows, ticks and special letters in body copy.

## Second-generation tells

These appear in copy that has already been cleaned once, and in output from newer models. Wikipedia's AI-cleanup guide, read 5 Nov 2026, dates the em dash tell to 2022 through September 2026: newer models avoid em dashes and other varied punctuation, so text that runs only on commas and full stops has become a sign of its own (the page flags that last point as needing a citation, so treat it as a lead, not a rule).

- **Flat punctuation.** Every sentence joined by commas and ended by full stops, nothing else, at the same length. Vary sentence length from the thought, and use a colon, brackets or a question where a person would.

- **A new habit replaces the old one.** Every former staged contrast now ends in ", because...", every closer is a list of specs. Break any pattern that appears three times.
- **Precision as a style.** Every claim gets a suspiciously exact number or a too-neat customer story. Each number and story must be real; if not, `[NEED: ...]`.
- **Clever pairings.** "Your morning, minus the mess." One is fine when the brand is playful and it says something true.
- **Casual and all-knowing.** A chatty voice that never admits a limit. Say who the product is not for.

## Still fine

- Customer quotes, exactly as written, even when they contain tells.
- A real list of three.
- One fragment chosen on purpose.
- FAQ questions.
- One plain absence buyers ask about: "No subscription needed", "Fragrance-free".
- A formal voice that makes specific claims.
- Anything the voice profile records as the brand's own habit.

## What human copy has that generated copy lacks

Use this when rebuilding a Case A draft (SKILL.md Step 1). Decide who is writing (the founder, the person who designed the product, the support lead) and what they know best. Then:

- Spend the most words on what that person knows best, and the fewest on what they do not.
- Mix precise product terms with plain words.
- State one opinion someone could disagree with ("We stopped selling the cheaper version because it pilled").
- Say who it is not for.
- Never invent the writer's experience. Opinions and emphasis can be chosen; stories, customers and results must come from the person. Otherwise mark `[NEED: founder story]`.
