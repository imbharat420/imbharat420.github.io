# SETU-10 enforcement tools

Three dependency-free node tools. A rule that lives only in a prompt gets
forgotten; a rule that fails a build does not. Run from the repo root:

```
npm run scan:facts    # gate 10 — fabrication firewall
npm run lint:slop     # gate 9  — anti-slop
npm run personas      # print the twelve persona configs (gates 1 and 11)
npm run gates         # scan + lint together
```

Each accepts an optional root directory argument
(`node tools/fabrication-scan/scan.js path/to/root`) and skips missing or
mid-build product folders gracefully — a folder is only scanned once it has
an `index.html`. Exit code 0 = pass, 1 = violations (printed as
`file:line  [rule]  detail`).

## fabrication-scan (`tools/fabrication-scan/`)

Scans every product's `*.html` for fact-shaped strings — rupee amounts,
percentages, day/month counts, statutory references (`Section 8`, `u/s 139`),
form numbers (`ITR-3`, `GSTR-3B`) — per `docs/03-BUILD-KIT_1.md` §6.1
(`patterns.js`). A match passes only if:

1. it sits inside an element **or any ancestor** carrying
   `data-sample="true"` or a class token `sample`/`sample-*`; or
2. its line carries an evidence annotation (`<!-- evidence:E-023 -->`,
   `// evidence:E-023`); or
3. the exact string appears in that product's `research/evidence.md`.

`<style>` blocks and `style=""` attributes are ignored (CSS percentages are
not facts); inside `<script>` only string literals are scanned, and pure
numeric/unit tokens (`'100%'`, `'44px'`) are skipped.

## anti-slop-lint (`tools/anti-slop-lint/`)

Fails on: the banned copy list of §6.2 (`seamless`, `empower`,
`cutting-edge`, …) · emoji in `h1`–`h3` · exclamation marks inside
`role="status"`/`role="alert"`/`aria-live` elements (system messages never
shout) · `backdrop-filter` anywhere (no glassmorphism) · violet/purple
colours inside any `*-gradient()` (named, hex, `rgb()`, `hsl()` — hue
245–330°) · the word "AI" more than twice per page.

## persona-harness (`tools/persona-harness/`)

The twelve personas of §6.3 exported as data (`PERSONAS`), with device
hints, network presets, input strategies, and `initScript()` — which seeds
`nagrik.v1` into localStorage and, for gate 11, stubs the agent layer to
fail. Nothing is installed; `README.md` in the folder explains how a
Playwright runner consumes it. Run directly to print the roster.

## Notes

- Zero dependencies by design: `node <tool>` is the whole setup.
- The tools subtree is ESM (`tools/package.json`); the repo root is
  CommonJS so the protocol reference implementations stay `require()`-able.
- CI order per Build Kit §6.4: run `scan:facts` on **every commit**, not
  before release — quiet fabrication is the failure mode that always comes.
