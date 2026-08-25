# JAANKARI · जानकारी — Right to Information

**Independent UX prototype. Not affiliated with, endorsed by, or connected to any
government body. No data is submitted to any official system. Every figure, date,
fee, registration number, authority classification and quoted provision on screen
is sample data and is marked as such.**

Open `index.html` directly from disk. No build, no server, no dependencies.

---

## The thesis

Most RTI applications fail **before anyone reads them**. They go to the wrong
government, or they ask for a reason instead of a record, or they ask for
"all information about" something, or they carry no time period, so the reply can
be anything at all. The fee is ten rupees and the wait is thirty days, and both
are spent before the question is even considered.

The object of an RTI application is narrow and specific: **a named record, held by
a named authority, for a named period, that a citizen has a statutory right to
see.** So this prototype is not a prettier form. It is a machine for preventing
failure, in this order:

1. **Can this portal reach them at all?** (jurisdiction — screen one, always)
2. **Is this a question about a record?** (the quality meter)
3. **Did anyone tell you the appeal window opened?** (the clock)

## The headline number

Hand-counted on this prototype against a hand-counted walk of the official
journey. **Both counts are ours, both are sample figures, and neither is a
benchmark anyone should quote.**

| Job | Official journey | Here |
|---|---|---|
| Work out whether this portal can help at all | 9 steps | **1** |
| File a well-formed request | 14 steps | **7** |
| File a first appeal | 11 steps | **3** |

Job 1 is the headline, and the reason is arithmetic rather than design: an hour
spent preventing a misdirected application saves ₹10, thirty days, and the
particular demoralisation of being told a month later that your question was
never read.

## The fingerprint

**The front door is a rejection engine.** Screen one of this product exists to
send some of its users away, politely and completely, to a portal it will not
even link to because it has not verified the address.

Full reasoning in [`docs/fingerprint.md`](docs/fingerprint.md), including the
second half of the fingerprint: **status rendered as a rubber stamp**, and a
palette so disciplined that positive findings are drawn in ink and a tick rather
than in green, because a real file does not contain a green pen.

## What was researched

**Nothing was fetched.** This build carries no VERIFIED rows.

Every row in [`research/evidence.md`](research/evidence.md) is **`ASSUMED`** tier:
the mechanics of the Act, the fee, the deadlines, the registration-number shapes
and the Central/State split are written from prior knowledge for a prototype, not
loaded from `rtionline.gov.in` or from the Act. That is precisely why the running
UI marks **every** figure as sample data, quotes every provision as sample text,
and refuses to print a State portal address as if it had checked it.

Review-by: **1 October 2026.** Research rots, and this build starts pre-rotted by
design. The first task of any real version is to replace all 22 ledger rows with
`VERIFIED` ones, each with a quotation and a retrieval date.

## What is prototype-only

- Every authority, PIO, applicant, request, registration number, date, fee,
  appeal and decision is invented. 32 sample authorities against a real list of
  thousands.
- Every quoted provision is **sample text written from memory**, rendered with a
  dotted underline and a `sample text` tag inside every citation block.
- The Central/State call on each sample authority is our reading of that row, not
  a verified register — stated on the reference table's own caption.
- State portal addresses are placeholders. The redirect screen hands you a search
  phrase to copy instead of a link, because linking to an unverified URL is the
  same fabrication as inventing a fee.
- No submission, no payment, no account, no network call of any kind after the
  webfont. "Uncertain" is a switch in the prototype strip.
- The clock reads real seconds against a sample filing date that the prototype
  controls move. Jumping to day 31 moves the sample date, not your computer.
- The receipt's QR block is drawn from the reference and is **not scannable**.
  The page says so on the receipt itself.
- The assistance layer is a deterministic rules engine. There is no model in this
  page and no request leaves it.

## Architecture

One file: `index.html` — one authored `<style>` block, one authored `<script>`
block, zero dependencies, hash routing so every view deep-links from `file://`.

| Protocol | How it is consumed here |
|---|---|
| `nagrik-profile` | Full. Reads and writes `localStorage` key `nagrik.v1`, shared with the other nine prototypes. Export / import / forget in the Fit dialog. |
| `bhasha` | Three registers over ~22 key strings with Hindi variants, script switch (Devanagari / Roman / both), legal terms glossed and never translated away. |
| `sahaay` | Forked hard. Verbs only — *Check my draft*, *Explain this screen*, *Read this screen aloud*. `Patra` may restructure and may cite; it may not add a fact, and a fabrication tripwire enforces that before render. |
| `pramaan` | Full. Client-side key before submit, receipt with what did **not** happen, A4 + 58 mm print, share-redacted, hash-chained proof of attempt. |
| `dhairya` | Three-state truth on filing, idempotency key surfaced as the user's reference, twelve designed failure screens. |
| `darpan` | Nine acceptance suites that run **in the page** on `#/judge`, over the same rules engine the product uses. |

**The rules engine is the product.** 14 diagnostic rules and 6 positive checks,
each naming the provision it derives from; a provisions table of 18 entries; a
tripwire that blocks any generated draft containing a figure, date or section
absent from both the applicant's own text and that table.

## The three grammars

- **`rail`** — dense. The Jurisdiction Gate shows the *entire* 32-row reference
  table with no search, and My Requests grows a full sortable-width table.
- **`card`** (default) — one decision per view, thumb-reachable, the gate answers
  one authority at a time.
- **`path`** — larger type, 52 px targets, tabs hidden, an explicit "Next" block
  at the foot of every view, single-column everywhere.

Switching never reloads, never scrolls you away, and never loses the draft — the
textarea is static markup and the diagnostics re-render around it.

## Accessibility

- Skip link, one `<h1>` per view, landmarks, real heading hierarchy.
- Focus moves to the view's heading on every route change; 3 px `:focus-visible`
  outlines everywhere; the Fit dialog traps focus, closes on Esc and restores.
- Arrow keys move through the authority results; every control is a native
  `button`, `a`, `input` or `select`.
- **Status is never colour alone**: every stamp is colour + a dot + uppercase
  text, every diagnostic is colour + a mark glyph + a visually-hidden severity
  word, every trail node is colour + a shape (circle, dashed circle, diamond).
- The character budget announces **only when it crosses a band** (75 %, 90 %,
  over) — 120 simulated keystrokes produce 4 announcements, asserted by a suite
  on `#/judge`.
- The clock is `role="timer"` with `aria-live="off"` and says exactly one thing
  out loud, once: that the deadline has passed.
- `prefers-reduced-motion` and `prefers-contrast` are read as defaults and kill
  the clock's tick entirely.
- **Known gaps:** no NVDA or TalkBack session was run — this build had no browser.
  The dial is `role="img"` with a text label rather than an accessible chart. The
  diff uses `<del>`/`<ins>`, which some screen readers announce sparsely; the
  plain-language list of *what changed and why* beneath it is the accessible
  equivalent and carries the same information.

## Performance

- `index.html`: **264 KB uncompressed, 77 KB gzipped**, all of it inline.
- Over the collection's ~100 KB uncompressed guidance, and that is a real miss:
  the cost sits in the provisions table, the twelve failure screens and the copy,
  all of which are the product rather than decoration. Nothing here is minified;
  a build step would take a large bite out of it.
- One network request: the Google Fonts stylesheet. With fonts blocked the page
  falls back to Georgia and Courier New and still reads as a file.
- No images. Two inline SVGs (the clock dial, the receipt's placeholder block),
  both drawn in code.
- With JavaScript off, the Jurisdiction Gate is still the page: its heading, its
  explanation of why jurisdiction comes first, and the whole Delhi explainer read
  normally. The search, the 32-row table and every other view need scripting, and
  the `<noscript>` block says exactly that rather than showing a blank sheet.

## Offline / low connectivity

Everything works. There is no network call after the font stylesheet, no
analytics, no beacon. Preferences live in `localStorage`; the draft lives in
memory for the session. On a dead connection the only visible difference is the
fallback serif.

## Language

English and Hindi, three registers each (`saral` / `standard` / `adhikarik`), with
a script switch. Statutory terms are **glossed, never translated**: *Public
Information Officer* keeps its English name with
*जन सूचना अधिकारी* beside it, because the office, the portal and the appeal form
all still say it in English and a citizen who learns only the Hindi term is worse
off at the counter.

**Honest gap:** key strings and status vocabulary swap; the long explanatory prose
does not. Half-translated is honest here. Machine-translating statute is not.

## Privacy

- Stored: the `nagrik.v1` preference object, in `localStorage`, until you press
  *Forget my settings*. That is all.
- Never stored, never sent: the draft, the dates, the BPL card number, the
  subject, the search queries. The draft lives in a JavaScript variable and dies
  with the tab.
- The share action **redacts before it produces text** — name shortened, address
  dropped, Aadhaar-shaped and phone-shaped numbers masked — because people
  screenshot these into family groups, and an undesigned share is how an Aadhaar
  number reaches a WhatsApp group.
- DPDP posture: no personal data is collected, so there is nothing to consent to,
  nothing to withdraw and nothing to erase. The one stored object is a
  preferences record the user can export or delete in one tap.

## Setup & commands

```
# no build, no install
open index.html            # or double-click it

# optional, from the repo root
npx serve .
```

Deep links, all working from `file://`:
`#/` · `#/authority` · `#/write` · `#/write/review` · `#/pay` · `#/requests` ·
`#/requests/R-1` · `#/requests/R-2/refusal` · `#/requests/R-4/appeal` ·
`#/appeal/second` · `#/receipt/DOPTR/E/2026/00417` · `#/failure/<id>` · `#/judge`

`#/judge` is the reviewer's route: a 90-second walkthrough with live toggles, an
index of all twelve failure screens, and the nine acceptance suites with a button
that runs them in front of you.

## Known limitations

1. **32 hand-written authorities.** The real product *is* the authority list —
   thousands of rows, kept current, each with its Central/State call verified.
   Everything else here is scaffolding around that list.
2. **No verified sources.** Zero VERIFIED ledger rows. Every provision is quoted
   from memory and marked sample.
3. **No live portal integration**, no payment, no submission, no account.
4. **No annexure upload.** The over-budget path explains and splits the text; it
   cannot attach a PDF.
5. **No NVDA / TalkBack / axe run.** Accessibility here is structural and
   hand-reasoned, not instrument-verified.
6. **Drafts are in memory, not encrypted IndexedDB.** A refresh loses the text;
   the foundation asks for better and this build did not get there.
7. **`Bolti` speaks with the browser's voice.** On most Windows and Android
   installs the Hindi voice is absent, and the page says so instead of pretending.
8. **The 6(3) transfer clock is explained, not modelled.** The prototype shows
   both dates and explains the shift; it does not recompute the receiving
   authority's period from a real transfer date.
9. **Bytes.** 264 KB unminified, over budget, explained above.

---

*Fingerprint: the front door is a rejection engine, and status is a rubber stamp,
because a file is a physical thing that somebody has to sign.*

[← Back to the SETU-10 hub](../index.html)
