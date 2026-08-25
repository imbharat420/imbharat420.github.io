# Fingerprint — HISAAB · हिसाब

## The one unusual decision

**Money renders in the idiom of a bound Indian cash book — and every folio carries a
madder-red margin rule down its left edge, exactly like the stitched margin line in a
bahi-khata ledger.**

Concretely:

- Every screen is a **folio**: numbered top-right in a small monospace column head
  ("Folio 06 · AY 2025-26"), with a `3px double` madder-coloured rule down the left
  edge (`--margin:#c9837b`). It is decorative in the accessibility tree and never
  carries meaning — it is a signature, not a signal.
- All money sits in **ruled ledger tables**: `border-collapse` rules in faint blue
  (`--rule:#c8d3d9`, the colour of ledger paper ruling), amounts right-aligned with
  `font-variant-numeric: tabular-nums`, totals closed with the **double rule** that
  Indian accountants draw under a settled figure.
- The home screen's first object is a **running balance** — entry, amount, balance —
  not a dashboard card. The two regime computations appear as two balance lines in
  the same ledger, because that is what they are: two possible closings of the same
  account.
- Accounting red (`#9c3a31`) is reserved **exclusively** for amounts owed; muted
  green (`#2d6a4c`) exclusively for amounts due back. Neither is ever used as a
  generic status colour anywhere in the product — statuses carry shape marks
  (filled circle, open circle, rotated square, triangle) plus text instead.

## Why

The people most anxious about tax — and the professionals filing ninety returns a
season — both already trust one visual language for money: the ruled ledger. It reads
as *competence* to a CA and as *legibility* to a first-timer, which is exactly the pair
of personas this product must serve at once. A template would produce stat cards with
icons; a ledger produces rows you can audit. The double-rule-under-the-total is a
250-year-old accounting convention that says "this figure is closed and checkable" —
precisely the promise the provenance chips and how-was-this-calculated expanders make
in interactive form.

The madder margin rule is the deliberate oddity: it costs three pixels, appears on
every folio, is specific to the physical object (a stitched bahi-khata, whose margin
thread is dyed red), and no component library on earth ships it.

## Deliberately authored (per the anti-slop contract)

- **Type:** IBM Plex Serif for reading (a bookish, official-document voice), IBM Plex
  Mono for references, PANs, column heads and the receipt reference — chosen so a
  reference can be read aloud over a phone in chunks. No Inter anywhere.
- **Colour:** derived from ledger paper — warm off-white paper (`#f6f1e3`),
  fountain-pen blue-black ink (`#1d2b38`), faint blue ruling, madder margin. No
  tricolour, no violet, no gradients.
- **Layout:** the folio + running-balance structure above; `rail` compresses the same
  tables to professional density rather than swapping to a different design.
