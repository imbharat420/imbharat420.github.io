#!/usr/bin/env node
/*
 * persona-harness — the twelve personas of docs/03-BUILD-KIT_1.md §6.3,
 * exported as data. Gate 1 (task completion vs baseline) and gate 11
 * (agent layer stubbed to fail) both drive Playwright with these configs.
 * Nothing is installed here; see README.md for how a runner consumes this.
 *
 * Run directly to print the roster: node tools/persona-harness/personas.js
 */

/* Verbatim from docs/03-BUILD-KIT_1.md §6.3 */
export const PERSONAS = [
  { id: 'A', label: 'Confident, 24',        device: 'Pixel 7',      net: '4g',      profile: { grammar: 'card', register: 'standard', lang: 'en' },                input: 'touch' },
  { id: 'B', label: 'Working professional', device: 'Desktop',      net: 'wifi',    profile: { grammar: 'rail', register: 'standard', lang: 'en' },                input: 'keyboard' },
  { id: 'C', label: 'Small business owner', device: 'Redmi 9A',     net: 'slow-4g', profile: { grammar: 'card', register: 'saral',    lang: 'hi', script: 'both' }, input: 'touch' },
  { id: 'D', label: 'Low confidence, 60',   device: 'Redmi 9A',     net: 'slow-4g', profile: { grammar: 'path', register: 'saral',    lang: 'hi', textScale: 1.5 }, input: 'touch' },
  { id: 'E', label: 'First-time internet',  device: 'Moto G Power', net: 'slow-4g', profile: { grammar: 'path', register: 'saral',    lang: 'hi', script: 'deva' }, input: 'touch' },
  { id: 'F', label: 'Screen reader',        device: 'Desktop',      net: 'wifi',    profile: { grammar: 'card', register: 'standard' },                            input: 'sr' },
  { id: 'G', label: 'Low vision',           device: 'Desktop',      net: 'wifi',    profile: { textScale: 1.6, contrast: 'high' },                                 input: 'keyboard' },
  { id: 'H', label: 'Colour vision defic.', device: 'Pixel 7',      net: '4g',      profile: {},                                                                   input: 'touch', filter: 'deuteranopia' },
  { id: 'I', label: 'Motor impairment',     device: 'Desktop',      net: 'wifi',    profile: { targetSize: 'large', motion: 'reduced' },                           input: 'keyboard-slow' },
  { id: 'J', label: 'Professional/power',   device: 'Desktop',      net: 'wifi',    profile: { grammar: 'rail', register: 'adhikarik' },                           input: 'keyboard' },
  { id: 'K', label: 'Low bandwidth',        device: 'Moto G Power', net: '2g',      profile: { grammar: 'card', register: 'saral' },                               input: 'touch' },
  { id: 'L', label: 'Helping a parent',     device: 'Pixel 7',      net: '4g',      profile: { assistMode: true, textScale: 1.5 },                                 input: 'touch' },
];
/* Note: persona G runs at the nagrik.v1 ceiling (textScale 1.6, the top of
   the 0.85–1.6 dial) plus browser zoom to reach the 200% requirement. */

/* Approximate device profiles for Playwright context options. Devices not
   in Playwright's registry (Redmi 9A) are described by hand. */
export const DEVICE_HINTS = {
  'Pixel 7':      { viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true },
  'Redmi 9A':     { viewport: { width: 360, height: 780 }, deviceScaleFactor: 2,     isMobile: true, hasTouch: true, lowMemory: true },
  'Moto G Power': { viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75,  isMobile: true, hasTouch: true, lowMemory: true },
  'Desktop':      { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1,    isMobile: false, hasTouch: false },
};

/* CDP Network.emulateNetworkConditions presets (approximate; latency ms,
   throughput bytes/sec). 'wifi' means no throttling. */
export const NETWORK_PRESETS = {
  'wifi':    null,
  '4g':      { latency: 85,  downloadThroughput: (9 * 1024 * 1024) / 8,   uploadThroughput: (3 * 1024 * 1024) / 8,   offline: false },
  'slow-4g': { latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8,        offline: false },
  '2g':      { latency: 800, downloadThroughput: (280 * 1024) / 8,        uploadThroughput: (256 * 1024) / 8,        offline: false },
};

/* How each input strategy drives the page. */
export const INPUT_STRATEGIES = {
  'touch':         'tap() only; no hover; no keyboard shortcuts; scroll by swipe',
  'keyboard':      'keyboard only: Tab/Shift+Tab/Enter/Space/Arrows/Esc; the mouse is never used',
  'keyboard-slow': 'keyboard only with 600ms between key events; large-target checks enabled',
  'sr':            'drive via the accessibility tree (ARIA snapshots / getByRole only); fail if a step needs anything not exposed there',
};

/* Map a persona's profile onto the shared localStorage passport. */
export function toNagrikProfile(persona) {
  const p = persona.profile || {};
  return {
    v: 1,
    grammar: p.grammar || 'card',
    register: p.register || 'standard',
    lang: p.lang || 'en',
    script: p.script || 'both',
    textScale: p.textScale || 1,
    contrast: p.contrast || 'normal',
    motion: p.motion || 'full',
    ...(p.targetSize ? { targetSize: p.targetSize } : {}),
    ...(p.assistMode ? { assistMode: true } : {}),
  };
}

/* Seed script for context.addInitScript — runs before any page script. */
export function initScript(persona, opts = {}) {
  const lines = [
    `localStorage.setItem('nagrik.v1', ${JSON.stringify(JSON.stringify(toNagrikProfile(persona)))});`,
  ];
  if (opts.killAgents) {
    lines.push(`window.__SAHAAY_FORCE_FAIL__ = true;`);
    lines.push(`localStorage.setItem('sahaay.enabled', 'false');`);
  }
  return lines.join('\n');
}

/* ---- roster print -------------------------------------------------- */
const invokedDirectly = process.argv[1] &&
  process.argv[1].replace(/\\/g, '/').endsWith('persona-harness/personas.js');

if (invokedDirectly) {
  console.log('persona-harness: 12 personas (docs/03-BUILD-KIT_1.md §6.3)\n');
  const pad = (s, n) => String(s).padEnd(n);
  console.log(pad('id', 3) + pad('label', 24) + pad('device', 14) + pad('net', 9) + pad('input', 15) + 'nagrik.v1 seed');
  for (const p of PERSONAS) {
    console.log(
      pad(p.id, 3) + pad(p.label, 24) + pad(p.device, 14) + pad(p.net, 9) +
      pad(p.input + (p.filter ? '+' + p.filter : ''), 15) +
      JSON.stringify(p.profile)
    );
  }
  console.log('\nEach persona runs the product top-5 tasks twice: once normally,');
  console.log('once with the agent layer stubbed to fail (gate 11). See README.md.');
}
