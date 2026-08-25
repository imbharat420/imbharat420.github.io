# KHATA · खाता

**A reimagining of the GST filing experience as a calendar and a risk radar.**
One file, no build, no frameworks, no network calls. Open `index.html`.

> Independent UX prototype. Not affiliated with, endorsed by, or connected to any
> government body. No data is submitted to any official system.
> **All figures are sample data.**

Part of **SETU-10** — ten independent reimaginings of Indian government services.
[← back to the hub](../index.html)

---

## The thesis

GST is not a portal of forms. It is a calendar with money attached to particular
days. And in 2026 the risk moved: it is no longer *"did you file"* — it is
*"did you notice a door close permanently."* Three years after a due date, a
return can no longer be furnished at all, and the credit attached to that period
is gone. Nothing reminds you on the day it happens.

So: a wall calendar is the navigation, a red thread marks the closing door, and
the corner of the grid carries the one number that argues for acting today.

## The five jobs, and where they live

| # | Job | Route |
|---|---|---|
| 1 | Know what I owe and by when | `#/calendar` → `#/wall` |
| 2 | File a nil return | `#/file/:gstin/:period` → `#/receipt/:ref` |
| 3 | Understand why my ITC does not match | `#/itc` |
| 4 | See which periods are about to be permanently blocked | `#/timebar` (+ a header chip on every route) |
| 5 | Review compliance across 40 GSTINs in one pass | `#/pro` → `#/wall` |

## Routes (all hash routes; deep links work from `file://`)

```
#/                        the two front doors, remembered
#/wall                    The Wall — GSTIN × return × period, role=grid
#/calendar                the wall planner (matrix in rail grammar)
#/period/:gstin/:period   one filing period, everything about it
#/file/:gstin/:period     the nil-return flow (three-state truth)
#/itc                     ITC reconciler — one sentence, then the CA table
#/timebar                 periods approaching the permanent block
#/rates                   rate migration check
#/ledgers                 cash / credit / liability
#/notices                 notices and their response paths
#/pro                     the practice workspace, 40 client GSTINs
#/receipt/:ref            the Pramaan receipt (A4 + 58 mm thermal)
#/search                  Rasta results (Hindi + Roman aliases)
#/judge                   the reviewer walkthrough, with live toggles
#/fail  ·  #/fail/:id     fifteen designed failure screens
```

`#/file/...` and `#/fail/...` are additions to the spec's route map: the filing
flow needed its own deep-linkable address, and CONVENTIONS §12 requires the
failure states to be reachable screens rather than toasts.

## What actually works

- **The Wall** — a real `role="grid"` on a semantic table with row and column
  headers, a roving tabindex, arrows / `Home` / `End` / `Ctrl+Home` / `PageUp` /
  `PageDown`, `Enter` to open a period, and an actionable summary *above* the
  grid so a screen-reader user never has to traverse hundreds of cells. Prints as
  an A4 compliance summary.
- **Cost of doing nothing** — a real engine, not a string. Late fee = days ×
  rate, capped per return; interest = tax × rate ÷ 365 × days. Shown per return
  in a workings table with the cap flagged, the daily growth stated, and every
  input listed with its evidence-ledger ID. The paise tick because interest
  accrues continuously; the copy says so, and says that late fee steps at
  midnight instead.
- **The red thread** — measured with `getBoundingClientRect` after render, drawn
  as inline SVG from the pinned day box, redrawn on resize, and reduced to a
  vertical red rule in matrix mode.
- **Time-bar alarm** — `#/timebar`, plus a persistent header chip that carries
  the days remaining and a full sentence in its accessible name, on every route
  and in all three grammars.
- **ITC reconciler** — one sentence for a shopkeeper, a copyable Hindi-Roman
  reminder message (with a GSTIN-masked variant), and the full twelve-row
  sortable reconciliation with `Copy as TSV`, seven distinct reasons, and a
  column stating which of them are the user's to fix.
- **Nil-return flow** — three declarations you are asked to read, a
  client-generated reference shown *before* submit, then `not-submitted` →
  `uncertain` (auto-retry on the same reference) → `confirmed`, then a receipt
  with what did *not* happen, a hash-chained proof of attempt, share-redacted
  text, and A4 + 58 mm print.
- **Two doors, two IAs** — different navigation, different density, different
  default route, one data layer. Switching preserves the GSTIN, the period and
  the scroll position. The practitioner door never shows an onboarding screen.
- **Fit / `nagrik.v1`** — layout grammar, text scale, register, script,
  contrast, motion and the agent switch, persisted to the shared `nagrik.v1`
  key that all ten SETU-10 prototypes read, with export and import as JSON.
  Register genuinely swaps strings.
- **Agents as verbs** — Pehredaar (a hard cap of three ranked items), Kagaz (an
  on-device invoice-text parser), Sahayak (field explanations), Rasta (a
  hand-written Hindi + Roman alias table), and a manual path printed beside every
  one of them. Switch them off and all five jobs still complete.
- **Fifteen failure screens**, each with what is true now, an ordered fix, what
  KHATA refuses to do, and who to chase.

## What this prototype fakes

- **Every number.** GSTINs, turnover, tax, fees, interest, ledger balances,
  notice references and dates are invented. All are rendered in the sample-data
  treatment.
- **The rule parameters.** The three-year window, the fee rates and cap, the
  interest rate, the due days and the rate table are sample parameters
  (`research/evidence.md`, every row `ASSUMED` — this build did not fetch the
  live portal). The arithmetic is real and shown; the inputs are placeholders.
- **The portal.** Nothing is transmitted anywhere. Submissions resolve on a timer
  inside the page, and the `uncertain` state is scripted so a reviewer can watch
  it.
- **The agents.** Deterministic functions over the sample data. There is no model
  here.
- **The reference block** on the receipt is a printed pattern derived from the
  reference, not a scannable code, and it says so on the page.
- **Rate suggestions** come from an eight-row hand-written table and are framed
  as a prompt to check, never as an opinion.

## What we did not solve

- **No live research and therefore no verified rule.** Six parameters would have
  to be replaced with `VERIFIED` ledger rows before any figure here could inform
  a real filing decision.
- **No measured baseline.** The brief asks for hand-counted step and time
  comparisons against the official portal. Without portal access we did not
  count, so **no percentage improvement is claimed anywhere in the product.**
- **Drafts are not encrypted in IndexedDB.** The flow keeps its draft in the tab
  and says so; the protocol asks for encrypted IndexedDB with a wipe control.
  This build has the wording, not the storage.
- **No screen-reader run.** The grid, the dialog, the live region and the focus
  handling are built to the ARIA patterns, but NVDA and TalkBack were not driven
  over them here. Two acceptance tests therefore stand as *built*, not *passed*.
- **One language.** Hindi appears as glosses on legal terms, not as a full
  translation, and no other Indian language is present.
- **Bulk actions do not bulk-file** — deliberate, and it does cost a practitioner
  time.
- **Byte budget missed.** 248 KB uncompressed, ~71 KB gzipped, in one file
  (about 36 KB CSS, 197 KB JS). CONVENTIONS suggests ≈100 KB uncompressed. The overage
  buys a 40-GSTIN dataset, a 3,000-row obligation engine and fifteen failure
  screens in a single self-contained file. Split by route it would fit; as one
  file it does not.

## What this flow looks like with no data connection

The page is one file with no runtime fetches, so once it is open everything keeps
working offline: the calendar, the grid, the reconciler, the workings, the
failure screens. Two things behave differently. Google Fonts will not load, so
the page renders in its system fallback stack (Arial Narrow / system UI + a
Devanagari system face) — it was designed to look intentional that way. And a
submit with the connection down is exactly the `uncertain` state, which is the
one screen in this product specifically designed for it: the reference already
exists, the retry reuses it, and there is a documented escape that does not
create a duplicate.

## Accessibility notes

Skip link; one `<h1>` per view with focus moved to it on every route change; real
landmarks; native buttons and links everywhere except the grid cells, which
follow the ARIA grid pattern; a focus-trapped dialog with `Esc` and focus
restore; an `aria-live="polite"` status region used for every state change;
errors that state what is wrong, where, why, how to fix it and an example;
status conveyed by glyph + words + position + colour (never colour alone, and no
green at all); a `forced-colors` block; `prefers-reduced-motion` and
`prefers-contrast` honoured as defaults and overridable in Fit; 44 px targets;
no horizontal page scroll at 320 px (wide tables scroll inside their own
containers); usable at 200% zoom and up to a 1.6× text scale.

## Verification run during the build

```
node --check        the extracted script — clean
scan.py             unterminated-string scan across the script — 0
test.js             27 assertions on the cost engine, statuses, date and
                    money formatting, the nil-return parameters and the
                    rollups — all pass
viewtest.js         658 view renders (every route × 2 doors × 3 grammars ×
                    3 registers, agents on and off, all four flow steps,
                    both receipt variants, all 15 failure screens) — no
                    throws, no "undefined"/"NaN"/"[object Object]" leaks
```

Files: `index.html` · `README.md` · `docs/fingerprint.md` ·
`docs/demo-script.md` · `research/evidence.md`
