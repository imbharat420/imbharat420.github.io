# Protocol: nagrik-profile — the portable preference passport

Version 1 · Contract source: `docs/00-FOUNDATION.md` §6, `CONVENTIONS.md` §4
Reference implementation: `protocols/nagrik-profile/src/nagrik.js`

## Purpose

One person uses ten products. Their preferences — layout grammar, language
register, text size, contrast, motion — travel with them, not with the
product. A preference set once in any SETU-10 product reshapes all ten,
because every product reads and writes the same local key. Signals over
settings: three orthogonal dials, never persona modes, never age buckets.

## Behaviour contract

### MUST

1. On load, read localStorage key **`nagrik.v1`** and apply it *before* the
   first preference-dependent paint. If the key is absent, derive defaults
   from platform signals (`prefers-reduced-motion`, `prefers-contrast`,
   viewport width) — detect, then offer; never assume more than that.
2. Persist every preference change back to `nagrik.v1` immediately, in the
   exact shape below. Unknown fields found in the stored object are
   preserved on re-save, never stripped — another product may own them.
3. Sanitise on every read: out-of-range values clamped, unknown enum values
   replaced with defaults, garbage JSON ignored. Reading this key must
   never throw and never wedge the page.
4. Render a header control labelled **Fit** (secondary label **अनुरूप**,
   marked `lang="hi"`) — the same control for everyone. Never a floating
   accessibility bubble in a corner.
5. The Fit control opens a dialog per ARIA APG: focus trapped, `Esc`
   closes, focus restored to the button. It contains: **Layout**
   (`rail` / `card` / `path`, where the product has views for it) ·
   **Text size** (slider 0.85–1.6, applied live) · **Contrast**
   (`normal` / `high`) · **Language register** (`saral` / `standard` /
   `adhikarik` — must visibly swap key strings) · **Reduced motion** ·
   **Export** (copy or download the JSON) · **Import** (paste JSON, with a
   readable error on bad input, per the error-copy standard).
6. Apply preferences as `data-grammar`, `data-register`, `data-contrast`,
   `data-motion` attributes on `<html>` plus a `--text-scale` custom
   property. CSS keys off the attributes; JS never styles directly.
7. Switching any dial **never** loses scroll position, focus, or draft
   state. This is the protocol's core invariant.
8. The profile never leaves the device: no network write, no tracking, no
   feature-gating. It is deletable in one action from the Fit dialog.
9. Adaptation offers (larger targets, simpler path, …) are inline,
   dismissible, at most one per session, and a decline is honoured
   permanently. Never silently mutate the interface.

### SHOULD

- Listen for the `storage` event and re-apply when another tab or sibling
  product writes `nagrik.v1`.
- Honour `forced-colors: active` without requiring the Fit dialog at all.

## Data shape (exact — CONVENTIONS.md §4)

```json
{
  "v": 1,
  "grammar": "rail",
  "register": "standard",
  "lang": "en",
  "script": "both",
  "textScale": 1.25,
  "contrast": "high",
  "motion": "reduced"
}
```

| Field | Values | Default |
|---|---|---|
| `v` | `1` (literal) | `1` |
| `grammar` | `rail` · `card` · `path` | `card` below 640px, else `rail` |
| `register` | `saral` · `standard` · `adhikarik` | `standard` |
| `lang` | BCP-47 tag, ≤12 chars | `en` |
| `script` | `deva` · `roman` · `both` | `both` |
| `textScale` | number, clamped 0.85–1.6 | `1` |
| `contrast` | `normal` · `high` | from `prefers-contrast` |
| `motion` | `full` · `reduced` | from `prefers-reduced-motion` |

Optional extended fields (`targetSize`, `input`, `audio`, `declined`,
`issued`) MAY be written by a product; every reader MUST tolerate their
absence and MUST carry them through unchanged when saving.

## Deliberately NOT specified — visual freedom

- What the Fit button and dialog look like, where in the header they sit,
  how the dialog is laid out, its typography, its colours.
- What each grammar looks like. `rail`/`card`/`path` are arrangements of
  the *same* data and routes; their visual character belongs to the product.
- Onboarding design, QR export, Assist Mode — products may add them.
- Copy for the dialog labels (register rules for that live in `bhasha`).

If two products' Fit dialogs look alike, that is a failure of the products,
not a requirement of this protocol.

## Reference implementation

`src/nagrik.js` — browser-global `Nagrik` (CommonJS export for tests):
`load()` · `save(p)` · `apply(p)` · `sanitise(raw)` · `defaults()` ·
`exportJSON(p)` · `importJSON(text)` · `onExternalChange(cb)`.
Products fork this into their single-file `<script>` block; keep the
function names so the persona harness and darpan checks can find them.

## Conformance quick-check

- Set text scale 1.4 in product A; open product B → B renders at 1.4
  before any interaction.
- Paste `{"textScale": 99, "grammar": "hero"}` into Import → clamped to
  1.6, grammar falls back, readable message, nothing crashes.
- `Esc` closes the dialog and focus lands back on the Fit button.
- Switch grammar mid-form → the half-typed draft is still there.
