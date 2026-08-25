# persona-harness — twelve personas as executable configs

`personas.js` exports the twelve personas of `docs/03-BUILD-KIT_1.md` §6.3
as plain data, plus everything a Playwright runner needs to drive them.
**Nothing is installed here** — the harness is data + a recipe, so each
product (or CI) can consume it without this repo carrying a browser stack.

Print the roster:

```
npm run personas
```

## Exports

| Export | What |
|---|---|
| `PERSONAS` | The twelve configs: `id`, `label`, `device`, `net`, `profile` (a partial `nagrik.v1`), `input`, optional `filter` |
| `DEVICE_HINTS` | Viewport/scale/touch per device name (Redmi 9A described by hand — it is not in Playwright's registry) |
| `NETWORK_PRESETS` | CDP `Network.emulateNetworkConditions` args for `wifi`/`4g`/`slow-4g`/`2g` |
| `INPUT_STRATEGIES` | How each input mode is allowed to drive the page |
| `toNagrikProfile(persona)` | Persona → full `nagrik.v1` object |
| `initScript(persona, {killAgents})` | Source for `context.addInitScript` — seeds localStorage before any page script runs |

## How a Playwright runner would consume this

```js
import { chromium } from 'playwright';           // installed by the RUNNER, not here
import { PERSONAS, DEVICE_HINTS, NETWORK_PRESETS, initScript }
  from './tools/persona-harness/personas.js';

for (const persona of PERSONAS) {
  const browser = await chromium.launch();
  const context = await browser.newContext({ ...DEVICE_HINTS[persona.device] });

  // 1. Seed the passport (and, on the gate-11 pass, kill the agent layer)
  //    BEFORE any page script runs, so the product boots already shaped.
  await context.addInitScript(initScript(persona, { killAgents: false }));

  // 2. Throttle the network via CDP (Chromium only).
  const page = await context.newPage();
  const preset = NETWORK_PRESETS[persona.net];
  if (preset) {
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', preset);
  }

  // 3. Open the product (file:// or served — both must work).
  await page.goto('file:///…/07-pehla-ghanta-cybercrime/index.html#/');

  // 4. Drive the top-5 tasks under the persona's INPUT_STRATEGIES rule:
  //    touch    → tap() only, no hover, no shortcuts
  //    keyboard → Tab/Enter/Space/Arrows/Esc only — never page.mouse
  //    keyboard-slow → same, ≥600 ms between key events
  //    sr       → getByRole()/ARIA snapshots only; anything the
  //               accessibility tree does not expose is a FAILURE
  //    filter: 'deuteranopia' → apply an SVG colour matrix and assert every
  //    status is still distinguishable by text + shape.

  // 5. Count steps (discrete user actions) and seconds per task.
  await browser.close();
}
```

## The two gated passes

- **Gate 1 — task completion time.** Each persona runs the product's top-5
  tasks; the runner records steps and seconds into a table compared against
  `research/baseline.md` (the hand-counted official-portal numbers).
  Threshold: ≥40% fewer steps, ≥50% less time on the top 3.
- **Gate 11 — agents stubbed to fail.** The same suite re-runs with
  `initScript(persona, { killAgents: true })`, which sets
  `window.__SAHAAY_FORCE_FAIL__ = true` and `sahaay.enabled = 'false'`.
  Every agent verb must visibly degrade to its manual path and every
  top-5 task must still complete. Any dead end fails the gate.

## Measurement conventions

- A **step** is one user action: a tap, a keypress that activates something,
  a field completed. Reading is not a step; scrolling is not a step.
- Timing starts on first contentful render of the entry route and stops on
  the receipt (`pramaan`) reaching `confirmed` — or, for read tasks, on the
  answer being visible on screen.
- Persona G (low vision) runs at `textScale: 1.6` — the top of the
  `nagrik.v1` dial — plus browser zoom to reach the 200% requirement.
- Persona F (screen reader) failing a step is an accessibility-tree defect
  in the product, never a harness limitation to be worked around.
