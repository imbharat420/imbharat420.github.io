# SARATHI · सारथी

**The charioteer — the one who drives.** An independent UX prototype of the
Parivahan Sewa journey, built around situations instead of forms, with the
Indian number plate as its input control.

> Independent UX prototype. Not affiliated with, endorsed by, or connected to
> any government body. No data is submitted to any official system.
> **All figures shown are sample data.**

Product 09 of SETU-10. [All ten →](../index.html)

---

## What it is

Nobody wakes up wanting *Form 2 under the CMVR*. They wake up having a
**situation**: a challan they do not recognise, a used vehicle whose transfer is
stuck, a licence that ran out, an NOC they need before a move. The home page is
ten situations — including the one nobody builds a path for:

> **Someone else's challan is showing on my vehicle.**

Everything else in the product hangs off that framing: the object is *a thing
that happened to me or my vehicle, and what I now have to do about it*.

## Run it

```
open index.html          # or double-click it
```

Zero build, zero dependencies, no server, no CDN. Works from `file://` and from
`npx serve .` at the repo root. Hash routing throughout, so every deep link
works either way and the back button behaves.

## Routes

| Route | What is there |
|---|---|
| `#/` | The situation grid, the expiry radar, the plate lookup, the word-matching verb. |
| `#/s/:situation` | One guided path per situation. Ten of them, including the seller side. |
| `#/challan` | Challan Truth: one search by plate, challan number or licence number. |
| `#/challan/:id` | One challan: what it says, what evidence it carries, pay or dispute. |
| `#/challan/:id/dispute` | "Is this actually mine?" — five wrongness paths with honest odds. |
| `#/transfer/pre` | Used-Vehicle Trap Detector: nine checks before the money moves. |
| `#/transfer` | The transfer tracker, the countdown, the escalation, and the seller-side mirror. |
| `#/vehicle/:reg` | Vehicle Passport, with a single "what expires next" line at the top. |
| `#/licence` | Licence Lifecycle, with the medical certificate surfaced before booking. |
| `#/appointment` | Appointment Reality: slots, and what actually happens at the counter. |
| `#/appointment/checklist` | The printable carry list — originals and photocopies, with counts. |
| `#/state` | What is national, what is your state's, and what we do not know. |
| `#/receipt/:ref` | The Pramaan receipt: A4, a 58 mm thermal variant, and a redacted share. |
| `#/fail/:id` | Seventeen designed failure screens. |
| `#/judge` | The ninety-second walkthrough, live toggles, and the honest list. |

## Signature components, all working

- **`PlateInput`** — the fingerprint. One field, plate typography, plate
  proportions, the IND band drawn in CSS. Formats as you type (`dl8cab1234` →
  `DL 8C AB 1234`), understands BH-series (`24 BH 5501 AA`), names the state
  from the first two letters, changes colour for private, commercial, electric
  and BH plates, and **explains instead of rejecting**. Used on the home page,
  the challan search and the pre-purchase check — one component, three mounts.
- **`ChallanTruth`** — one search, then the harder question. Four sample
  challans on the sample vehicle, three of them flagged as possibly not yours
  *before* you can pay: a photograph that shows a different vehicle, a duplicate
  entry of the same minute, and one dated after a sale.
- **`UsedVehicleTrapDetector`** — nine pre-purchase checks with a "what this
  costs you if you skip it" column, a liability gate that must be acknowledged
  before the purchase-side flow proceeds, and a tracker with a countdown, an
  escalation ladder, an editable chase message, and a **seller-side mirror**
  that changes the liability line and the whole ladder.
- **`AppointmentReality`** — slots, a no-slots screen that gives the release
  hour and the nearby RTOs instead of an empty calendar, "how long will you
  actually be there", and the printable carry list.
- **`LicenceLifecycle`** — one timeline from learner's licence to the renewals
  after 60, with the Form 1A medical requirement at the very top of the page.
- **`VehiclePassport`** — one vehicle, every date, a "what expires next" line
  first, and a print layout that stays legible in greyscale.
- **`StateScope`** — a chip on every service: national, state, or *not known
  here*. The third one routes out honestly instead of guessing.

## Three-state truth and the receipt

Pay a challan, file a dispute or take a slot and the reference is minted on the
device **before** anything is sent — which is what makes a duplicate payment
structurally impossible. The flow runs `not submitted → uncertain → confirmed`,
and `uncertain` is a designed screen with retries that back off, a "do not pay
again" line and a receipt of its own. Tick *Simulate a network that dies
mid-submit* in the prototype controls at the foot of the page to hold it there.

Every receipt prints on A4, has a 58 mm thermal variant on a toggle, states what
did **not** happen, spells the reference out for reading over a phone, carries a
local hash-chained proof-of-attempt, and has a **Share redacted** action that
masks the plate and the tail of the challan number before you send it to a
family group.

## What is real and what is faked

**Real:** the plate control's formatting, grouping, state-code reading,
validation copy and plate-type switching. The router. The three grammars. The
register swap. The three-state submit engine, the idempotency key, the hash
chain, the receipts, the print stylesheets, the redaction, the keyboard model,
the focus management, the localStorage profile shared with the other nine
products.

**Faked, and labelled as such on screen:** every vehicle record, challan, fee,
date, window, age threshold, document count, RTO name, slot count and timeline.
Photo reading shows an interface, not a capability — no OCR runs and no file you
choose is ever opened. "Confirmed" is a local timer, never a server. Nothing
reaches any authority; everything stops in the browser tab.

**Not researched in this build:** no official portal was fetched. Every row in
[research/evidence.md](research/evidence.md) is `ASSUMED` tier, which is exactly
why every figure in the interface carries the sample treatment.

## What this flow looks like with no data connection

The page is one file with two external requests, both fonts. With the network
gone it renders in Mukta's fallbacks — Nirmala UI, Noto Sans Devanagari, then
the system sans — and the plate falls back through Roboto Condensed to Arial
Narrow. Nothing shifts except the letterforms. All data is in the page, so the
challan search, the nine checks, the tracker, the timeline, the carry list and
the receipts all work offline, and the receipts print offline. The only thing a
connection would ever be needed for is the thing this prototype does not do:
talk to an authority.

## Accessibility

Skip link, one visible `h1` per view with focus moved to it on every route
change, landmarks, real heading hierarchy, native controls throughout, 3px
`:focus-visible` outlines, a polite live region for every status change, a
focus-trapped Fit dialog that restores focus on close, 44px minimum targets,
no colour-only meaning (every status is colour **plus** shape **plus** word),
`forced-colors` handling, and `prefers-reduced-motion` honoured — there is no
animation to kill, because the countdowns deliberately do not tick.

The plate control is the piece with the most a11y thought in it: it is **one
labelled input**, not four boxes, because four boxes fragment the screen-reader
announcement into noise. It carries a persistent format description
(`aria-describedby`), announces the state name politely as soon as two letters
exist, and never blocks a value it does not recognise.

## Measured bytes

One file, `245 KB` uncompressed, `72 KB` over gzip — inside the ≤100 KB
compressed critical-path budget in FOUNDATION §14, and honestly **over** the
informal 100 KB *uncompressed* line in CONVENTIONS §2. The excess is copy: seventeen designed
failure screens and ten situation paths are text, not framework. No images
except CSS-drawn shapes, no icon font, no JS dependencies.

## Honest limitations

- **State rules.** The honest scope chips are a design answer to a research
  gap. A shipping product needs 36 maintained rule sets, not a chip that says
  "not known here".
- **The transfer window.** The most load-bearing number in the product is the
  one we refuse to state.
- **No live lookup.** Five sample vehicles, seven sample challans.
- **No OCR, no filing, no payment.** All three are somebody else's API.
- **Hindi coverage is partial.** Key strings, glosses and the carry-list note
  swap; long body copy does not. That needs a translator.
- **No screen-reader lab.** The plate control is built and reasoned for one
  announcement, but NVDA and TalkBack did not run in this build.
- **No measured baseline.** The reviewer page claims structure, not
  percentages, because nobody re-walked the official portal with a stopwatch.
  Publishing a number we did not measure would be the same fabrication this
  project bans everywhere else.
- **Assisted use is thin.** No co-pilot view for the son in Bengaluru guiding
  his mother in Kanpur; the printable carry list is the only piece of that idea
  that landed.
- **Fifteen `h1`s in the markup.** One per view, and only the routed view is
  visible, so the accessibility tree sees exactly one. With scripting disabled
  all fifteen are exposed — the trade we made to keep every view readable
  without JS.

## Fingerprint, in one line

The number plate is an input control: one field, plate typography, plate
proportions, state-code aware, formatted as you type, and used everywhere a
registration is asked for. Reasoning in [docs/fingerprint.md](docs/fingerprint.md).
