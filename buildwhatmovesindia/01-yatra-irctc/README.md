# YATRA · यात्रा — the journey, not the train

One of ten SETU-10 prototypes. **Independent UX prototype. Not affiliated with, endorsed by,
or connected to any government body. No data is submitted to any official system. All figures
are sample data.**

## The idea

Every IRCTC redesign on the internet redesigns the search form. The search form is not the
problem. The pain is the **three days of waitlist anxiety** and the **ten-second Tatkal
sprint** — and the evening the money left the account with no ticket.

So the object here is the **journey**: *me and three others, Delhi to Patna, around the 14th,
we can flex a day, two of us are over 60.* Availability is set as a station chart grid (the
fingerprint — see `docs/fingerprint.md`); a waitlist carries a **Confirmation Outlook** with
its six inputs and its arithmetic printed beside it; a booking carries a **contingency plan
written before you pay**; Tatkal is **rehearsable**; and payment moves through
`not-submitted → uncertain → confirmed`, where `uncertain` is a designed screen with its own
copy, a visible backoff, a hash-chained attempt log and the sentence *"do not book again"*.

## Run it

Open `index.html` directly — `file://` works. No build, no frameworks, no CDN JavaScript; one
HTML file with one authored `<style>` block and one `<script>` block, hash-routed. Google Fonts
are linked with `display=swap` and a full fallback stack; with fonts blocked the page still
reads as a departure board.

Reviewers: start at **`#/judge`**. The 90-second script is in `docs/demo-script.md`.

Routes: `#/` · `#/journey` · `#/journey/:trainNo` · `#/journey/:trainNo/passengers` ·
`#/journey/:trainNo/review` · `#/journey/:trainNo/pay` · `#/pnr` · `#/pnr/:pnr` · `#/trips` ·
`#/trips/:id` · `#/passengers` · `#/tatkal/rehearse` · `#/help/:topic` · `#/receipt/:ref` ·
`#/fail/:id` (32 screens) · `#/judge`. Back/forward work; focus moves to the view's `h1`.

The demo clock is frozen at **22/08/2026 09:41 IST** and ticks forward from there, so the demo
script and any screenshots agree.

## What is real

- **`<ChartGrid>`** — a real `<table role="grid">`: one tab stop, arrow keys, `Home`/`End`,
  `Ctrl+Home`/`Ctrl+End`, `PageUp`/`PageDown`, `Enter` to choose. Row and column headers,
  a hidden accessible summary, and a full sentence in every cell's `aria-label`. The same
  component becomes a stacked comparison in `card` and `path` grammar through CSS alone.
- **`<ConfirmationOutlook>`** — deterministic arithmetic over six named inputs, with a band, a
  plain-language phrase, the formula printed, and a `Draft — verify before use` chip. It cannot
  render without its inputs and its chip; `#/judge` tests that in front of you.
- **`<TatkalRehearsal>`** — a dry run with a countdown, four timed keystrokes (`1`–`4`, also
  clickable buttons), per-step splits, and feedback naming your slowest step. Tick "Tatkal
  window opens in 20 s" in the prototype controls to watch the window open.
- **`<PassengerSheet>`** — six passengers, senior concession and lower-berth logic, a child
  under 5 with no berth (and an opt-in to pay for one), a single-name passenger, an
  initial-before-name passenger, an ID-name mismatch flagged **before** booking, and a saved
  list that shows how stale it is instead of silently expiring.
- **`<JourneyCard>`** (`#/pnr/:pnr`) — status in words for the chosen register, chart-preparation
  countdown, coach position drawn as SVG (only when a coach exists), boarding station with a
  warning when it is not your origin, per-passenger meaning, and the contingency plan.
- **Three-state truth** — the reference (idempotency key) is generated client-side *before* the
  request and shown immediately; pressing pay twice is refused, not duplicated; `confirmed`
  requires a verification step and is never inferred from a redirect. "Simulate network
  failure" in the prototype controls strip holds the uncertain state open.
- **Pramaan receipt** (`#/receipt/:ref`) — what happened, what did NOT happen, the chunked
  reference with a read-aloud spelling, what happens next and by when, who to chase, a local
  hash-chained proof of attempt, A4 print, a 58 mm thermal variant (on-screen toggle plus its
  own print path), and **Share redacted** (names, ages and the middle of the PNR masked before
  the text block exists).
- **Journey Ledger** (`#/trips`) — six sample journeys covering every state, including the two
  portals hide: `uncertain` and `armed but not submitted`. Lifecycle rail per journey.
- **Fit** — layout grammar (`rail`/`card`/`path`), text scale 0.85–1.6, contrast, register
  (`saral`/`standard`/`adhikarik`, which genuinely swaps strings), Devanagari alongside or off,
  motion; persisted to the shared **`nagrik.v1`** localStorage key with export/import, so a
  preference set in any sibling prototype reshapes this one. Switching never loses your
  passengers, your date or your place on the page.
- **Agent verbs, not a personality** — "Read my journey line" (Rasta: `delhi to patna 11 sep`,
  `del pat kal`, `दिल्ली से पटना 14 tarikh`), "Watch my journeys" (Pehredaar: three-alert hard
  cap, ranked by rupees and days), "Find my money" (Jasoos: a decision, not a claim of
  success). Kill the layer from `#/judge` or the controls strip and every path still completes
  as a manual one, visibly.
- **32 designed failure screens** — the Foundation's 26 plus six bespoke railway ones: money
  debited with no ticket, Tatkal window missed by seconds, waitlist not cleared at chart
  preparation, train cancelled, boarding station different from origin, ID name mismatch.
- **Self-audit on `#/judge`** — eight checks that run in the browser: the outlook contract,
  three-register divergence, "every rupee figure carries the sample treatment" across six
  views, reference idempotency, grid roles and tab stops, failure coverage, the 58 mm variant,
  and the `nagrik.v1` round-trip.

## What is faked (honestly)

- **Everything numeric and everything railway.** Trains, numbers, timings, fares, availability,
  PNRs, quotas, Tatkal windows, chart timing, cancellation slabs, refunds, platform, coach
  order, helpline. All **ASSUMED** tier — this build fetched no live portal, so the interface
  marks every figure as sample data (dotted underline, a "sample" tag on first use per screen,
  a legend under the header, and the footer's full list). See `research/evidence.md`.
- **Identifiers are deliberately non-real in shape.** Train numbers begin with `S` (real IR
  numbers are five digits); PNRs look like `S4-4471-8823` (a real PNR is ten digits). A
  screenshot of this cannot be mistaken for a ticket.
- **No backend.** "Pay", "Book" and "Cancel" write only to this browser's localStorage under
  `yatra.demo.v1`. Nothing is transmitted, with or without JavaScript.
- **The Confirmation Outlook is a toy** — six numbers and one exponential curve. It says so in
  three places and prints its own arithmetic. No model runs anywhere.
- **The receipt QR is a drawn placeholder** and does not scan.
- **Agent verbs are deterministic rules** over the sample data on the page.
- **Hindi is glosses and registers**, not translation, and no Bhashini/ULCA call exists.
- **Drafts live in localStorage**, not the encrypted IndexedDB the resilience protocol asks for.

## What this flow looks like with no data connection

Everything already on the page keeps working, because there is no network in the first place.
Concretely, with the aeroplane switch on:

- The chart, the class views, the outlook, the ledger, the journey cards, the help pages, the
  Tatkal rehearsal, the receipts and all 32 failure screens render from local sample data.
- The Fit profile and the demo journeys are read from and written to localStorage.
- A submit still moves to `uncertain` and stays there, which is the honest answer: the reference
  exists, no second attempt is made, and the screen tells you to keep the reference rather than
  to book again. That is exactly the state this product is built around.
- Fonts fall back to the system condensed and humanist stacks; the layout does not move.

## Accessibility

Skip link → `<main>`; one `<h1>` per view with focus moved to it on navigation; landmarks;
3px `:focus-visible` outlines (4px in high contrast); native buttons, links and inputs
throughout; the Fit dialog is focus-trapped with `Esc` and focus restore; status changes go to
an `aria-live="polite"` region in the header bar; every error says what is wrong, where, why,
how to fix it and gives an example; no meaning by colour alone (every status has a glyph, a
word and a position); 44px minimum targets; the chart scrolls inside its own container so the
page never scrolls sideways at 320px; `prefers-reduced-motion` and `prefers-contrast` are
honoured as defaults and overridable in Fit.

**Not evidenced in this build:** no axe run, no NVDA or TalkBack session, no recorded
keyboard-only completion. The grid is built to the APG pattern and its roles and tab stops are
checked live on `#/judge`, but "built correctly" is not the same as "tested with a real screen
reader", and this README will not pretend otherwise.

## Budget, honestly

One file, **237 KB uncompressed / 66 KB gzipped**, no images, no JS dependencies. That meets the
Foundation's ≤100 KB *compressed* critical-path budget and **exceeds** the Conventions' ~100 KB
*uncompressed* guidance by roughly 2.3×. The overage is copy — 32 failure screens and three
registers of authored strings — not framework weight. A real build would split the failure
matrix and the help pages out of the critical path.

## Known gaps

- Acceptance test 3 (a confirmed journey with **zero** client-side JavaScript) is **not met**.
  With JavaScript off you get a static reservation chart, the status explanations, the
  provenance notes and the document links — reading works, booking does not. That needs a
  server.
- No onboarding flow, no assist mode, no QR profile transfer.
- `path` grammar restructures the entry and the results (three options with plain trade-offs);
  other screens change density rather than shape.
- Screen-reader and axe evidence, persona runs and step/time baselines against the live portal
  are not in this build — `research/baseline.md` was not measured, so no percentage improvement
  is claimed anywhere in the interface.

## Files

```
01-yatra-irctc/
├── index.html              the product
├── README.md               this file
├── docs/fingerprint.md     the chart grid, and why it is a grid
├── docs/demo-script.md     the 90-second walkthrough
└── research/evidence.md    the ledger — every row ASSUMED, review by 01/10/2026
```

Fingerprint: availability is set as a station chart grid — condensed caps, tabular figures,
rule-and-column, no shadows — so it reads like the reservation chart pasted on a coach door.
[Back to the SETU-10 hub](../index.html)
