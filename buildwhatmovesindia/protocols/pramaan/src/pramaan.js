/*
 * pramaan v1 — reference implementation.
 * Receipts, references, redaction. Browser global: Pramaan.
 * Node (tests): module.exports. Zero dependencies. No network.
 * The reference is generated BEFORE submit — it is the idempotency key.
 */
(function (global) {
  'use strict';

  /* Unambiguous alphabet: no 0/O, 1/I/L, 5/S, 8/B — survives being read
     aloud over a bad phone line and rewritten by hand. */
  var ALPHABET = 'ACDEFGHJKMNPQRTUVWXYZ234679';

  function randomInts(n) {
    var out = new Array(n), i;
    var c = global.crypto;
    if (c && c.getRandomValues) {
      var buf = new Uint32Array(n);
      c.getRandomValues(buf);
      for (i = 0; i < n; i++) out[i] = buf[i];
    } else {
      for (i = 0; i < n; i++) out[i] = Math.floor(Math.random() * 4294967296);
    }
    return out;
  }

  /*
   * makeReference('SETU') → "SETU-7FQK-9MWD-42CV"
   * Generate client-side, before any submit attempt, and show it to the
   * user immediately. Sample data in this prototype — never a real handle.
   */
  function makeReference(prefix, groups, groupLen) {
    groups = groups || 3;
    groupLen = groupLen || 4;
    var ints = randomInts(groups * groupLen);
    var parts = [];
    for (var g = 0; g < groups; g++) {
      var chunk = '';
      for (var k = 0; k < groupLen; k++) {
        chunk += ALPHABET[ints[g * groupLen + k] % ALPHABET.length];
      }
      parts.push(chunk);
    }
    return (prefix ? String(prefix).toUpperCase() + '-' : '') + parts.join('-');
  }

  /* "7FQK-9MWD" → "7 F Q K, 9 M W D" — spaced for reading aloud. */
  function chunkForSpeech(ref) {
    return String(ref).split('-').map(function (g) {
      return g.split('').join(' ');
    }).join(', ');
  }

  function istStamp(date) {
    var d = date instanceof Date ? date : new Date();
    /* Force IST (+05:30) regardless of device timezone. */
    var utcMs = d.getTime() + d.getTimezoneOffset() * 60000;
    var ist = new Date(utcMs + 330 * 60000);
    function p2(n) { return (n < 10 ? '0' : '') + n; }
    return p2(ist.getDate()) + '/' + p2(ist.getMonth() + 1) + '/' + ist.getFullYear() +
      ', ' + p2(ist.getHours()) + ':' + p2(ist.getMinutes()) + ' IST';
  }

  /*
   * Structural validation: a receipt without "what did NOT happen" cannot
   * be constructed. Throws early, in development, not in front of a user.
   */
  function makeReceipt(fields) {
    fields = fields || {};
    ['happened', 'notHappened', 'reference'].forEach(function (k) {
      if (!fields[k] || typeof fields[k] !== 'string') {
        throw new Error('pramaan: receipt is missing required field "' + k + '"');
      }
    });
    return {
      reference: fields.reference,
      happened: fields.happened,
      notHappened: fields.notHappened,
      next: Array.isArray(fields.next) ? fields.next : [],
      escalate: fields.escalate || null,
      issuedAt: fields.issuedAt || istStamp(),
      sample: true
    };
  }

  /*
   * Mask personal identifiers in a text block. Applied by default before
   * anything becomes shareable. Keeps just enough to recognise your own.
   */
  function redact(text) {
    return String(text == null ? '' : text)
      /* PAN: ABCDE1234F → mask, keep last 2 */
      .replace(/\b[A-Z]{5}\d{4}[A-Z]\b/g, function (m) { return '••••••••' + m.slice(-2); })
      /* 12-digit Aadhaar-like (also spaced/hyphenated 4-4-4): keep last 4 */
      .replace(/\b(\d{4})[\s-]?(\d{4})[\s-]?(\d{4})\b/g, 'XXXX XXXX $3')
      /* Indian mobile: keep last 4 */
      .replace(/\b[6-9]\d{9}\b/g, function (m) { return 'XXXXXX' + m.slice(-4); })
      /* email: keep first char and domain */
      .replace(/\b([^\s@])[^\s@]*@([^\s@]+\.[^\s@]+)\b/g, '$1…@$2');
  }

  /*
   * Shareable plain-text block. Redacted by default; pass
   * { redacted:false } only from an explicit "include personal details"
   * control that explains the risk.
   */
  function renderText(receipt, opts) {
    opts = opts || {};
    var lines = [];
    lines.push(receipt.happened);
    lines.push('NOT done: ' + receipt.notHappened);
    lines.push('Reference (quote this): ' + receipt.reference);
    (receipt.next || []).forEach(function (n) {
      lines.push('Next: ' + n.what + (n.by ? ' — by ' + n.by : '') + (n.sample !== false ? ' [sample]' : ''));
    });
    if (receipt.escalate) {
      lines.push('If nothing by ' + (receipt.escalate.after || 'the date above') + ': ' +
        receipt.escalate.who + ' — ' + receipt.escalate.how);
    }
    lines.push('Issued ' + receipt.issuedAt + ' · Independent UX prototype · sample data · nothing was submitted to any official system.');
    var text = lines.join('\n');
    return opts.redacted === false ? text : redact(text);
  }

  var api = {
    ALPHABET: ALPHABET,
    makeReference: makeReference, chunkForSpeech: chunkForSpeech,
    istStamp: istStamp, makeReceipt: makeReceipt,
    redact: redact, renderText: renderText
  };

  global.Pramaan = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
