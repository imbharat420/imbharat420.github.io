#!/usr/bin/env node
/*
 * anti-slop-lint — gate 9. Zero dependencies.
 *
 * Scans every product's <folder>/*.html (folders at the repo root that
 * contain an index.html) for:
 *   1. the banned copy list (docs/03-BUILD-KIT_1.md §6.2, substring, any case)
 *   2. emoji in h1–h3 headings
 *   3. exclamation marks inside role="status" / role="alert" / aria-live
 *      (polite|assertive) elements
 *   4. backdrop-filter anywhere (CSS or inline)
 *   5. violet/purple gradients (named colours, hex, rgb(), hsl() with a
 *      violet hue inside any *-gradient())
 *   6. the word "AI" more than twice per product page (CONVENTIONS.md §6)
 *
 * Prints file:line violations. Exit 1 on any violation, 0 otherwise.
 * Missing or mid-build folders are skipped gracefully.
 *
 * Usage: node tools/anti-slop-lint/lint.js [rootDir]
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

/* Verbatim from docs/03-BUILD-KIT_1.md §6.2 */
export const BANNED = [
  'seamless', 'revolutioniz', 'empower', 'unlock', 'elevate',
  'at your fingertips', "we've got you covered", 'dive in',
  'fast-paced world', 'game-chang', 'cutting-edge', 'effortless',
  'delightful experience', 'best-in-class', 'next-generation',
];

/* Emoji & pictographs — covers 1F300–1FAFF plus misc symbols/dingbats
   (so U+2728 sparkles and U+2B50 star are caught too). */
export const BANNED_HEADING = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/u;

const VIOLET_NAMES = [
  'violet', 'purple', 'blueviolet', 'rebeccapurple', 'mediumpurple',
  'mediumorchid', 'darkorchid', 'darkviolet', 'orchid', 'fuchsia',
  'magenta', 'indigo', 'plum', 'mediumslateblue', 'slateblue', 'darkslateblue',
];

const ROOT = resolve(process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), '..', '..'));
const SKIP_DIRS = new Set(['tools', 'protocols', 'docs', 'node_modules', 'research', 'scripts']);

function productHtmlFiles(root) {
  let entries = [];
  try { entries = readdirSync(root, { withFileTypes: true }); } catch { return []; }
  const files = [];
  for (const e of entries) {
    if (!e.isDirectory() || e.name.startsWith('.') || SKIP_DIRS.has(e.name)) continue;
    let inner = [];
    try { inner = readdirSync(join(root, e.name)); } catch { continue; }
    if (!inner.includes('index.html')) continue;
    for (const f of inner) if (f.endsWith('.html')) files.push(join(root, e.name, f));
  }
  return files;
}

function lineOfIndex(src, idx) {
  let line = 1;
  for (let i = 0; i < idx && i < src.length; i++) if (src[i] === '\n') line++;
  return line;
}

/* rgb → hue in degrees, or null for grey. */
function rgbToHue(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  if (max === min) return null;
  const d = max - min;
  let h;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  h = Math.round(h * 60);
  return (h + 360) % 360;
}

function isVioletHue(h) { return h !== null && h >= 245 && h <= 330; }

function gradientHasViolet(args) {
  const lower = args.toLowerCase();
  for (const name of VIOLET_NAMES) {
    if (new RegExp('\\b' + name + '\\b').test(lower)) return name;
  }
  let m;
  const hexRe = /#([0-9a-f]{3}(?:[0-9a-f]{3})?)\b/gi;
  while ((m = hexRe.exec(args)) !== null) {
    let hx = m[1];
    if (hx.length === 3) hx = hx.split('').map((c) => c + c).join('');
    const r = parseInt(hx.slice(0, 2), 16), g = parseInt(hx.slice(2, 4), 16), b = parseInt(hx.slice(4, 6), 16);
    if (isVioletHue(rgbToHue(r, g, b))) return '#' + m[1];
  }
  const rgbRe = /rgba?\(\s*(\d{1,3})\s*[, ]\s*(\d{1,3})\s*[, ]\s*(\d{1,3})/gi;
  while ((m = rgbRe.exec(args)) !== null) {
    if (isVioletHue(rgbToHue(+m[1], +m[2], +m[3]))) return m[0] + ')';
  }
  const hslRe = /hsla?\(\s*(\d{1,3})/gi;
  while ((m = hslRe.exec(args)) !== null) {
    if (isVioletHue(+m[1] % 360)) return m[0] + '…)';
  }
  return null;
}

/* Extract the balanced argument list of every *-gradient( call. */
function findGradients(src) {
  const out = [];
  const re = /(linear|radial|conic|repeating-linear|repeating-radial)-gradient\(/gi;
  let m;
  while ((m = re.exec(src)) !== null) {
    let depth = 1;
    let i = m.index + m[0].length;
    const start = i;
    while (i < src.length && depth > 0) {
      if (src[i] === '(') depth++;
      else if (src[i] === ')') depth--;
      i++;
    }
    out.push({ index: m.index, args: src.slice(start, i - 1) });
  }
  return out;
}

/* Find the matching close tag of an element, tolerating nesting. */
function elementEnd(src, tagName, openTagEnd) {
  const re = new RegExp('<(/?)' + tagName + '\\b', 'gi');
  re.lastIndex = openTagEnd;
  let depth = 1, m;
  while ((m = re.exec(src)) !== null) {
    if (m[1] === '/') { depth--; if (depth === 0) return m.index; }
    else depth++;
  }
  return src.length;
}

function stripTags(html) { return html.replace(/<[^>]*>/g, ' '); }

function lintFile(filePath) {
  const src = readFileSync(filePath, 'utf8');
  const violations = [];
  const add = (idx, rule, detail) =>
    violations.push({ line: lineOfIndex(src, idx), rule, detail });

  /* 1 — banned copy */
  const lower = src.toLowerCase();
  for (const phrase of BANNED) {
    let from = 0, idx;
    while ((idx = lower.indexOf(phrase, from)) !== -1) {
      add(idx, 'banned-copy', '"' + phrase + '" — rewrite in plain, honest language');
      from = idx + phrase.length;
    }
  }

  /* 2 — emoji in h1–h3 */
  const hRe = /<h([1-3])\b[^>]*>([\s\S]*?)<\/h\1\s*>/gi;
  let hm;
  while ((hm = hRe.exec(src)) !== null) {
    if (BANNED_HEADING.test(stripTags(hm[2]))) {
      add(hm.index, 'emoji-in-heading', 'emoji inside <h' + hm[1] + '> — headings carry words, not decoration');
    }
  }

  /* 3 — exclamation marks in live regions */
  const liveRe = /<([a-zA-Z][a-zA-Z0-9-]*)\b((?:"[^"]*"|'[^']*'|[^>"'])*)>/g;
  let lm;
  while ((lm = liveRe.exec(src)) !== null) {
    const attrs = lm[2] || '';
    const isLive = /role\s*=\s*["'](status|alert)["']/i.test(attrs) ||
      /aria-live\s*=\s*["'](polite|assertive)["']/i.test(attrs);
    if (!isLive) continue;
    const end = elementEnd(src, lm[1], lm.index + lm[0].length);
    const inner = stripTags(src.slice(lm.index + lm[0].length, end));
    if (inner.includes('!')) {
      add(lm.index, 'exclaiming-status', 'exclamation mark inside a ' +
        (attrs.includes('aria-live') ? 'aria-live' : 'role="status/alert"') +
        ' element — system messages never shout');
    }
  }

  /* 4 — backdrop-filter */
  const bfRe = /(-webkit-)?backdrop-filter\s*:/gi;
  let bm;
  while ((bm = bfRe.exec(src)) !== null) {
    add(bm.index, 'backdrop-filter', 'backdrop-filter is banned — no glassmorphism');
  }

  /* 5 — violet gradients */
  for (const g of findGradients(src)) {
    const hit = gradientHasViolet(g.args);
    if (hit) add(g.index, 'violet-gradient', 'gradient contains ' + hit + ' — the default-AI-slop hero is banned');
  }

  /* 6 — "AI" appears at most twice */
  const aiRe = /\bAI\b/g;
  const aiHits = [];
  let am;
  while ((am = aiRe.exec(src)) !== null) aiHits.push(am.index);
  if (aiHits.length > 2) {
    for (const idx of aiHits.slice(2)) {
      add(idx, 'ai-overuse', '"AI" appears ' + aiHits.length + ' times — the cap is twice (provenance + the off switch)');
    }
  }

  violations.sort((a, b) => a.line - b.line);
  return violations;
}

/* ---- run ---------------------------------------------------------- */

const files = productHtmlFiles(ROOT);
if (files.length === 0) {
  console.log('anti-slop-lint: no product folders with an index.html under ' + ROOT + ' yet — nothing to lint. PASS.');
  process.exit(0);
}

let total = 0;
for (const file of files) {
  let violations = [];
  try { violations = lintFile(file); }
  catch (e) {
    console.error('anti-slop-lint: could not read ' + file + ' (' + e.message + ') — skipped.');
    continue;
  }
  for (const v of violations) {
    total++;
    console.log(relative(ROOT, file).replace(/\\/g, '/') + ':' + v.line + '  [' + v.rule + ']  ' + v.detail);
  }
}

if (total > 0) {
  console.error('\nanti-slop-lint: ' + total + ' violation(s) across ' + files.length + ' file(s). FAIL.');
  process.exit(1);
} else {
  console.log('anti-slop-lint: ' + files.length + ' file(s) linted, 0 violations. PASS.');
  process.exit(0);
}
