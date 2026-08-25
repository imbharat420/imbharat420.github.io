# VIDHI · विधि

**An independent UX prototype of the MCA21 company-registry journey.** One
registry, two doors: a **Company Lens** for anyone who needs to understand an
entity, and a **Compliance Cockpit** for the people who file.

> Independent UX prototype. Not affiliated with, endorsed by, or connected to any
> government body. No data is submitted to any official system. **All figures
> shown are sample data** — every company, CIN, DIN, SRN, fee, date and status in
> here is invented.

Part of **SETU-10** — ten independent reimaginings of Indian government
services. [Back to the hub](../index.html).

---

## Run it

Open `index.html`. That is the whole instruction — no build, no server, no
dependencies, no CDN. It works from `file://` and from a static server equally;
all paths are relative and all routing is hash-based, so deep links work either
way.

## The thesis

MCA serves two populations through one maze.

- **Filers** — company secretaries, chartered accountants, directors.
  Deadline-driven, form-number-fluent, want density and speed and no onboarding.
- **Lookers** — journalists, investors, candidates, landlords, counterparties,
  ordinary people checking whether a company is real. They want to understand an
  entity and have no idea what a form number is.

Today both get the same interface. That is the whole problem, so this prototype
splits them at the door — and builds the two sides to feel like different
products rather than one product in two colour schemes.

## What is in it

**Company Lens** (`#/lens`)
- Search by name or CIN/LLPIN over five sample entities.
- A one-page dossier: identity, status, registered office, people and tenure,
  charges, entities sharing a director, honest red flags.
- **A fact column and a source column.** Every fact names the document it came
  from, or carries an explicit *Not verified* marker. 191 fact rows; none naked.
- Red flags as observations with "what this does and does not mean" — never an
  inference dressed as a finding.
- Prints as one A4 page with the source column intact.

**Compliance Cockpit** (`#/cockpit`)
- Portfolio rail → entity → obligations → due dates, keyboard-driven
  (`j` `k` `Enter`, `g e` `g d` `g f` `g n`, `/`, `?`).
- A **consequence panel** on every obligation: what breaks · what it costs ·
  **who becomes personally liable**.
- Guided filing with a client-side reference generated *before* submit,
  three-state truth (not-submitted → uncertain → confirmed), and a printable
  receipt.
- SRN tracking, including an objection with a closing window and a payment that
  debited without producing a reference.
- A blocked entity where a disqualified signatory stops everything — surfaced on
  the dashboard, not discovered at the signing step.

**Tools, from either door**
- **DSC Rescue** (`#/dsc`) — five questions, eleven documented failure causes
  ranked, each with its own fix steps. One interaction from every signing point.
- **Fee Explainer** (`#/fees`) — the computation before the payment, with a
  slider that shows the delay step you are about to cross.
- **Name Reality Check** (`#/name`) — a check against documented refusal
  grounds. Never a prediction, never an approval.
- **`#/judge`** — the 90-second walkthrough, live toggles for grammar, register,
  text size, contrast and the agent kill-switch, an index of ten designed
  failure screens, eight self-checks, and the honest limitations list.

## Route map

```
#/                            door selection, remembered on this device
#/lens                        search              #/lens?q=prayog
#/lens/:cin                   the dossier         #/lens/:cin/people
#/lens/:cin/charges           #/lens/:cin/related
#/cockpit                     portfolio
#/cockpit/:cin                obligations + consequences
#/cockpit/:cin/file/:form     guided filing
#/cockpit/srn/:srn            transaction tracking
#/dsc  #/fees  #/name         tools (open in whichever door you came from)
#/receipt/:ref                the receipt
#/fail/:id                    ten designed failure screens
#/judge                       reviewer walkthrough
```

## What is real and what is faked

**Real, in the sense that it works:** every route, the register switch (strings
genuinely change across saral / standard / adhikarik), the three layout
grammars, the text-scale and contrast dials, the `nagrik.v1` preference profile
with export and import, the fee arithmetic, the name-check rules, the DSC
ranking, the three-state submission with a simulated network failure, the
idempotent client-side reference, the chained proof-of-attempt, the redaction,
and both print paths.

**Faked, and labelled as faked:**
- Five invented entities. No registry connection; search runs over the page.
- Source affordances name the document a fact would come from; they do not fetch
  it.
- The fee model is an authored slab-and-delay model, not the official fee table.
- The DSC diagnostic asks about symptoms; it cannot read your machine or token.
- Agent verbs ("Explain this filing", "What is this field", "Find the form") are
  deterministic canned analyses over the sample data — not a live model.
- Statutory sections and form names sit inside the sample-data treatment and are
  logged as `ASSUMED` in [`research/evidence.md`](research/evidence.md).

The V2/V3 migration conflict is **logged and not resolved** — this build fetched
no live portals. It is handled in the interface as a designed screen
(`#/fail/wrong-version`) that detects, explains and routes, rather than as a
fact to get wrong.

## What does this flow look like with no data connection?

The whole product is one file, so once it is open there is nothing left to fetch:
every route, every dossier, the fee arithmetic, the DSC diagnostic and the
receipt all work offline. Fonts come from Google Fonts with `font-display: swap`
and a full system fallback stack — with the network blocked the page renders in
Georgia and Segoe UI and still looks intentional. Preferences live in
`localStorage`; drafts and receipts live in the page for the session, and the
receipt screen says so plainly rather than implying durability it does not have.

The submission flow is built for the *bad* connection rather than the absent one:
the reference is generated before anything is sent, the uncertain state is a
designed screen with a backoff schedule, and "do not pay again" is the loudest
line on it.

## Accessibility

WCAG 2.2 AA treated as the floor. Skip link, landmarks, one `<h1>` per view with
focus moved to it on every route change, real buttons and links throughout,
dialogs per ARIA APG (focus trap, Esc, focus restored), a polite live region for
every state change, errors that say what is wrong and how to fix it with an
example, `autocomplete` on relevant inputs, 44px targets, no colour-only status
(every state carries colour + glyph + text), 320px reflow, 200% zoom,
`prefers-reduced-motion` and `prefers-contrast` honoured as defaults and
overridable in **Fit**.

**Not claimed:** nobody has driven this with a screen reader, and no axe run has
been performed. The structure is built for both; the evidence does not exist yet.

## Budget, honestly

| | |
|---|---|
| `index.html` | 236 KB uncompressed · **69 KB gzipped** |
| of which CSS | 32 KB (three authored blocks, no framework) |
| of which JS | 190 KB — roughly 60% of it authored prose: consequence panels, eleven DSC causes with fix steps, ten failure screens |
| Network requests | one HTML file, plus two Google Fonts families (optional) |

This clears the foundation's ≤100 KB **compressed** critical-path budget and
exceeds the conventions' ~100 KB *uncompressed* guideline. The overage is copy,
not code — the writing in the consequence panels and the rescue steps is the
product, and compressing it away would have made a thinner demo, not a leaner
one. Flagging it rather than hiding it.

## Files

```
06-vidhi-mca/
├── index.html              the product (3,282 lines, self-contained)
├── README.md               this file
├── docs/fingerprint.md     the printed-annual-report dossier, and why
├── docs/demo-script.md     the 90-second walkthrough
└── research/evidence.md    the ledger — every row ASSUMED, one conflict logged
```

## Honest limitations

- No real data, and registry search (spelling, name order, transliteration) is
  the hardest unsolved part of the Lens.
- The fee model, the statutory references and the DSC cause list all need
  sourcing against the live portal before any of them could leave the
  sample-data treatment.
- Hindi is authored for core labels only; the interface says so rather than
  machine-translating the rest.
- Drafts and receipts live in memory, not in encrypted IndexedDB as the
  foundation asks.
- Charges are modelled cleanly; real charge records are messy, partly modified
  and often duplicated.
- The step counts on `#/judge` are hand-counted against this prototype's own
  flows, not benchmarked against the live portal. They are labelled as such.
