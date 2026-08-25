# HISAAB · हिसाब — Income Tax, reimagined for the two-vocabulary year

One of ten SETU-10 prototypes. **Independent UX prototype. Not affiliated with,
endorsed by, or connected to any government body. No data is submitted to any
official system. All figures are sample data.**

## The idea

From 1 April 2026 India runs two income-tax vocabularies at once: the Income-tax Act,
1961 for earlier years and the Income-tax Act, 2025 for new ones. "Assessment Year
2026-27" and "Tax Year 2025-26" are the same twelve months under two names; "80C"
and "section 123" are the same deduction. Millions of people — and their CAs — are
about to talk past each other. HISAAB's answer is the **Rosetta layer**: a translator
between the two vocabularies, present on every screen, searchable in both directions,
with a cited ledger row behind every mapping. Around it: a Tax Home that answers five
questions with the rupee cost of inaction, an AIS reduced to three linked sentences, a
refund *diagnosis* instead of a status string, a Document Shelf that fronts the
paperwork, and a filing demo built on three-state truth (not-submitted → uncertain →
confirmed) with the reference generated before submit.

## Run it

Open `index.html` directly (`file://` works) or serve the repo root. No build, no
frameworks, no CDN JS — one HTML file, hash-routed (`#/`, `#/rosetta`, `#/judge` …).
Reviewers: start at `#/judge`.

## What is real

- Every route in the spec's route map, as hash routes; back/forward work; focus
  management on navigation.
- The Rosetta translator (21 mappings, both directions, self-test on `#/judge`).
- A deterministic two-regime computation engine — edit any figure in filing steps
  2–3 and both computations recompute, each with a how-this-was-calculated expander.
  It shows both positions and **never advises**.
- The two-vocabulary input catch (type "AY 2026-27" on filing step 1).
- Three-state submission with pre-generated idempotent reference, a designed
  *uncertain* state (simulate it from the Prototype controls strip), an unmissable
  filed-but-unverified banner, and a Pramaan receipt printable on A4 with a 58 mm
  thermal variant plus share-redacted.
- Fit control (layout grammar / text scale / contrast / register / motion) persisted
  to the shared `nagrik.v1` localStorage key, with export/import; register switching
  genuinely swaps strings (saral / standard / adhikarik).
- Six designed service-specific failure screens, indexed on `#/judge`.
- Agent verbs (Find, Explain this field, Read my Form 16, AIS three-sentence
  summary) as deterministic canned analyses — kill them from `#/judge` or the
  controls strip and every manual path still completes.

## What is faked (honestly)

- **Everything numeric.** Slabs, fees, interest, windows, helplines, the Rosetta
  mappings themselves — all ASSUMED tier, bar two rows INFERRED from the spec doc
  (`research/evidence.md`); this build fetched no live sources, so the UI marks every
  figure as sample data and the ledger cites every section number printed as a name.
- No backend: "submit" writes to this browser's localStorage (`hisaab.demo.v1`) and
  nowhere else. The receipt QR is decorative and does not scan.
- Kagaz "reads" a hardcoded Form 16 — no real OCR.
- Hindi exists as glosses and registers, not full translation.
- Drafts persist to localStorage, not encrypted IndexedDB.

## Offline

The page is one file with system-fallback font stacks; with no data connection it
renders fully (Google Fonts simply don't load) and the whole demo works, because
nothing ever leaves the device.

## Paper trail

`docs/fingerprint.md` (the ledger idiom + madder margin rule) ·
`docs/demo-script.md` (90 seconds) · `research/evidence.md` (the honesty ledger) ·
`../index.html` (SETU-10 hub).
