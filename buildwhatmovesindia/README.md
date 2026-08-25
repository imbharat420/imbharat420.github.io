# SETU-10 — Build What Moves India

**Ten independent citizen-service products, one invisible standard.**

> Independent UX prototype. Not affiliated with, endorsed by, or connected to
> any government body. No data is submitted to any official system.

## Thesis

Ten Indian government services, rebuilt as ten independent products by ten
independent builders. They share **no appearance** — a departure board, a
ledger, a case file, a wall planner, a passbook, an annual report, a
stopwatch, an anti-portal, a number plate, and paper-and-ink — and exactly
**six behavioural contracts** (protocols):

| Protocol | Owns |
|---|---|
| `nagrik-profile` | The portable preference passport — layout grammar, register, text scale, contrast, motion — stored as `nagrik.v1` in localStorage, set once in any product and honoured by all ten |
| `bhasha` | Language, script and register as independent dials; legal terms glossed, never translated |
| `sahaay` | Agents as verbs with provenance chips, never a chat personality; every agent path degrades to a manual path |
| `pramaan` | Receipts: what happened, what did NOT happen, the reference, what comes next, who to chase |
| `dhairya` | Three-state truth (not-submitted / uncertain / confirmed) with a client-side idempotency key shown before submit |
| `darpan` | The self-audit harness: gates, personas, fabrication scan, anti-slop lint |

Not a design system. If two products started looking alike because of a
protocol, the protocol was too big. The hub page (`index.html`) shows all ten
palettes side by side as swatches — that difference is the argument.

## Repo map

```
buildwithloveindia/
├── index.html                     ← the SETU-10 hub (start here)
├── README.md                      ← this file
├── CONVENTIONS.md                 ← the build contract every product follows
├── CLAUDE.md                      ← the non-negotiables, short form
├── docs/
│   ├── 00-FOUNDATION.md           ← the inherited constitution (protocols,
│   │                                anti-slop, 26 failure states, format rules)
│   ├── 01-IRCTC.md … 10-RTI.md    ← authoritative per-product specs
│   ├── fingerprint.md             ← the hub's one unusual decision
│   └── demo-script.md             ← the hub's 90-second walkthrough
├── research/evidence.md           ← hub-level evidence ledger (ASSUMED tier)
├── protocols/{nagrik-profile,bhasha,sahaay,pramaan,dhairya,darpan}/
│                                  ← protocol spec homes (SPEC.md per protocol)
├── tools/{fabrication-scan,anti-slop-lint,persona-harness}/
│                                  ← intended audit tooling homes
├── 01-yatra-irctc/                ← YATRA · यात्रा — IRCTC booking journey
├── 02-hisaab-income-tax/          ← HISAAB · हिसाब — Income Tax e-Filing
├── 03-sunwai-cpgrams/             ← SUNWAI · सुनवाई — CPGRAMS grievances
├── 04-khata-gst/                  ← KHATA · खाता — GST portal
├── 05-bhavishya-epfo/             ← BHAVISHYA · भविष्य — EPFO member portal
├── 06-vidhi-mca/                  ← VIDHI · विधि — MCA21 filings & lookup
├── 07-pehla-ghanta-cybercrime/    ← PEHLA GHANTA · पहला घंटा — cybercrime reporting
├── 08-ek-umang/                   ← EK · एक — UMANG, the anti-portal
├── 09-sarathi-parivahan/          ← SARATHI · सारथी — Parivahan Sewa
└── 10-jaankari-rti/               ← JAANKARI · जानकारी — RTI Online
```

Each product folder contains its own `index.html` (self-contained, zero
build), `README.md`, `docs/fingerprint.md`, `docs/demo-script.md` and
`research/evidence.md`.

## Run it

No build step, no server, no network needed.

- **Simplest:** open `index.html` (this folder) in any modern browser —
  straight from disk, `file://` works. Every product opens the same way.
- **Or serve it:** `npx serve .` from the repo root, then open the printed
  localhost URL.
- Routing inside every product is hash-based (`#/...`), so deep links and the
  back button work in both modes.
- Every product ships a **`#/judge`** route: a 90-second reviewer walkthrough
  with live toggles (grammar, register, text scale, agent layer off, receipt
  print view) and its designed failure-state index.
- **The portability demo:** open the hub, press **Fit**, change text size or
  language register, then open any product — the preference travels via the
  shared `nagrik.v1` localStorage key on the same origin.

## Honesty

This is a design prototype, and it says so on every page.

1. **No backend, no government connection.** Nothing is submitted anywhere.
   Submission demos are client-side simulations with designed
   not-submitted / uncertain / confirmed states.
2. **Every figure is sample data.** This build did not fetch live portals.
   Every row in every `research/evidence.md` is ASSUMED tier with a review-by
   date, and every fee, deadline, status, balance and reference number in the
   UI carries the visible sample-data treatment. Do not rely on any of them.
3. **Agent verbs are deterministic scripts** — canned, rule-based analysis of
   sample data. No live model, no network call.
4. **Identity, OTP and payment are staged.** Nothing verifies anyone; nothing
   moves money.
5. **Translation is hand-written.** Three registers and Hindi glosses are
   authored strings, not a live Bhashini pipeline.
6. **The audit harness is a stated target.** The gates in
   `docs/00-FOUNDATION.md` §15 were applied by hand for this snapshot; the
   `tools/` folders are placeholders, not CI.
7. **Preference portability is same-origin only.** The cross-device QR
   round-trip is demonstrated as JSON export/import in the Fit dialog.

Service names (IRCTC, CPGRAMS, UMANG, …) are used nominatively — to identify
accurately which service each product reimagines. No emblems, no logos, no
tricolour, no implied affiliation.
