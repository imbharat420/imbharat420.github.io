# SUNWAI · सुनवाई — a grievance is a case with a clock

One of ten SETU-10 prototypes; a reimagining of the CPGRAMS grievance journey.
**Independent UX prototype. Not affiliated with, endorsed by, or connected to any
government body. No data is submitted to any official system. All figures are sample
data.**

## The idea

The failure loop is: file → wait → receive *"Disposed"* → not understand → give up.
Four moves break it.

1. **The Eligibility Gate is screen one.** The exclusion list is normally small print at
   the bottom of a help page. Here it is the front door: eight questions, and when the
   answer is "this is not our desk" the redirect *names* the right forum, says what to
   bring, states that forum's clock, and separates what is recoverable from what is not.
   Thirty seconds instead of thirty days.
2. **The Ladder.** Four rungs — filed, reminder, appeal, next authority — each with days
   remaining, what that rung can actually do, what it cannot, and one tap to a draft for
   the next step. You always know which rung is yours.
3. **The Disposal Decoder.** *Disposed* is taken apart phrase by phrase, then three real
   options are priced in days — plus the fourth nobody writes down (stop, and print the
   file first), and the trap that a satisfaction rating is not an appeal.
4. **A case that looks like a case.** Stamped cover sheet, a date stamp on every event, a
   margin timeline, status as a rubber stamp — and it prints on A4 so it can be carried
   to a counter.

## Run it

Open `index.html` directly (`file://` works) or serve the repo root. No build, no
frameworks, no CDN JS — one HTML file, hash-routed. Reviewers: start at **`#/judge`**.

Routes: `#/` · `#/elsewhere/:forum` · `#/file` · `#/file/authority` ·
`#/file/evidence` · `#/file/review` · `#/cases` · `#/cases/:id` ·
`#/cases/:id/decode` · `#/cases/:id/appeal` · `#/receipt/:ref` · `#/fail/:state` ·
`#/judge`. Back/forward work; focus moves to the view's `h1` on navigation.
Keyboard: `g` gate, `n` new grievance, `c` cases, `j` judge.

## What is real

- The **Eligibility Gate** in all three layout grammars, with all eight exclusion
  categories routing to a named alternative forum.
- **The Ladder**, computed from each case's dates: rung states (done / available /
  not open yet / window passed / not useful now), correct days-remaining, and a one-tap
  reminder or appeal draft assembled from the case record only.
- The **Disposal Decoder**, including the both-dates honesty on a transferred case
  (practice differs on whether a transfer restarts the window, so it shows both and says
  which to quote).
- **Evidence Kits** per category — seven authored checklists with a reason per item, a
  three-state control per item, and a kit-strength meter.
- **Patra as a diff**: six structural checks over *your* text, each independently
  accept/reject by keyboard, every insertion a bracketed blank. A **fact guard** counts
  the numbers and dates added to your text; a node harness runs five adversarial inputs
  (including "took a bribe of 500") and the count is 0 in all of them. Reject-all
  returns your words character for character.
- **Three-state truth** with the reference and idempotency key generated *before* the
  attempt, a designed *uncertain* state with backoff, and a "simulate network failure"
  control in the Prototype controls strip.
- The **Pramaan receipt**: what happened, an explicit black-bordered *what did NOT
  happen*, the reference chunked for reading aloud, next steps with dates, who to chase,
  a proof-of-attempt checksum chain, A4 print, a 58 mm thermal variant, and share-redacted.
- **Fit** (layout grammar · text scale · contrast · register · script · motion ·
  assistance) persisted to the shared `nagrik.v1` localStorage key with export / import /
  download. Register switching genuinely swaps strings (saral / standard / adhikarik);
  legal terms are glossed, never translated.
- **Nine designed failure screens** indexed on `#/judge`. None is a toast.
- Agent verbs degrade: switch the assistance layer off and the router becomes a subject
  list, the draft check becomes the same six-point checklist as text, the deadline radar
  becomes a plain dates table, read-aloud prints its sentences. Every job still completes.

## What is faked (honestly)

- **Every number.** Windows, deadlines, fees, limits, status strings, remarks, references,
  ministries' timelines — all `ASSUMED` tier in `research/evidence.md`. This build fetched
  **no** live sources, so the UI marks every figure as sample data with a dotted underline
  and a legend, and the footer lists the fakes.
- **No backend.** "Submit" runs local timers. Nothing leaves the device, ever.
- **No officer is named anywhere** — deliberately. Inventing an appellate authority would
  be the most damaging fabrication this product could make, so the appeal is addressed to
  "the designated appellate authority for that office" with the name left blank and an
  instruction to copy it from the department's own page.
- Attachment compression is staged; the byte counts are fictional.
- Read-aloud uses the browser's own speech voices if it has any; the three sentences are
  always printed as well.
- The proof-of-attempt chain uses a small non-cryptographic checksum (FNV-1a). It shows
  re-ordering; it is not a signature.
- Drafts live in memory for the session, not in encrypted IndexedDB as the foundation
  asks. The `#/fail/session` screen describes the intended behaviour honestly.
- The steps-and-seconds table on `#/judge` is a **reconstruction, not a measurement**. No
  timed baseline against the live portal was run.

## Offline

One file, system-fallback stacks behind both webfonts (Spectral → Georgia/Times;
Courier Prime → Courier New), so with no connection the page renders fully and looks
intentional — the fonts simply do not arrive. The whole demo works offline because
nothing ever leaves the device. The eligibility gate — the highest-value screen — also
works with **JavaScript disabled**, as static HTML in `#view`.

## Budget, honestly

189 KB uncompressed, **53 KB gzipped** (one file: CSS + JS + all copy). Under the
foundation's ≤100 KB compressed budget, over the conventions' ≈100 KB *uncompressed*
guideline — the overage is prose, because in this product the explanations are the
feature. No images, no fonts beyond the two Google Fonts links, no network requests
after load.

## Verification actually run

`node --check` on the extracted script, plus a DOM-shim harness that executes every view
across 3 grammars × 3 registers × 4 cases × 8 forums × 9 failure states × 8 categories:
**653 rendered fragments, all nesting cleanly, no stray `undefined`/`NaN`**; the Patra
fact-injection suite (5 inputs, 0 fabrications); a 9-probe router recall check (9/9,
including Devanagari and Roman for the same task); and a static-shell checklist
(provenance banner, sample legend, skip link, `nagrik.v1`, print styles, thermal variant,
hub link, no CDN JS, no tricolour, no emblem). Not run: axe, NVDA/TalkBack, Lighthouse,
a timed persona study. Those gaps are listed on `#/judge`.

## Paper trail

`docs/fingerprint.md` (the case-as-physical-object decision, and why motion is a single
clock) · `docs/demo-script.md` (the ninety seconds, written out) ·
`research/evidence.md` (the honesty ledger — every row `ASSUMED`) ·
[`../index.html`](../index.html) (SETU-10 hub).
