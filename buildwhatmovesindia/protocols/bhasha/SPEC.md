# Protocol: bhasha — language, script, register

Version 1 · Contract source: `docs/00-FOUNDATION.md` §7, `CONVENTIONS.md` §5
Reference implementation: `protocols/bhasha/src/bhasha.js`

## Purpose

Language complexity and interface complexity are independent axes. A Hindi
speaker may want exact statutory language; an English speaker may want
grade-6 plainness. This protocol owns the register system, the glossing
rule, and Indian number/date formatting — nothing else.

## Behaviour contract

### MUST

1. Every key UI string exists in three registers, selected by the
   `register` field of `nagrik.v1`:
   - `saral` — plain, ~grade-6 reading level, zero jargon, an example
     wherever one helps. Sentences ≤28 words.
   - `standard` — plain language with the official term alongside in
     brackets: *"The department closed your complaint (status: Disposed)."*
   - `adhikarik` — exact official terminology, section references, form
     numbers, no simplification.
2. Register switches actually swap the strings — via `data-i18n` keyed
   nodes re-rendered from a string table, not via CSS show/hide of three
   copies of the whole page.
3. **Never translate a legal or official term — gloss it.** The term the
   office, the document, and the helpline use stays verbatim; the
   explanation sits beside it:
   `Provident Fund <span lang="hi">(आपकी नौकरी से जमा हुआ पैसा)</span>`.
4. Every node whose language differs from the page carries a correct
   `lang` attribute. Mixed-script lines are normal; mark them or screen
   readers produce noise.
5. Numbers use Indian grouping via `Intl.NumberFormat('en-IN')` —
   ₹12,34,567 — and money columns set
   `font-variant-numeric: tabular-nums`.
6. Dates render DD/MM/YYYY, parse tolerantly (`1/1/2026`, `01-01-2026`),
   and are IST always.
7. Register and language are independent: `lang:hi` + `adhikarik` is a
   real and important combination.
8. A missing translation falls back visibly to `standard`, never to an
   empty node or a raw key.

### SHOULD

- Honour the `script` field (`deva` / `roman` / `both`): show Devanagari,
  Roman transliteration, or both, for Hindi strings the product provides.
- Tolerate input aliases: hand-built alias tables so *"gadi ka chalan"*,
  *"गाड़ी का चालान"* and *"vehicle challan"* land on the same task
  (products with search implement this; the table is theirs).
- Keep `saral` sentences under 28 words — the anti-slop lint may check.

## Data shapes

String table — one row per key, all three registers present:

```json
{
  "status.disposed": {
    "saral": "The department has closed your complaint.",
    "standard": "The department closed your complaint (status: Disposed).",
    "adhikarik": "Grievance disposed by the nodal authority."
  }
}
```

Markup: `<span data-i18n="status.disposed">…</span>` — text swapped in
place, attributes and surrounding DOM untouched (drafts survive).

Gloss node shape (built by `gloss()`):

```html
<span>Provident Fund <span lang="hi" class="gloss">(आपकी नौकरी से जमा हुआ पैसा)</span></span>
```

## Deliberately NOT specified — visual freedom

- Which strings are "key" strings — each product decides its coverage;
  100% of consequential copy, headings, statuses, and errors is the bar.
- Typography, fonts, how the gloss is styled, where a register switch
  lives (the Fit dialog is the guaranteed home; duplicates are fine).
- Translation breadth. A product may ship English + Hindi glosses only;
  it must not ship machine-translated sludge to look broader.
- Voice, tone, product-specific vocabulary.

## Reference implementation

`src/bhasha.js` — browser global `Bhasha`:
`register(table)` · `t(key, register)` · `applyRegister(register, root)` ·
`gloss(term, glossText, lang)` · `formatINR(n)` · `formatDate(d)` ·
`parseDate(text)`. Fork freely; keep names.

## Conformance quick-check

- Flip register in the Fit dialog → visible strings change on the spot;
  scroll, focus, and half-typed drafts survive.
- In `standard`, official terms appear in brackets, not replaced.
- ₹ figures group Indian-style; money columns align digit-for-digit.
- Screen reader announces Hindi glosses with Hindi pronunciation
  (correct `lang` attributes).
