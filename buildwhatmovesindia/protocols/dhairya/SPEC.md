# Protocol: dhairya — resilience, idempotency, uncertain states

Version 1 · Contract source: `docs/00-FOUNDATION.md` §10, `CONVENTIONS.md` §8
Reference implementation: `protocols/dhairya/src/dhairya.js`

## Purpose

The network dies at the worst instant; the redirect never lands; the user
double-taps. This protocol makes duplicate submission structurally
impossible and makes *"we don't know yet"* a designed, honest, first-class
state instead of an error.

## Behaviour contract

### MUST

1. **Three-state truth, exact names:** `not-submitted` → `uncertain` →
   `confirmed`. Never a binary. Never a spinner standing in for a state.
   - `not-submitted` — nothing left the device. Say so plainly:
     *"Saved on this phone only. Nothing has been sent."*
   - `uncertain` — sent, outcome unknown. A designed screen with its own
     copy: what we are doing about it, an auto-retry note with visible
     backoff, the reference to quote, and something useful to do
     meanwhile. Not an error, not a toast.
   - `confirmed` — verified by an explicit confirmation, never inferred
     from a redirect, a callback URL, or a 200 on the wrong endpoint.
2. **The reference exists before submit.** A submission object cannot be
   created without a reference (from `pramaan`); the idempotency key is
   generated client-side and shown to the user before any request.
   Re-submitting with the same reference is a no-op once confirmed —
   duplicates are structurally impossible.
3. Transitions are one-way: `confirmed` is terminal; `uncertain` never
   returns to `not-submitted`. A failed attempt stays `uncertain` with an
   attempt count and a next-retry time — never silently resets.
4. **A "Prototype controls" strip** (small, visibly meta, not part of the
   product fiction) includes a **"simulate network failure"** toggle so a
   reviewer can watch the uncertain state on demand.
5. Status changes are announced through an `aria-live="polite"` region.
   System messages never carry exclamation marks (the reference
   implementation strips them).
6. Error copy follows the standard: what is wrong, where, why, how to fix,
   with an example. Never "Invalid input."
7. Every submission keeps a visible history: state, time, attempt — the
   proof-of-attempt trail that `pramaan` renders.

### SHOULD

- Back off between retries on a visible schedule (2s, 5s, 10s, 30s in the
  reference) rather than hammering.
- Persist drafts (IndexedDB preferred) with the indicator *"Saved on this
  phone only — not sent anywhere"*, one-tap wipe, and a warning before any
  action that would lose one. Never auto-clear on a shared device.
- Cover the product's designed failure-state screens per its spec doc; the
  full 26-state matrix in `docs/00-FOUNDATION.md` §10 is the menu.

## Data shapes

```json
{
  "reference": "SETU-7FQK-9MWD-42CV",
  "state": "uncertain",
  "attempts": 2,
  "nextRetryMs": 10000,
  "history": [
    { "at": "2026-08-22T14:05:02+05:30", "state": "not-submitted" },
    { "at": "2026-08-22T14:05:09+05:30", "state": "uncertain", "note": "sent, no reply" }
  ]
}
```

Transport contract (the product's fake network):
`transport(payload, function (err, ok) {})` — errors keep the submission
`uncertain`; only an explicit `ok` from the transport confirms.

## Deliberately NOT specified — visual freedom

- What the three state screens look like; only that each is designed.
- Copy wording per register (that is `bhasha`'s axis).
- Where the prototype-controls strip sits and how it is styled.
- Storage technology for drafts; the *indicator* is the contract.

## Reference implementation

`src/dhairya.js` — browser global `Dhairya`:
`createSubmission({reference})` → object with `submit(transport, payload)`
· `confirm()` · `state()` · `attempts()` · `nextRetryMs()` · `history()` ·
`onChange(cb)`. Plus `makeDemoTransport(controls)` (honours
`controls.failNext` — the simulate-failure toggle) and
`announce(el, message)` (polite, exclamation-free).

## Conformance quick-check

- Flip "simulate network failure", submit → the uncertain screen appears
  with the pre-generated reference and a retry note; flip back, retry →
  confirmed. The reference never changed.
- Double-activate the submit control → one submission, one reference.
- `confirm()` before `submit()` throws — confirmation cannot be invented.
- Screen reader hears each state change once, politely, no exclamations.
