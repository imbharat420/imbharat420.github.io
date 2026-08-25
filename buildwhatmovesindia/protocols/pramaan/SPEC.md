# Protocol: pramaan — trust receipts and proof-of-attempt

Version 1 · Contract source: `docs/00-FOUNDATION.md` §9, `CONVENTIONS.md` §8
Reference implementation: `protocols/pramaan/src/pramaan.js`

## Purpose

The defining experience of Indian e-government: *something happened, I
think, and I have no proof.* Every consequential action in every product
therefore produces a receipt — a designed artefact, not a toast — and the
citizen holds a reference even if everything downstream collapses.

## Behaviour contract

### MUST

1. The product's main consequential action produces a **receipt**
   page or section containing, in this order of importance:
   - **What happened**, in the user's language and register.
   - **What did NOT happen**, explicitly. *"Saved. NOT submitted. It will
     not be reviewed until you submit."* Omitting this line fails darpan.
   - **The reference** — human-readable, chunked (groups of 3–4 characters
     from an unambiguous alphabet: no 0/O, 1/I/L, 5/S, 8/B), readable
     aloud over a phone.
   - **What happens next and by when** — every timeline figure carries the
     sample-data treatment (`data-sample="true"`) in this prototype build.
   - **Who to chase and how** if the date passes.
2. The reference is generated **client-side, before any submit attempt** —
   it doubles as the idempotency key (see `dhairya`). The user sees it
   even if the network dies at the worst instant.
3. `@media print`: the receipt prints clean on A4. A compact 58mm variant
   exists as class `receipt--thermal`, demoable on screen — cyber cafés
   print on thermal rolls.
4. A **"Share redacted"** action produces a shareable plain-text block
   with personal identifiers visibly masked by default — Aadhaar-like
   numbers, PAN, phone, email. People screenshot to WhatsApp; design the
   redaction or they will send their Aadhaar to a family group.
5. Every receipt carries the provenance line — nothing was submitted to
   any official system — and a locally generated IST timestamp,
   DD/MM/YYYY.
6. Receipts are never fabricated as *real* references: the UI marks them
   sample, and no receipt implies any government backend saw anything.

### SHOULD

- Include a QR of the reference (drawn inline, no external service).
- Keep a proof-of-attempt trail: locally timestamped records of what the
  user did and what the system returned (hash-chaining is optional for
  this prototype; the visible trail is not).
- Offer "copy reference" as a separate one-tap action.

## Data shapes

```json
{
  "reference": "SETU-7FQK-9MWD-42CV",
  "happened": "Your appeal draft was saved on this phone.",
  "notHappened": "It was NOT submitted. No one has received it.",
  "next": [
    { "what": "Submit before the window closes", "by": "07/09/2026", "sample": true }
  ],
  "escalate": { "who": "First Appellate Authority", "how": "Use the address on your acknowledgement", "after": "07/10/2026" },
  "issuedAt": "22/08/2026, 14:05 IST",
  "sample": true
}
```

`makeReceipt()` throws if `happened`, `notHappened` or `reference` is
missing — a product structurally cannot ship a receipt that forgets to say
what did not happen.

## Deliberately NOT specified — visual freedom

- The receipt's layout, typography, ornament, paper texture, tear-off
  edges, stamps — identity belongs to the product.
- Where the receipt lives (route, drawer, section) and how it is reached.
- The prefix and grouping of the reference beyond "chunked, unambiguous".
- Copy wording — register rules live in `bhasha`.

## Reference implementation

`src/pramaan.js` — browser global `Pramaan`:
`makeReference(prefix)` · `chunkForSpeech(ref)` · `makeReceipt(fields)` ·
`redact(text)` · `renderText(receipt)` (share block, redacted by default).

## Conformance quick-check

- Kill the demo network before "submit" → the reference already exists on
  screen and appears again in the uncertain-state screen.
- Print preview: A4 version complete; `.receipt--thermal` fits 58mm.
- "Share redacted" masks `3859 1204 7761`, `ABCDE1234F`, a 10-digit
  mobile, and an email — visibly, before anything is copied.
- The words "NOT" and the sample marks survive all three registers.
