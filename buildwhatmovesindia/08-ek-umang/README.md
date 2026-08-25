# EK · एक

**One.** An independent UX prototype of India's government service-discovery
journey, organised by what you need done rather than by which ministry owns it.

> Independent UX prototype. Not affiliated with, endorsed by, or connected to
> any government body. No data is submitted to any official system.
> **All figures shown are sample data.**

Product 08 of SETU-10. [All ten →](../index.html)

---

## What it is

A government product with almost no home page. One input, the three most recent
things you did, one door to life events, and nothing else. No tiles, no
categories, no departments, no dashboard, no hero.

The service being reimagined is nominatively the UMANG service-discovery journey —
one app in front of many central and state departments. The thing being redesigned
is the **information architecture**: you should never have to know which ministry
owns your problem.

Three ideas carry it:

1. **The Intent Engine.** One box. Hindi, English or both, Devanagari or Roman,
   misspelled, code-mixed. It returns **tasks**, never departments.
2. **Life events.** Government work arrives in bundles — a death, a marriage, a
   move, a baby, a lost wallet. Nine bundles, each a dependency-ordered checklist
   across authorities: you cannot do the fourth thing until the first is done, and
   each step names the step that is blocking it.
3. **The Handoff Contract.** EK owns nothing. Every handoff shows four things
   before you leave: where you are going, what to carry, what to bring back, and a
   receipt of the handoff so you can find your way back in three weeks.

## The one metric

**Queries that land on the right task.** Not clicks, not sessions, not tiles.

Published, measured, and reproducible in your own browser — see below.

## Intent recall, published

The alias table is hand-written: 359 aliases across 35 tasks, 66 of them in
Devanagari, plus each task's English and Hindi titles used as extra match phrases.
The test set is 306 hand-written queries in four shapes — Roman, Devanagari,
code-mixed and misspelled.

| Set | Queries | Top-1 | Top-3 |
|---|---|---|---|
| All queries | 306 | **93.5%** | **99.7%** |
| Held out — exact string appears nowhere in the alias table | 209 | **90.4%** | **99.5%** |
| In the table | 97 | 100% | 100% |

Run it yourself: `#/judge` → **Run the 306-query recall set**. It executes the same
functions the product uses and prints the numbers with a `computed` tag, plus the
list of queries it got wrong.

One query fails and is left failing: `laid off government help` routes to the
grievance task instead of unemployment relief. Fixing it by adding it as an alias
would turn a measurement into a tautology.

No model. No network. No embeddings. A hand-written alias table, a rough
Devanagari-to-Roman transliteration used only for matching, a vowel fold, a
consonant skeleton, and bounded edit distance — about 230 lines of it, all
inspectable in the page source between the `ENGINE:MATCH` markers, and extractable
from the file with a five-line script if you want to run it yourself in Node.

## Run it

```
open index.html          # or double-click it
```

Zero build, zero dependencies, no server, no CDN. Works from `file://` and from
`npx serve .` at the repo root. Hash routing throughout, so every deep link works
either way and the back button behaves.

## Routes

| Route | What is there |
|---|---|
| `#/` | The input, three recents, the life-event door. Nothing else. |
| `#/s/:query` | Intent results — tasks with confidence, alternates, and the reason for the match. |
| `#/life` | The nine life events. |
| `#/life/:event` | One dependency-ordered checklist across authorities. Prints on A4. |
| `#/handoff/:task` | The Handoff Contract, all four elements, plus availability honesty. |
| `#/history` | What you did, the receipts, and the three-item watchman. |
| `#/family` | The family shelf — separate profiles, separate data, one navigation. |
| `#/consent` | The DPDP-shaped consent record: itemised, purpose-specific, withdrawable in one tap. |
| `#/receipt/:ref` | The receipt: what happened, what did **not**, the reference, next steps, who to chase. |
| `#/browse` | The plain index. The manual path, always available. |
| `#/fail/:id` | Twelve designed failure screens. |
| `#/judge` | The ninety-second reviewer walkthrough, with live toggles and the tests. |

## Signature components, all working

- **Intent Engine** — one input at up to 2.85 rem, the largest element on the page
  by a wide margin. Live suggestions as you type, `1`–`3` to open a result in rail
  grammar, `/` to jump back to the input from anywhere. Every result carries a
  confidence bar and an expandable "why this matched" showing the normalised
  string, the tokens and the rule that fired.
- **One question instead of forty tiles** — type `certificate`, `pension`, `pf` or
  `card` alone and you get a single question with three or four buttons, not a
  category tree. Ten disambiguation groups, hand-written beside the alias table.
- **Life events** — nine bundles, 63 steps. Dependencies are real data: a blocked
  step says which step blocks it and why the office downstream will ask for that
  first. Marks persist per person. Every checklist prints complete on A4 with the
  document list expanded, because people take them to offices.
- **The bereavement bundle** — eleven steps from the death certificate to the PAN
  surrender, ordered so the six-month step starts early rather than last. No
  progress bar, no percentage, no celebration language, and one step whose action
  is *there is nothing to file* — because no public route closes an Aadhaar number,
  and leaving somebody hunting for that door is cruelty by omission. A copy lint on
  `#/judge` proves the gamification vocabulary is absent.
- **Handoff Contract** — four numbered elements, rendered for every one of the 35
  tasks (asserted by a test on `#/judge`). Where one of the other nine SETU-10
  prototypes reimagines the same journey, the handoff offers a real link into it.
- **Availability honesty** — three states, not two: active, not active, and
  **unknown**. Unknown asks you afterwards, and your answer is the only real
  availability datum in the build. Everything else there is sample data.
- **Family shelf** — three sample people, separate namespaces, per-person and
  per-purpose consent. A receipt made for one person is not findable from another's
  shelf, and the "reference not found" screen says why instead of leaking that it
  exists elsewhere.
- **Consent record** — itemised to the data element, standalone rather than buried,
  withdrawable in one tap with an explicit "if you withdraw, this stops working"
  line, a timestamped log, and immediate effect including mid-task.
- **Receipt** — reference generated on the device **before** the write, so it is
  also the idempotency key. What happened, what did **not** happen, what next and
  by when, who to chase, a local proof chain, an A4 print, a 58 mm thermal view,
  and a redacted share block that masks names and long digit runs.
- **Three-state truth** — not recorded → uncertain → recorded, with the uncertain
  state as a designed screen that retries on its own and tells you the reference to
  quote meanwhile. Force it from the prototype-controls strip.
- **Bolti** — "Read this screen aloud" gives three sentences, spoken if the browser
  has a voice and shown as text either way. The text is not a consolation prize;
  it is the same three sentences.
- **Assist layer off** — one switch in Fit turns the matcher and the spoken summary
  off. Results become the plain index, every task stays reachable, and job one
  still completes. Nothing else in the product changes.

## What is real and what is faked

**Real, in code:**

- The matcher, the alias table, the transliteration, the fold and the skeleton.
- The 306-query test set and the recall harness, which runs in your browser.
- The dependency graph of all nine life events, validated for forward references,
  orphan dependencies and unknown task ids.
- The structural tests on `#/judge`: home-page composition, handoff completeness
  across all 35 tasks, the bereavement copy lint, consent shape, family separation,
  the anti-slop copy lint, and colour-independence of every status chip.
- `nagrik.v1` read and write, shared with the other nine products, with copy,
  download, paste and reset.
- The whole script was executed head-lessly during the build against a small DOM
  shim — every route, every dialog, every failure screen, the full record →
  uncertain → receipt flow, the consent withdrawal, the family switch and all nine
  structural tests — to catch runtime errors a syntax check cannot. That harness is
  a build-time throwaway and is deliberately **not** shipped in this folder; the
  tests it drove are the ones on `#/judge`, which you can run yourself.
- Local persistence of recents, receipts, checklist marks, consent and the
  missing-alias queue, per person, wipeable in one tap.

**Faked, and marked sample everywhere it appears:**

- Every document list, timeline, "how long it takes" and availability flag.
  Nothing was fetched from any authority. `research/evidence.md` marks all of it
  `ASSUMED` with a review-by date of 1 October 2026.
- The three seeded recents and the one seeded receipt, so the page is not empty on
  first load.
- The "recorded" state of a handoff, which is a local timer, not a server.
- Form and scheme references inside checklists.
- The baseline step counts on `#/judge` — hand-estimated, never re-walked.

**Absent on purpose:** any service count. Published totals for UMANG conflict
across sources, so no number appears anywhere in the interface. And the
`Official rule` provenance chip, which is supposed to mean *quoted from the
authority's page with a citation* — nothing here is, so the chip is never emitted,
and `#/judge` says so in a panel of its own.

## What this flow looks like with no data connection

Everything except the web fonts. The matcher, the 35 tasks, the nine checklists,
the disambiguation, the receipts, the family shelf and the consent record are all
in the page and in `localStorage`; none of them touches the network. The page is
designed to look intentional with fonts blocked — the type stack falls back through
system UI faces and the layout does not move.

With **JavaScript** off you get the provenance banner, the input, and a static
directory of the fourteen most-asked tasks with the authority and the documents to
carry for each. That is enough to finish job one. Checklists, receipts and the
family shelf need JavaScript, and the page says so rather than showing dead
controls.

## Accessibility

- Skip link to `<main>`, one `<h1>` per view, real heading hierarchy, landmarks.
- Focus moves to the view's heading on every route change — the only reliable way a
  screen reader learns the page changed under hash routing — and **never** while a
  dialog is open, which is the "assistive technology loses focus mid-dialog"
  failure the foundation contract asks for.
- Dialogs per ARIA APG: focus trap both directions, Escape closes, focus restored
  to the opener, including when the dialog stays open across a re-render.
- Ticking a checklist step re-renders the list and returns focus to the same
  checkbox, not to the top.
- One polite live region for all status changes. Nothing steals focus.
- 3 px focus indicators, 4 px under high contrast, native controls throughout,
  44 px minimum targets, `forced-colors` handled, no colour-only status anywhere —
  every state carries a glyph, a word and a position.
- `prefers-reduced-motion` and `prefers-contrast` seed the defaults and the Fit
  panel overrides them. Reduced motion removes the only animation in the build,
  which is result appearance.
- Errors say what is wrong, where, why and how to fix it, with an example — see the
  profile-paste error in Fit, which quotes the first twelve characters of what you
  pasted back at you.
- 320 px reflow with no horizontal scroll; text scale to 1.6× from Fit.

## Measured bytes

| | |
|---|---|
| `index.html` | 247 KB uncompressed, **72 KB gzipped**, 3,999 lines |
| of which CSS | 26 KB, one authored `<style>` block |
| of which JS | 191 KB, about 55 KB of it the task table, the alias table and the 306-query test set |
| Network requests | one HTML file, plus two Google Fonts stylesheets that the page works without |
| Images | none. Zero. Not one raster or SVG asset — the category marks are CSS shapes |

**Honest about the budget:** the conventions ask for ≈100 KB *uncompressed* of
critical CSS and JS per page, and at 217 KB this page is over that by about 2.2×. Against
the foundation's ≤100 KB *compressed* figure it passes at 72 KB. The overage is
prose and data, not framework: the twelve designed failure screens, the honest copy
on every handoff, and 665 hand-written strings of alias and test data. Cutting to
the uncompressed number would mean deleting designed screens, which seemed the
wrong trade for a build whose whole argument is that the writing is the product.
Stated here rather than quietly rounded down.

## Honest limitations

- **No live research.** Nothing was verified against any portal. Every figure is
  sample data and the ledger says `ASSUMED` on every row.
- **Thirty-five tasks, not two thousand.** Hand-writing the alias table is the
  point, and hand-writing does not scale to two thousand services without a team
  and a real query log.
- **Two languages of twenty-two.** Hindi and English, with Hinglish written by hand
  for the most visible strings only. Where a Hinglish line was not written, you get
  the English one rather than a machine transliteration pretending to be one.
- **The Devanagari transliteration is rough** and exists only for matching. It is
  never shown to a reader.
- **Held out means one specific thing:** the query's normalised token string appears
  nowhere in the alias table. Many held-out queries still share words with an
  alias. A harder test set would hold out whole vocabularies.
- **Receipts do not survive a new phone.** No account, so no sync. Fit exports
  preferences, not receipts. That is a real cost of the local-only choice.
- **No QR.** Gate 14 wants a QR round-trip of the profile between two products;
  this ships copy-and-paste JSON instead, which achieves the round-trip without a
  hand-rolled encoder.
- **Twelve failure screens, not twenty-six.** Stated on `#/judge`, not hidden.
- **Checklist marks live in `localStorage`,** where the foundation would prefer
  encrypted IndexedDB for drafts. The trade is stated in the product: the store
  holds ticks and references, never personal text.
- **SMS and IVR are described, not built.** For a product about reach, that is the
  largest gap in it.
- **The step counts on `#/judge` were not measured.** Hand-estimated with the
  counting method printed beside them.
- **One dark mode is missing.** The palette is a single deliberate light one; the
  contrast dial does the accessibility work instead.

## Layout

Three grammars, same routes, same data: **rail** (dense, monospace command bar,
number keys open results, no category marks), **card** (default), **path** (one
question at a time — results arrive singly with *yes, take me there* / *no, show
the next*). Switching grammar never loses the query, the scroll or a tick.

Three registers that actually swap strings: **saral**, **standard**, **adhikarik**,
independently of language and script. A legal term is never translated away, only
glossed: Provident Fund *(आपकी नौकरी से जमा हुआ पैसा)*.

## Fingerprint, in one line

A government product with almost no home page — one input, three recents, one door,
and nothing else; the restraint is the argument. Full reasoning in
[`docs/fingerprint.md`](docs/fingerprint.md).
