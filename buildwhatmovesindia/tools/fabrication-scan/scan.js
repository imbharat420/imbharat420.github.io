#!/usr/bin/env node
/*
 * fabrication-scan — gate 10. Zero dependencies.
 *
 * Scans every product's <folder>/*.html (folders at the repo root that
 * contain an index.html) for fact-shaped strings: rupee amounts, percents,
 * day/month counts, statutory references, form numbers.
 *
 * A match PASSES only if one of these holds:
 *   1. it sits inside an element — or any ancestor — carrying
 *      data-sample="true" or a class token "sample"/"sample-*";
 *   2. its line carries an evidence annotation (e.g. <!-- evidence:E-023 -->
 *      or // evidence:E-023);
 *   3. the exact matched string appears in that product's
 *      research/evidence.md (Build Kit §6.1).
 *
 * <style> blocks and style="" attributes are ignored (CSS percentages are
 * not facts). Inside <script> blocks only string-literal contents are
 * scanned, and pure numeric/unit tokens ('100%', '44px') are skipped.
 *
 * Prints file:line findings. Exit 1 on any finding, 0 otherwise.
 * Missing or mid-build folders are skipped gracefully.
 *
 * Usage: node tools/fabrication-scan/scan.js [rootDir]
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FACT_PATTERNS, EVIDENCE_ANNOTATION } from './patterns.js';

const ROOT = resolve(process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), '..', '..'));
const SKIP_DIRS = new Set(['tools', 'protocols', 'docs', 'node_modules', 'research', 'scripts']);
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr']);

function productFolders(root) {
  let entries = [];
  try { entries = readdirSync(root, { withFileTypes: true }); } catch { return []; }
  const out = [];
  for (const e of entries) {
    if (!e.isDirectory() || e.name.startsWith('.') || SKIP_DIRS.has(e.name)) continue;
    let inner = [];
    try { inner = readdirSync(join(root, e.name)); } catch { continue; }
    if (!inner.includes('index.html')) continue; // mid-build folder: skip quietly
    out.push({
      folder: e.name,
      htmlFiles: inner.filter((f) => f.endsWith('.html')).map((f) => join(root, e.name, f)),
      evidence: join(root, e.name, 'research', 'evidence.md'),
    });
  }
  return out;
}

function classHasSample(attrs) {
  const m = /class\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(attrs);
  if (!m) return false;
  const val = m[2] ?? m[3] ?? m[4] ?? '';
  return val.split(/\s+/).some((t) => t === 'sample' || /^sample[-_]/.test(t));
}

function tagIsSampled(attrs) {
  return /data-sample(\s*=\s*("true"|'true'|true))?(?=[\s/>=]|$)/i.test(attrs) || classHasSample(attrs);
}

/* Skip fact patterns inside string literals that are pure CSS-ish values. */
function isPureUnitToken(s) {
  return /^-?[\d.,\s]+(%|px|r?em|vw|vh|ch|ms|s|fr|deg)?$/i.test(s.trim());
}

function scanHtmlFile(filePath, evidenceText) {
  const src = readFileSync(filePath, 'utf8');
  const findings = [];

  const lineStarts = [0];
  for (let i = 0; i < src.length; i++) if (src[i] === '\n') lineStarts.push(i + 1);
  const lines = src.split('\n');
  const lineOf = (off) => {
    let lo = 0, hi = lineStarts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (lineStarts[mid] <= off) lo = mid; else hi = mid - 1;
    }
    return lo; // 0-based
  };

  const stack = []; // { name, sampled }
  const stackSampled = () => stack.some((s) => s.sampled);

  function report(name, matchText, absOffset) {
    const ln = lineOf(absOffset);
    if (EVIDENCE_ANNOTATION.test(lines[ln] || '')) return;
    if (evidenceText && matchText.trim() && evidenceText.includes(matchText.trim())) return;
    findings.push({ line: ln + 1, name, match: matchText.trim() });
  }

  function checkPlainText(text, baseOffset) {
    if (!text || stackSampled()) return;
    for (const p of FACT_PATTERNS) {
      const re = new RegExp(p.re.source, p.re.flags);
      let m;
      while ((m = re.exec(text)) !== null) {
        report(p.name, m[0], baseOffset + m.index);
        if (m.index === re.lastIndex) re.lastIndex++;
      }
    }
  }

  function checkScript(text, baseOffset) {
    if (!text || stackSampled()) return;
    const lit = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\[\s\S])*)`/g;
    let m;
    while ((m = lit.exec(text)) !== null) {
      const inner = m[1] ?? m[2] ?? m[3] ?? '';
      if (!inner || isPureUnitToken(inner)) continue;
      const innerOffset = baseOffset + m.index + 1;
      for (const p of FACT_PATTERNS) {
        const re = new RegExp(p.re.source, p.re.flags);
        let f;
        while ((f = re.exec(inner)) !== null) {
          report(p.name, f[0], innerOffset + f.index);
          if (f.index === re.lastIndex) re.lastIndex++;
        }
      }
    }
  }

  function checkAttrs(attrs, absAttrsOffset, ownSampled) {
    if (stackSampled() || ownSampled) return;
    const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)')/g;
    let m;
    while ((m = attrRe.exec(attrs)) !== null) {
      const name = m[1].toLowerCase();
      if (name === 'style' || name.startsWith('on')) continue;
      const val = m[3] ?? m[4] ?? '';
      const valOffset = absAttrsOffset + m.index + m[0].length - val.length - 1;
      for (const p of FACT_PATTERNS) {
        const re = new RegExp(p.re.source, p.re.flags);
        let f;
        while ((f = re.exec(val)) !== null) {
          report(p.name, f[0], valOffset + f.index);
          if (f.index === re.lastIndex) re.lastIndex++;
        }
      }
    }
  }

  let i = 0;
  let raw = null; // 'script' | 'style' — inside a raw-text element
  while (i < src.length) {
    if (raw) {
      const close = src.toLowerCase().indexOf('</' + raw, i);
      const end = close === -1 ? src.length : close;
      if (raw === 'script') checkScript(src.slice(i, end), i);
      /* style content: ignored — CSS values are not facts */
      i = end;
      raw = null;
      continue;
    }
    const lt = src.indexOf('<', i);
    if (lt === -1) { checkPlainText(src.slice(i), i); break; }
    if (lt > i) checkPlainText(src.slice(i, lt), i);
    if (src.startsWith('<!--', lt)) {
      const end = src.indexOf('-->', lt + 4);
      i = end === -1 ? src.length : end + 3;
      continue;
    }
    if (src[lt + 1] === '!' || src[lt + 1] === '?') {
      const gt = src.indexOf('>', lt);
      i = gt === -1 ? src.length : gt + 1;
      continue;
    }
    const gt = src.indexOf('>', lt);
    if (gt === -1) break;
    const tag = src.slice(lt + 1, gt);
    if (tag.startsWith('/')) {
      const name = tag.slice(1).trim().toLowerCase();
      for (let k = stack.length - 1; k >= 0; k--) {
        if (stack[k].name === name) { stack.length = k; break; }
      }
    } else {
      const nm = /^([a-zA-Z][a-zA-Z0-9-]*)/.exec(tag);
      const name = nm ? nm[1].toLowerCase() : '';
      const attrs = nm ? tag.slice(nm[1].length) : tag;
      const sampled = tagIsSampled(attrs);
      const selfClosing = /\/\s*$/.test(tag) || VOID_TAGS.has(name) || !name;
      checkAttrs(attrs, lt + 1 + (nm ? nm[1].length : 0), sampled);
      if (!selfClosing) {
        stack.push({ name, sampled });
        if (name === 'script' || name === 'style') raw = name;
      }
    }
    i = gt + 1;
  }

  return findings;
}

/* ---- run ---------------------------------------------------------- */

const products = productFolders(ROOT);
if (products.length === 0) {
  console.log('fabrication-scan: no product folders with an index.html under ' + ROOT + ' yet — nothing to scan. PASS.');
  process.exit(0);
}

let total = 0;
let filesScanned = 0;
for (const p of products) {
  let evidenceText = '';
  if (existsSync(p.evidence)) {
    try { evidenceText = readFileSync(p.evidence, 'utf8'); } catch { evidenceText = ''; }
  }
  for (const file of p.htmlFiles) {
    let findings = [];
    try { findings = scanHtmlFile(file, evidenceText); filesScanned++; }
    catch (e) {
      console.error('fabrication-scan: could not read ' + file + ' (' + e.message + ') — skipped.');
      continue;
    }
    for (const f of findings) {
      total++;
      console.log(
        relative(ROOT, file).replace(/\\/g, '/') + ':' + f.line +
        '  [' + f.name + ']  "' + f.match + '"' +
        '  — wrap in data-sample="true" / class "sample", add an evidence: annotation, or cite it in research/evidence.md'
      );
    }
  }
}

if (total > 0) {
  console.error('\nfabrication-scan: ' + total + ' unsourced fact(s) across ' + filesScanned + ' file(s). FAIL.');
  process.exit(1);
} else {
  console.log('fabrication-scan: ' + filesScanned + ' file(s) scanned, 0 unsourced facts. PASS.');
  process.exit(0);
}
