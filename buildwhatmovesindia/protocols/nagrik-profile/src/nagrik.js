/*
 * nagrik-profile v1 — reference implementation.
 * The portable preference passport. Fork this into your product's single
 * <script> block; keep the behaviour contract in SPEC.md and the function
 * names, so tools and sibling products can rely on them.
 * Browser global: Nagrik. Node (tests): module.exports. Zero dependencies.
 * The profile NEVER leaves the device.
 */
(function (global) {
  'use strict';

  var KEY = 'nagrik.v1';

  var ENUMS = {
    grammar:  ['rail', 'card', 'path'],
    register: ['saral', 'standard', 'adhikarik'],
    script:   ['deva', 'roman', 'both'],
    contrast: ['normal', 'high'],
    motion:   ['full', 'reduced']
  };

  function media(q) {
    try { return !!(global.matchMedia && global.matchMedia(q).matches); }
    catch (e) { return false; }
  }

  /* Platform signals seed defaults. Detect, then offer — never assume more. */
  function defaults() {
    return {
      v: 1,
      grammar: media('(max-width: 640px)') ? 'card' : 'rail',
      register: 'standard',
      lang: 'en',
      script: 'both',
      textScale: 1,
      contrast: media('(prefers-contrast: more)') ? 'high' : 'normal',
      motion: media('(prefers-reduced-motion: reduce)') ? 'reduced' : 'full'
    };
  }

  function clamp(n, lo, hi) {
    n = Number(n);
    if (!isFinite(n)) return 1;
    return Math.min(hi, Math.max(lo, n));
  }

  function pick(value, allowed, fallback) {
    return allowed.indexOf(value) !== -1 ? value : fallback;
  }

  /*
   * Sanitise any candidate into a valid v1 profile. Never throws.
   * Unknown fields are PRESERVED (another product may own them);
   * known fields are clamped or defaulted.
   */
  function sanitise(raw) {
    var d = defaults();
    var out = {};
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
      for (var k in raw) {
        if (Object.prototype.hasOwnProperty.call(raw, k) && typeof raw[k] !== 'function') {
          out[k] = raw[k];
        }
      }
    }
    out.v = 1;
    out.grammar  = pick(out.grammar,  ENUMS.grammar,  d.grammar);
    out.register = pick(out.register, ENUMS.register, d.register);
    out.lang = (typeof out.lang === 'string' && /^[a-zA-Z0-9-]{2,12}$/.test(out.lang)) ? out.lang : d.lang;
    out.script   = pick(out.script,   ENUMS.script,   d.script);
    out.textScale = clamp(out.textScale == null ? d.textScale : out.textScale, 0.85, 1.6);
    out.contrast = pick(out.contrast, ENUMS.contrast, d.contrast);
    out.motion   = pick(out.motion,   ENUMS.motion,   d.motion);
    return out;
  }

  function storage() {
    try { return global.localStorage || null; } catch (e) { return null; }
  }

  function load() {
    var s = storage();
    if (!s) return defaults();
    try {
      var raw = s.getItem(KEY);
      return raw ? sanitise(JSON.parse(raw)) : defaults();
    } catch (e) {
      return defaults();
    }
  }

  function save(profile) {
    var p = sanitise(profile);
    var s = storage();
    try { if (s) s.setItem(KEY, JSON.stringify(p)); }
    catch (e) { /* quota or private mode: still applies for this session */ }
    return p;
  }

  /* One action wipes the passport. The Fit dialog exposes this. */
  function erase() {
    var s = storage();
    try { if (s) s.removeItem(KEY); } catch (e) { /* nothing to erase */ }
    return defaults();
  }

  /*
   * Apply as attributes on <html> plus one custom property.
   * CSS keys off the attributes; this function never styles anything else.
   * Callers guarantee the invariant: applying must not scroll, refocus,
   * or rebuild anything holding draft state.
   */
  function apply(profile, doc) {
    doc = doc || global.document;
    var p = sanitise(profile);
    if (!doc || !doc.documentElement) return p;
    var root = doc.documentElement;
    root.setAttribute('data-grammar', p.grammar);
    root.setAttribute('data-register', p.register);
    root.setAttribute('data-contrast', p.contrast);
    root.setAttribute('data-motion', p.motion);
    root.setAttribute('data-script', p.script);
    root.style.setProperty('--text-scale', String(p.textScale));
    return p;
  }

  function exportJSON(profile) {
    return JSON.stringify(sanitise(profile), null, 2);
  }

  /* Returns { ok:true, profile } or { ok:false, reason } — never throws.
     The reason follows the error-copy standard: what, why, how to fix. */
  function importJSON(text) {
    text = String(text == null ? '' : text);
    if (text.length > 10000) {
      return { ok: false, reason: 'That text is too long to be a Fit profile. Paste only the JSON produced by Export — it is under 500 characters.' };
    }
    var raw;
    try { raw = JSON.parse(text); }
    catch (e) {
      return { ok: false, reason: 'That is not valid JSON. Paste the exact text produced by Export, starting with { and ending with }.' };
    }
    if (raw && typeof raw === 'object' && raw.v !== undefined && Number(raw.v) !== 1) {
      return { ok: false, reason: 'Unknown profile version "' + raw.v + '". This product understands v:1 profiles.' };
    }
    return { ok: true, profile: sanitise(raw) };
  }

  /* Live sync across tabs and sibling products. Returns an unsubscribe fn. */
  function onExternalChange(cb) {
    if (!global.addEventListener) return function () {};
    function handler(e) { if (e && e.key === KEY) cb(load()); }
    global.addEventListener('storage', handler);
    return function () { global.removeEventListener('storage', handler); };
  }

  var api = {
    KEY: KEY, ENUMS: ENUMS,
    defaults: defaults, sanitise: sanitise,
    load: load, save: save, erase: erase, apply: apply,
    exportJSON: exportJSON, importJSON: importJSON,
    onExternalChange: onExternalChange
  };

  global.Nagrik = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
