/*
 * bhasha v1 — reference implementation.
 * Registers, glossing, Indian number and date formatting.
 * Browser global: Bhasha. Node (tests): module.exports. Zero dependencies.
 * Rule of rules: never translate a legal term — gloss it.
 */
(function (global) {
  'use strict';

  var REGISTERS = ['saral', 'standard', 'adhikarik'];
  var strings = {};

  /* Merge a string table: { key: { saral, standard, adhikarik } } */
  function register(table) {
    for (var k in table) {
      if (Object.prototype.hasOwnProperty.call(table, k)) strings[k] = table[k];
    }
  }

  /* Look up a key in a register. Falls back visibly: standard, then any
     register, then the key itself — never an empty node. */
  function t(key, reg) {
    var row = strings[key];
    if (!row) return key;
    return row[reg] || row.standard || row.saral || row.adhikarik || key;
  }

  /*
   * Swap the text of every [data-i18n] node in place. Text only — the
   * node, its attributes and its siblings are untouched, so focus,
   * scroll and draft state survive the switch.
   */
  function applyRegister(reg, root) {
    if (REGISTERS.indexOf(reg) === -1) reg = 'standard';
    root = root || (global.document && global.document.body);
    if (!root || !root.querySelectorAll) return;
    var nodes = root.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = t(nodes[i].getAttribute('data-i18n'), reg);
    }
  }

  /*
   * gloss('Provident Fund', 'आपकी नौकरी से जमा हुआ पैसा', 'hi')
   * → <span>Provident Fund <span lang="hi" class="gloss">(…)</span></span>
   * The official term stays verbatim; the explanation sits beside it,
   * correctly language-tagged for screen readers.
   */
  function gloss(term, glossText, lang, doc) {
    doc = doc || global.document;
    var wrap = doc.createElement('span');
    wrap.appendChild(doc.createTextNode(term + ' '));
    var g = doc.createElement('span');
    g.setAttribute('lang', lang || 'hi');
    g.className = 'gloss';
    g.textContent = '(' + glossText + ')';
    wrap.appendChild(g);
    return wrap;
  }

  /* ₹12,34,567 — Indian grouping. Pair with tabular-nums in CSS. */
  var inrFormatter = null;
  function formatINR(amount) {
    try {
      if (!inrFormatter) {
        inrFormatter = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });
      }
      return '₹' + inrFormatter.format(amount);
    } catch (e) {
      return '₹' + String(amount);
    }
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  /* DD/MM/YYYY, always. */
  function formatDate(d) {
    d = d instanceof Date ? d : new Date(d);
    if (isNaN(d.getTime())) return '';
    return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear();
  }

  /*
   * Tolerant DD/MM/YYYY parsing: 1/1/2026, 01-01-2026, 01.01.2026.
   * Returns a Date or null. Two-digit years read as 20xx.
   * Rejects impossible dates (32/01, 29/02 outside leap years).
   */
  function parseDate(text) {
    var m = /^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/.exec(String(text == null ? '' : text).trim());
    if (!m) return null;
    var day = Number(m[1]), month = Number(m[2]), year = Number(m[3]);
    if (year < 100) year += 2000;
    var d = new Date(year, month - 1, day);
    return (d.getDate() === day && d.getMonth() === month - 1 && d.getFullYear() === year) ? d : null;
  }

  var api = {
    REGISTERS: REGISTERS,
    register: register, t: t, applyRegister: applyRegister, gloss: gloss,
    formatINR: formatINR, formatDate: formatDate, parseDate: parseDate
  };

  global.Bhasha = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
