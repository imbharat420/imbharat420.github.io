# Protocol: darpan — the self-audit harness and the judge route

Version 1 · Contract source: `docs/00-FOUNDATION.md` §15, `CONVENTIONS.md` §12
Reference implementation: `protocols/darpan/src/darpan.js`

## Purpose

Every product carries its own mirror: a set of in-page structural checks a
reviewer (or the product itself) can run, and a `#/judge` route that walks
a reviewer through the whole build in ninety seconds — including the parts
that are honestly unfinished.

## Behaviour contract

### MUST

1. Every product ships a **`#/judge` hash route** containing:
   - The 90-second walkthrough (mirrors `docs/demo-script.md`).
   - **Live toggles**: flip layout grammar · flip language register · set
     text scale · **kill the agent layer** (every agent verb visibly
     degrades to its manual path) · open the receipt print view.
   - Links to `docs/fingerprint.md` and `research/evidence.md`.
   - The honest **"what we didn't solve"** list.
   - A **failure-states index**: links to every designed failure screen
     the product's spec doc requires.
   - A **"run self-audit"** action that executes the checks below and
     renders pass/fail in the page.
2. The self-audit checks at minimum:
   - Provenance banner is the first element in `<body>`, `role="note"`,
     exact contract text.
   - Exactly one `<h1>`; a skip link to `<main>`; `<main>` and `<footer>`
     landmarks exist.
   - Sample-data treatment present: at least one `[data-sample="true"]`
     element and a visible legend mentioning sample data.
   - `nagrik.v1` applied: `<html>` carries `data-grammar` and a
     `--text-scale` value.
   - A header Fit control exists.
   - A `#/judge` link is reachable from the page.
   - Footer honesty: link to the hub, provenance sentence, "sample data"
     line, a `<details>` "what this prototype fakes".
   - No exclamation marks currently inside `[role="status"]` /
     `[aria-live]` regions.
3. Check results are rendered as text + shape, never colour alone, and
   each failure says what to fix, not just that it failed.
4. Route changes (hashchange) move focus to the view's `<h1>` — the judge
   route obeys the same rule it audits.
5. The self-audit runs read-only: it never mutates product state, drafts,
   or the stored profile.

### SHOULD

- Expose `Darpan.audit()` from the console for tool-driven runs.
- Include the product's headline numbers (steps/seconds vs baseline) on
  `#/judge`, marked sample/ASSUMED for this prototype build.
- Note which of the fifteen gates the prototype demonstrably passes and
  which it only gestures at — honesty outranks polish.

## Data shapes

Check result:

```json
{ "id": "provenance-banner", "what": "Provenance banner first in body", "pass": false,
  "detail": "First body element lacks role=\"note\" — move the banner above everything else." }
```

`audit(document)` → array of check results. `renderPanel(results, mount)`
→ a `<table>` of results appended to `mount`.

## Deliberately NOT specified — visual freedom

- The judge route's design — it should feel like the product, not like a
  shared test rig.
- Extra product-specific checks (encouraged).
- How toggles are laid out; only that they exist and work live.
- Scoring, badges, percentages — darpan reports facts, not grades.

## Reference implementation

`src/darpan.js` — browser global `Darpan`:
`PROVENANCE_TEXT` (the exact contract sentence) · `audit(doc)` ·
`renderPanel(results, mount)`. Fork it into the product and extend
`CHECKS` with product-specific invariants.

## Conformance quick-check

- Run the self-audit on a finished product → all core checks pass.
- Delete the provenance banner in devtools, re-run → that check fails
  with an instruction, and nothing else breaks.
- Kill the agent layer from `#/judge` → verbs degrade; re-run audit →
  still passes (manual paths are the product).
- The panel reads correctly in a screen reader: each row announces
  check, verdict, and fix.
