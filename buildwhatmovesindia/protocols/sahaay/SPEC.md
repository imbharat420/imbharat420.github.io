# Protocol: sahaay — agents as verbs, under a constitution

Version 1 · Contract source: `docs/00-FOUNDATION.md` §8, `CONVENTIONS.md` §7
Reference implementation: `protocols/sahaay/src/sahaay.js`

## Purpose

Assistance appears as **verbs, not a personality**: "Explain this field",
"Check my draft", "Read this screen aloud". No chat bubble, no mascot, no
sparkle. In this prototype build every agent is a deterministic rules
engine over the sample data — and is presented as exactly that, never as a
live model.

## Behaviour contract

### MUST — the constitution, enforced in code

1. **Agents prepare; humans commit.** No agent verb submits, pays,
   transmits personal data, or takes an irreversible action. The commit
   control is separately worded, never pre-checked, never the default
   focus target.
2. **Every generated or derived output carries a provenance chip**, one of
   exactly three, visible and present in the accessibility tree:
   - `Official rule`
   - `From your data`
   - `Draft — verify before use`
   Chips are text + shape + colour — never colour alone. An output without
   a valid chip must not render (the reference `run()` refuses it).
3. **Every agent verb has a visible manual alternative.** If the agent
   layer is off or throws, the manual path runs; no task becomes
   uncompletable. The `#/judge` route's "kill agent layer" toggle proves
   this live.
4. **The Agent Ledger is permanently reachable** — every verb run, what it
   read, what it produced, with undo where the action changed anything.
   Not buried in settings.
5. **Fabrication tripwire.** An agent output may not contain a rupee
   amount, duration, statutory section or form number that is absent from
   the context it was given. Validate before render; on violation show
   the source, not the summary.
6. **Deterministic simulation only.** Outputs come from canned rules over
   sample data, seeded and repeatable. Never imply a live model, an API,
   or learning.
7. **The word "AI" appears at most twice** in a product: on provenance
   surfaces and in the setting that turns the layer off. No robot, brain,
   wand or sparkle iconography anywhere.
8. **Off is a first-class state.** Turning the layer off is one control,
   persisted, and the product remains fully usable — at most slightly
   slower.

### SHOULD

- Name verbs by their job (Rasta routes, Sahayak explains a field, Patra
  coaches a draft, Kagaz reads a document, Jasoos reconstructs a failure,
  Pehredaar watches deadlines, Bolti narrates the screen) where the
  product's brief includes them.
- Cap alerts hard; never manufacture urgency.
- Bolti-style narration complements screen readers, never fights them.

## Data shapes

Provenance chip kinds: `official` · `yours` · `draft` (labels above).

Ledger entry:

```json
{
  "at": "2026-08-22T14:05:00+05:30",
  "verb": "Check my draft",
  "read": ["draft text", "word-limit rule"],
  "produced": "2 missing elements flagged",
  "undone": false
}
```

`run(verb, { read, produce, manual })` → `{ ok:true, output }` or
`{ ok:false, reason }` after invoking `manual`. `produce()` must return
`{ text | node, provenance }` with a valid provenance kind.

## Deliberately NOT specified — visual freedom

- Chip styling (colour, shape glyph, placement) beyond text+shape+colour.
- Where verbs surface — inline buttons, a margin rail, a command line.
- Which verbs a product ships; the brief decides.
- Ledger presentation — table, timeline, printout.

## Reference implementation

`src/sahaay.js` — browser global `Sahaay`:
`isEnabled()` / `setEnabled(on)` (persisted to `sahaay.enabled`) ·
`run(verb, opts)` · `chip(kind)` · `entries()` · `onChange(cb)` ·
`fabricationCheck(text, contextText)`. Honours the gate-11 stub: when
`window.__SAHAAY_FORCE_FAIL__` is truthy every verb throws, and every
manual path must still complete.

## Conformance quick-check

- Toggle "kill agent layer" on `#/judge` → every verb visibly degrades to
  its manual path; the top tasks still complete.
- Every rendered agent output shows one of the three chips; a screen
  reader announces the chip text.
- The ledger lists each verb run with what it read; undo works where
  offered.
- `fabricationCheck('Pay ₹500 by Friday', context_without_500)` returns a
  violation.
