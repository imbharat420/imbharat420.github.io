# SETU-10 — Build Conventions (every product agent follows this exactly)

You are building ONE product folder inside `D:\vibe\buildwithloveindia`. Do not
touch any other product's folder. Read `docs/01-MASTER-PROMPT_1.md` (rules) and
your project's section of `docs/02-PROJECT-BRIEFS_1.md` (thesis, killer
features, fingerprint) before writing anything.

## 1. Deliverables per product folder

```
NN-name/
├── index.html          ← the product. Self-contained, zero-build, opens from file://
├── (optional extra .html pages if the product genuinely needs them)
├── README.md           ← per Build Kit §8 template (honest, short)
├── docs/fingerprint.md ← the one unusual decision + reasoning
└── research/evidence.md← ledger table; every row here is ASSUMED tier for this
                          prototype build (we did not fetch live portals), and
                          the UI must therefore mark ALL figures as sample data
```

## 2. Technical contract

- Static HTML + one authored `<style>` block + one `<script>` block (or local
  files). No frameworks, no CDN JS. Google Fonts allowed via
  `fonts.googleapis.com` `<link>` with `font-display: swap` and a full system
  fallback stack — the page must look intentional with fonts blocked.
- Works opened directly from `file://` AND served from the repo root
  (`npx serve .`). All asset paths relative.
- Critical CSS+JS budget ≈ 100 KB uncompressed per page. No images except
  inline SVG you draw yourself.
- Core reading content must work with JS disabled; JS enhances.
- Mobile-first responsive; no horizontal scroll at 320 px; touch targets ≥44px.

## 3. Provenance & sample data (fabrication firewall)

- First element inside `<body>`: a non-dismissible banner, `role="note"`,
  text exactly:
  "Independent UX prototype. Not affiliated with, endorsed by, or connected to
  any government body. No data is submitted to any official system."
  Style it well (quiet, legible, part of the design — not an alert).
- EVERY number, fee, date, deadline, status, PNR/reference, balance etc. in the
  UI is sample data: wrap in `<data class="sample" data-sample="true">` or a
  container with `data-sample="true"`, and give `.sample`/[data-sample] a
  consistent visible treatment (e.g. a fine dotted underline + a small "sample"
  tag on first use, plus a legend line near the top: "All figures shown are
  sample data.").
- No Ashoka emblem, no tricolour palette, no government logos. Service names
  used nominatively in text only ("A reimagining of the IRCTC booking journey").
- No fake testimonials, counters, avatars, or "citizens served" statistics.

## 4. Nagrik Profile + Fit control (protocol: nagrik-profile)

- Header contains a button labelled "Fit" (with अनुरूप as secondary label) that
  opens an accessible dialog (focus-trapped, Esc closes, focus restored) with:
  Layout (rail/card/path where the product has views for it) · Text size
  (0.85–1.6 slider, live) · Contrast (normal/high) · Language register
  (saral/standard/adhikarik — must actually swap key strings) · Reduced motion.
- Persist to localStorage key `nagrik.v1` as JSON:
  `{v:1, grammar, register, lang, script, textScale, contrast, motion}`.
  READ this key on load — the same key is used by all ten products, so a
  preference set in one reshapes the others. Also provide Export (download/copy
  JSON) and Import (paste) in the Fit dialog.
- Apply via `data-grammar`, `data-contrast`, `data-motion` attributes on <html>
  and a `--text-scale` custom property. Never lose scroll/draft on switch.
- Honour `prefers-reduced-motion` and `prefers-contrast` as defaults.

## 5. Register (protocol: bhasha)

- Key UI strings exist in three registers: `saral` (plain, ~grade-6),
  `standard` (plain + official term in brackets), `adhikarik` (exact official
  terminology). Implement as `data-i18n` keyed strings in JS, or visible
  glosses. NEVER translate a legal term — gloss it:
  "Provident Fund <span lang="hi">(आपकी नौकरी से जमा हुआ पैसा)</span>".
- Mark language switches with `lang` attributes on every Hindi node.
- Numbers: `Intl.NumberFormat('en-IN')` (₹12,34,567). Dates: DD/MM/YYYY.
  Tabular figures (`font-variant-numeric: tabular-nums`) for money columns.

## 6. Anti-slop (hard bans)

Visual: multi-stop gradients on large surfaces · backdrop-filter blur ·
violet/blue hero gradients · glassmorphism · 3D blobs · floating shapes ·
one border-radius everywhere · shadow stacks · giant hero sections ·
the default shadcn/Inter/violet look.
Icons: sparkles, wands, robots, brains, any "AI" badge.
Copy: "seamless" "revolutionize" "empower" "unlock" "elevate" "at your
fingertips" "we've got you covered" "dive in" "fast-paced world" "effortless"
"cutting-edge" "game-changing" — emoji in headings — exclamation marks in
system messages.
The word "AI" appears at most twice: on provenance chips and in settings.

## 7. Agents as verbs (protocol: sahaay) — where your brief includes agents

- No chat bubble, no mascot, no personality. Agent features appear as verbs
  ("Explain this field", "Check my draft", "Read this screen aloud").
- Every generated/derived output carries a provenance chip, one of:
  `Official rule` · `From your data` · `Draft — verify before use`.
  Chips are text+icon+colour, present in the accessibility tree.
- Simulate agent output deterministically in JS (rules engine / canned
  analysis of the sample data). Never present it as a live model.
- Every agent path has a visible manual alternative.

## 8. Receipts (protocol: pramaan) + three-state truth (protocol: dhairya)

- The product's main consequential action produces a RECEIPT page/section:
  what happened · what did NOT happen (explicit) · a chunked human-readable
  reference (generated client-side BEFORE "submit" — the idempotency key) ·
  what happens next and by when (sample-labelled) · who to chase if it passes.
- Submission demos go not-submitted → uncertain (a designed first-class state
  with its own copy and an auto-retry note) → confirmed. Include a "simulate
  network failure" toggle in a small "Prototype controls" strip so a reviewer
  can watch the uncertain state.
- `@media print` stylesheet: the receipt prints clean on A4, and a
  58mm-friendly compact variant (class `receipt--thermal` demoable on screen).
- A "Share redacted" action that visibly masks personal identifiers before
  producing a shareable text block.

## 9. Accessibility floor

Skip link → `<main>` · one `<h1>` and a real heading hierarchy · landmarks ·
visible 3px focus indicators (`:focus-visible`) · all interactive elements
native buttons/links/inputs · dialogs per ARIA APG (trap, Esc, restore) ·
status changes announced via `aria-live="polite"` region · errors: what is
wrong, where, why, how to fix, with an example (never "Invalid input") ·
labels + `autocomplete` on inputs · no colour-only meaning: every status is
colour + icon/shape + text · works at 200% zoom and 320px width ·
`prefers-reduced-motion` kills all animation (including the stopwatch pulse).

## 10. Identity

Each product's palette and typography derive from its brief's fingerprint
(departure board / ledger / case file / wall planner / passbook / annual
report / stopwatch / anti-portal / number plate / paper-and-ink). At least two
of {type, colour, layout} deliberately authored — write the reasoning into
docs/fingerprint.md. Avoid saffron-white-green. The ten must NOT look alike.

## 11. Footer (every product)

Footer contains: link back to `../index.html` (the SETU-10 hub) · the
provenance sentence repeated · "All figures are sample data" · a "What this
prototype fakes" details/summary with the honest list · fingerprint one-liner.

## 12. Per-product spec docs (AUTHORITATIVE) + routing + /judge

- Your folder has a dedicated spec: `docs/NN-<SERVICE>.md` (e.g. docs/01-IRCTC.md).
  READ IT IN FULL. It is authoritative over any summary you were given: implement
  its ROUTE MAP, SIGNATURE COMPONENTS, SERVICE-SPECIFIC FAILURE STATES, DESIGN
  DIRECTION and COPY EXAMPLES; satisfy its ACCEPTANCE TESTS; obey its NEVER list.
  Also read docs/00-FOUNDATION.md (the contract) — it supersedes older docs.
- Routing: implement the route map as HASH ROUTES inside index.html
  (#/journey/J-102, #/pnr, #/judge …) so deep links work from file:// with zero
  server. Every view reachable by URL; back/forward buttons work
  (hashchange); focus moves to the view's h1 on route change.
- Every product ships a `#/judge` route: a 90-second walkthrough for reviewers
  with live toggles — flip grammar, flip register, set text scale, kill the
  agent layer (all agent verbs visibly degrade to manual paths), open the
  receipt print view, and links to fingerprint.md + evidence.md. Plus the
  honest "what we didn't solve" list.
- Failure states: your spec doc lists service-specific failure states — each
  gets a DESIGNED in-page screen (reachable from a "Failure states" index on
  #/judge), not a toast.
