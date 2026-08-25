# PEHLA GHANTA · पहला घंटा

**The first hour.** An independent UX prototype of India's cybercrime reporting
journey, built as a stopwatch.

> Independent UX prototype. Not affiliated with, endorsed by, or connected to
> any government body. No data is submitted to any official system.
> **All figures shown are sample data.**

Product 07 of SETU-10. [All ten →](../index.html)

---

## What it is

One question on the landing screen — *"Has money left your account?"* — and no
navigation at all until that question is answered. Tap **YES** and a stopwatch
starts, with a helpline number as the first interactive element under it and six
imperative instructions below that.

The service being reimagined is nominatively the national cybercrime reporting
journey: the helpline call, the written complaint, the FIR, and the bank dispute.
The thing being redesigned is **minutes**.

## The one metric

Not time-to-submitted. **Time from landing to a dialled helpline number.**

Two taps, and nothing on the landing screen competes with the second one. Every
other decision in this build follows from that sentence.

## Run it

```
open index.html          # or double-click it
```

Zero build, zero dependencies, no server. Works from `file://` and from
`npx serve .` at the repo root. Hash routing throughout, so every deep link
works either way and the browser's back button behaves.

## Routes

| Route | What is there |
|---|---|
| `#/` | Minute Zero. One question, three answers, no navigation. |
| `#/now` | The running stopwatch, the helpline button, the six actions, the minute band. |
| `#/check` | The "No / not sure" branch — four checks to close the door. |
| `#/kinds` | "Something else happened" — five routes, because the first move differs. |
| `#/vault` | Evidence Vault. Local, timestamped, hash-chained, exportable, erasable. |
| `#/script` | The Script. Literal sentences for the bank, the helpline and the police station. |
| `#/report/:type` | The structured report, after the calls. `money-out`, `digital-arrest`, `frozen`, `other`, `protected`. |
| `#/frozen` | Frozen Account Helper — for people whose own account got held. |
| `#/panic` | Digital Arrest Panic Card. One screen, no scrolling, forwardable, no personal data. |
| `#/protected` | The separate, more protective route for cases involving a woman or a child. |
| `#/receipt/:ref` | The receipt: what happened, what did **not**, the reference, next steps, who to chase. |
| `#/status/:ref` | Status lookup. Reads only this browser, and says so. |
| `#/after` | The helpline call, the complaint, the FIR and the bank dispute, side by side. |
| `#/ledger` | Every assist verb that ran, what it read, what it produced, with undo. |
| `#/fail/:id` | Thirty-three designed failure screens. |
| `#/judge` | The ninety-second reviewer walkthrough with every toggle live. |

## Signature components, all working

- **Minute Zero** — no nav, no hero, no branding beyond a wordmark, no cookie
  banner. One question at 3.9 rem, three answers at 5.2 rem tall.
- **The stopwatch** — SVG sweep hand plus tabular digits, persisted across
  refresh and route changes, stamped into every step, every vault entry and the
  receipt. Under reduced motion the animation stops and the counting does not.
- **Evidence Vault** — entries stamped with IST time and the clock reading, each
  hashed with WebCrypto SHA-256 chained to the previous entry. **Verify the
  chain** recomputes every hash and will tell you exactly where it broke.
  Exports one bundle to the device. Never transmits.
- **The Script** — three blocks of literal sentences with fillable slots, copy
  buttons, read-aloud, and a graded print on A4 and 58 mm.
- **Frozen Account Helper** — chain diagram, seven-document checklist,
  escalation table, and an assembled letter carrying a *Draft — verify before
  use* chip.
- **Panic Card** — three sentences, no scrolling, no personal data, one tap to
  share, works with the connection off once loaded.
- **The report** — reference generated before you type, a minimisation meter
  showing the six things it never asks for, three-state truth on send, and a
  receipt that lists what did not happen.

## What is real and what is faked

**Real, and running in your browser:**

- Hash routing, focus management on route change, back/forward.
- The stopwatch, persisted in `localStorage`.
- SHA-256 hashing and chain verification via WebCrypto, with an honestly
  labelled fallback hash if the browser does not expose `crypto.subtle`.
- The evidence bundle export (a real file written to your device).
- The message reader on `#/vault` — deterministic regex extraction, on-device.
- The letter assembler, the redaction masker, the slot filling.
- Client-side reference generation, draft persistence, form validation.
- The `nagrik.v1` profile: three layout grammars, three registers, script
  toggle, text scale, contrast, motion, assist on/off, export/import/forget.
- Read-aloud via the browser's own speech engine, over text already on screen.
- The A4 and 58 mm print stylesheets.

**Faked, and labelled as such everywhere it appears:**

- The helpline number, and the child, women's and emergency numbers.
- Every day count, timeline and escalation window.
- The escalation order in the Frozen Account Helper.
- The status record, including its timeline.
- The model of how the helpline, the complaint, the FIR and the bank dispute
  relate to each other.
- The baseline step counts on `#/judge` — **nobody re-walked the official portal
  for this build**.
- The `confirmed` state of a send, which is a local timer, not a server.
- Any suggestion that a report reaches anybody. It reaches your own browser
  storage and stops.

`research/evidence.md` lists all of it, row by row, as `ASSUMED` tier with a
review-by date of 1 October 2026. There is no row in that file that licenses an
unlabelled fact anywhere in the interface.

## What this flow looks like with no data connection

**It works.** `index.html` makes no runtime network requests. Once the file is
open, the landing question, the stopwatch, the helpline `tel:` link, the six
actions, the Script, the Panic Card, the Frozen Account Helper and the whole
Evidence Vault all function with the connection off. The report form validates,
saves and produces a receipt offline; only the simulated "send" pretends to need
a network, and its failure screen is a designed screen.

The one thing that needs the network is the Google Fonts stylesheet for Anek
Devanagari. With fonts blocked the page falls back through Mukta, Nirmala UI,
Noto Sans Devanagari and the system stack, and still looks intentional —
`font-display: swap` means it never blocks paint.

**Not done:** there is no service worker, so there is no installable offline
shell and a cold load still needs a connection. See the honest list below.

## Accessibility

- Skip link, landmarks, real heading hierarchy, one `h1` per route.
- Every interactive element is a native `button`, `a`, `input` or `select`.
- Visible 3 px focus ring (4 px under high contrast), never removed.
- The Fit dialog follows the ARIA APG: focus trap, `Escape` closes, focus
  returns to the control that opened it.
- Status changes announced through a single `role="status"` live region. The
  ticking clock is `aria-hidden`; a separate visually hidden live region
  announces once per **minute**, not once per second.
- Every error says what is wrong, where, why, how to fix it, **and shows an
  example**. There is no string "Invalid input" in this build.
- No meaning by colour alone: every status carries a colour, a glyph and a word.
  Prohibitions carry a double ring as well.
- Urgent path meets AAA contrast — 15:1 for body ink, 8.3:1 for the amber text.
- Targets ≥ 44 px, ≥ 52 px in `path` grammar; the helpline button is 5.6 rem.
- Works at 200% zoom and at 320 px width with no horizontal scroll.
- `prefers-reduced-motion` and `prefers-contrast` are read as defaults and kill
  every animation including the stopwatch's sweep.

## Measured bytes

| | Uncompressed | gzip |
|---|---|---|
| Authored CSS | 32.1 KB | 7.8 KB |
| Authored JS | 97.1 KB | 30.3 KB |
| **CSS + JS** | **129.3 KB** | **37.9 KB** |
| Whole file | 216.7 KB | 58.1 KB |

Against `docs/00-FOUNDATION.md` §14 (*critical path JS + CSS ≤ 100 KB
compressed*): **pass at 37.9 KB.** Against `CONVENTIONS.md` §2 (*≈100 KB
uncompressed*): **over, at 129 KB.** The overage is content, not machinery —
thirty-three authored failure screens and a three-register string table live as
data inside the script block. Splitting them into a deferred local file would
bring the landing route's share under the line; that is the right fix and it is
not done. Recorded here rather than hidden.

## Honest limitations

1. **No live portal research.** Not one official page was loaded. Every
   procedural claim, day count and helpline number in this build is sample data.
   This is the largest limitation and it is visible on every screen.
2. **The 30 KB landing-route target in the spec is not met.** A single-file
   zero-build product carries all sixteen routes in one document.
3. **No service worker.** The page survives the connection dropping; it cannot
   be installed or cold-loaded offline.
4. **The Vault uses `localStorage`, not encrypted IndexedDB.** The protocol asks
   for IndexedDB. `localStorage` was chosen because IndexedDB is unreliable on a
   `file://` origin and the demo has to open by double-click. The product says so
   on screen, in the Vault's own promise block.
5. **Read-aloud quality is the device's, not ours.** Indian-language voice
   support varies enormously; on some devices Devanagari will be read badly or
   not at all. Every read-aloud button therefore reads text that is already
   fully visible.
6. **Only Hindi is glossed.** Twenty-one other scheduled languages are named in
   the plan and absent from the build. There is no Bhashini integration, no
   transliteration engine, and the Roman line on the landing screen is
   hand-written.
7. **No real submission, no real status.** The three-state flow is simulated
   locally so a reviewer can watch the uncertain state on demand.
8. **The baseline is an estimate.** Until the official journey is re-walked and
   hand-counted, the improvement claim on `#/judge` is labelled sample and
   should be read as a design target, not a result.
9. **The Panic Card's three sentences are stated without hedging.** That is
   deliberate — a hedged panic card is useless — and it means row A-13 of the
   evidence ledger must be verified before that text is put in front of anyone.
10. **Assist verbs are on by default**, though none of them exists on the urgent
    path. The foundation asks for off-by-default for anything consequential;
    nothing here is consequential, but a stricter reading would flip the
    default.

## Layout

```
07-pehla-ghanta-cybercrime/
├── index.html              the product — one file, no dependencies
├── README.md               this
├── docs/
│   ├── fingerprint.md      the one unusual decision, and why
│   └── demo-script.md      the ninety-second walkthrough
└── research/
    └── evidence.md         the ledger — every row ASSUMED, review by 2026-10-01
```

## Fingerprint, in one line

The interface is a stopwatch, and the landing screen carries no navigation at
all until the emergency branch resolves. Full reasoning in
[`docs/fingerprint.md`](docs/fingerprint.md).
