/*
 * sahaay v1 — reference implementation.
 * Agents as verbs under a constitution. Browser global: Sahaay.
 * Node (tests): module.exports. Zero dependencies. Deterministic only —
 * nothing here is, or pretends to be, a live model.
 */
(function (global) {
  'use strict';

  var PROVENANCE = {
    official: 'Official rule',
    yours: 'From your data',
    draft: 'Draft — verify before use'
  };
  var MARKS = { official: '§', yours: '●', draft: '△' };

  var ENABLED_KEY = 'sahaay.enabled';
  var ledger = [];
  var listeners = [];

  function storage() {
    try { return global.localStorage || null; } catch (e) { return null; }
  }

  /* Off is a first-class, persisted state. */
  function isEnabled() {
    var s = storage();
    try { return !s || s.getItem(ENABLED_KEY) !== 'false'; } catch (e) { return true; }
  }

  function setEnabled(on) {
    var s = storage();
    try { if (s) s.setItem(ENABLED_KEY, on ? 'true' : 'false'); } catch (e) { /* session only */ }
    notify();
  }

  function notify() {
    var snapshot = entries();
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](snapshot); } catch (e) { /* a bad listener never blocks the ledger */ }
    }
  }

  function onChange(cb) {
    listeners.push(cb);
    return function () {
      var i = listeners.indexOf(cb);
      if (i !== -1) listeners.splice(i, 1);
    };
  }

  function entries() { return ledger.slice(); }

  function record(entry) {
    var row = {
      at: new Date().toISOString(),
      verb: String(entry.verb || ''),
      read: Array.isArray(entry.read) ? entry.read.slice() : [],
      produced: String(entry.produced || ''),
      undone: false
    };
    ledger.push(row);
    notify();
    return row;
  }

  /* Undo where the verb changed anything. The caller supplies the actual
     reversal; the ledger only records that it happened. */
  function undo(index, undoFn) {
    var row = ledger[index];
    if (!row || row.undone) return false;
    if (typeof undoFn === 'function') undoFn(row);
    row.undone = true;
    notify();
    return true;
  }

  /*
   * Provenance chip: text + shape + colour hook. The text IS the
   * accessible name; colour is styling a product adds via the classes.
   */
  function chip(kind, doc) {
    doc = doc || global.document;
    if (!PROVENANCE[kind]) kind = 'draft';
    var span = doc.createElement('span');
    span.className = 'provenance-chip provenance-chip--' + kind;
    span.setAttribute('data-provenance', kind);
    span.textContent = MARKS[kind] + ' ' + PROVENANCE[kind];
    return span;
  }

  /*
   * Fabrication tripwire. An agent output may not contain a fact-shaped
   * string (money, duration, statute, form number) absent from the
   * context it was given. Returns [] when clean.
   */
  var FACT_SHAPES = [
    /₹\s?[\d,]+/g,
    /\b\d{1,3}\s?(?:days?|working days?|months?|hours?)\b/gi,
    /\b(?:Section|Sec\.|u\/s|Rule|Clause)\s?\d+[A-Z]{0,2}\b/g,
    /\b(?:ITR|GSTR|MGT|AOC|DIR|SPICe|Form)[-\s]?\d+[A-Z]?\b/g
  ];

  function fabricationCheck(text, contextText) {
    text = String(text == null ? '' : text);
    contextText = String(contextText == null ? '' : contextText);
    var violations = [];
    for (var i = 0; i < FACT_SHAPES.length; i++) {
      var re = new RegExp(FACT_SHAPES[i].source, FACT_SHAPES[i].flags);
      var m;
      while ((m = re.exec(text)) !== null) {
        if (contextText.indexOf(m[0]) === -1) violations.push(m[0]);
        if (m.index === re.lastIndex) re.lastIndex++;
      }
    }
    return violations;
  }

  /*
   * Every agent verb goes through run().
   *   run('Check my draft', {
   *     read: ['draft text'],
   *     context: 'the retrieved rules the verb may quote from',
   *     produce: function () { return { text: '…', provenance: 'yours' }; },
   *     manual: function (reason) { show the manual path }
   *   })
   * Refuses output without a valid provenance chip. Refuses fabricated
   * facts. If the layer is off, stubbed (gate 11), or the verb throws,
   * the manual path runs — no dead ends, ever.
   */
  function run(verb, opts) {
    opts = opts || {};
    function fallBack(reason) {
      if (typeof opts.manual === 'function') opts.manual(reason);
      return { ok: false, reason: reason };
    }
    if (!isEnabled()) return fallBack('off');
    try {
      if (global.__SAHAAY_FORCE_FAIL__) {
        throw new Error('agent layer stubbed to fail (gate 11)');
      }
      var out = opts.produce();
      if (!out || !PROVENANCE[out.provenance]) {
        throw new Error('output missing a valid provenance chip');
      }
      var outText = out.text != null ? String(out.text) : (out.node && out.node.textContent) || '';
      var bad = fabricationCheck(outText, String(opts.context || ''));
      if (bad.length) {
        throw new Error('fabrication tripwire: ' + bad.join(', ') + ' not in context');
      }
      record({ verb: verb, read: opts.read, produced: outText.slice(0, 140) });
      return { ok: true, output: out };
    } catch (e) {
      return fallBack(e && e.message ? e.message : 'failed');
    }
  }

  var api = {
    PROVENANCE: PROVENANCE,
    isEnabled: isEnabled, setEnabled: setEnabled,
    run: run, chip: chip,
    entries: entries, record: record, undo: undo, onChange: onChange,
    fabricationCheck: fabricationCheck
  };

  global.Sahaay = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
