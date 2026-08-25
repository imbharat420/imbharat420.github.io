/*
 * darpan v1 — reference implementation.
 * In-page structural self-audit. Browser global: Darpan.
 * Node (tests): module.exports (audit needs a DOM; the data shapes do not).
 * Read-only: auditing never mutates product state, drafts, or the profile.
 */
(function (global) {
  'use strict';

  var PROVENANCE_TEXT = 'Independent UX prototype. Not affiliated with, endorsed by, or connected to any government body. No data is submitted to any official system.';

  function squash(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  function firstElementOfBody(doc) {
    var el = doc.body && doc.body.firstElementChild;
    /* skip elements that render nothing */
    while (el && /^(script|style|template|link|meta)$/i.test(el.tagName)) {
      el = el.nextElementSibling;
    }
    return el || null;
  }

  var CHECKS = [
    {
      id: 'provenance-banner',
      what: 'Provenance banner is the first element in <body>, role="note", exact contract text',
      run: function (doc) {
        var el = firstElementOfBody(doc);
        if (!el) return { pass: false, detail: 'Body has no elements. Add the banner as the first element.' };
        if (el.getAttribute('role') !== 'note') {
          return { pass: false, detail: 'First body element lacks role="note" — the banner must come before everything else.' };
        }
        if (squash(el.textContent).indexOf(PROVENANCE_TEXT) === -1) {
          return { pass: false, detail: 'Banner text differs from the contract sentence. Copy it exactly from CONVENTIONS.md §3.' };
        }
        return { pass: true, detail: 'Present, first, exact.' };
      }
    },
    {
      id: 'single-h1',
      what: 'Exactly one visible <h1> on the current view',
      run: function (doc) {
        var visible = [];
        var all = doc.querySelectorAll('h1');
        for (var i = 0; i < all.length; i++) {
          var el = all[i], hidden = false, node = el;
          while (node && node !== doc.body) {
            if (node.hidden || (node.getAttribute && node.getAttribute('aria-hidden') === 'true')) { hidden = true; break; }
            node = node.parentElement;
          }
          if (!hidden) visible.push(el);
        }
        if (visible.length === 1) return { pass: true, detail: 'One visible h1.' };
        return { pass: false, detail: visible.length + ' visible h1 elements — a view shows exactly one; hide the others with hidden.' };
      }
    },
    {
      id: 'skip-link',
      what: 'Skip link to <main> exists',
      run: function (doc) {
        var main = doc.querySelector('main');
        var links = doc.querySelectorAll('a[href^="#"]');
        for (var i = 0; i < links.length; i++) {
          var id = links[i].getAttribute('href').slice(1);
          if (!id || !main) continue;
          var target = doc.getElementById(id);
          if (main.id === id || (target && main.contains(target))) {
            return { pass: true, detail: 'Skip link found.' };
          }
        }
        return { pass: false, detail: 'No skip link targeting <main>. Add one as the first focusable element.' };
      }
    },
    {
      id: 'landmarks',
      what: '<main> and <footer> landmarks exist',
      run: function (doc) {
        var ok = !!doc.querySelector('main') && !!doc.querySelector('footer');
        if (ok) return { pass: true, detail: 'Both present.' };
        return { pass: false, detail: 'Missing <main> or <footer>. Landmarks are the floor, not decoration.' };
      }
    },
    {
      id: 'sample-marked',
      what: 'Sample-data treatment present and legended',
      run: function (doc) {
        var marked = doc.querySelector('[data-sample="true"], .sample');
        if (!marked) return { pass: false, detail: 'No [data-sample="true"] or .sample elements. Every figure must carry the treatment.' };
        var text = squash(doc.body.textContent).toLowerCase();
        if (text.indexOf('sample data') !== -1) return { pass: true, detail: 'Marked elements and a legend found.' };
        return { pass: false, detail: 'Marked elements exist but no visible "sample data" legend near the top.' };
      }
    },
    {
      id: 'nagrik-applied',
      what: 'nagrik.v1 applied: data-grammar and --text-scale on <html>',
      run: function (doc) {
        var root = doc.documentElement;
        var g = root.getAttribute('data-grammar');
        var scale = root.style.getPropertyValue('--text-scale');
        if (!g) return { pass: false, detail: 'No data-grammar on <html>. Call Nagrik.apply(Nagrik.load()) before first paint.' };
        if (!scale) return { pass: false, detail: 'No --text-scale custom property on <html>.' };
        return { pass: true, detail: 'grammar=' + g + ', scale=' + scale + '.' };
      }
    },
    {
      id: 'fit-control',
      what: 'Header Fit control exists',
      run: function (doc) {
        var btns = doc.querySelectorAll('header button, [role="banner"] button');
        for (var i = 0; i < btns.length; i++) {
          var name = squash(btns[i].textContent) + ' ' + (btns[i].getAttribute('aria-label') || '');
          if (/\bfit\b/i.test(name)) return { pass: true, detail: 'Found.' };
        }
        return { pass: false, detail: 'No header button labelled "Fit". The passport needs its door.' };
      }
    },
    {
      id: 'judge-route',
      what: 'A link to #/judge is reachable',
      run: function (doc) {
        if (doc.querySelector('a[href="#/judge"]')) return { pass: true, detail: 'Found.' };
        return { pass: false, detail: 'No link to #/judge. Reviewers need the walkthrough one click away.' };
      }
    },
    {
      id: 'footer-honesty',
      what: 'Footer: hub link, provenance line, sample-data line, "what this prototype fakes"',
      run: function (doc) {
        var f = doc.querySelector('footer');
        if (!f) return { pass: false, detail: 'No footer.' };
        var text = squash(f.textContent).toLowerCase();
        var missing = [];
        if (!f.querySelector('a[href*="../index.html"], a[href="../"]')) missing.push('hub link (../index.html)');
        if (text.indexOf('independent ux prototype') === -1) missing.push('provenance sentence');
        if (text.indexOf('sample data') === -1) missing.push('"sample data" line');
        if (!f.querySelector('details')) missing.push('<details> "what this prototype fakes"');
        if (missing.length === 0) return { pass: true, detail: 'All four present.' };
        return { pass: false, detail: 'Missing: ' + missing.join('; ') + '.' };
      }
    },
    {
      id: 'calm-status',
      what: 'No exclamation marks inside live regions right now',
      run: function (doc) {
        var live = doc.querySelectorAll('[role="status"], [role="alert"], [aria-live="polite"], [aria-live="assertive"]');
        for (var i = 0; i < live.length; i++) {
          if ((live[i].textContent || '').indexOf('!') !== -1) {
            return { pass: false, detail: 'A live region currently contains an exclamation mark. System messages never shout.' };
          }
        }
        return { pass: true, detail: live.length + ' live region(s), all calm.' };
      }
    }
  ];

  /* Run every check. Never throws; a broken check reports itself. */
  function audit(doc) {
    doc = doc || global.document;
    var results = [];
    for (var i = 0; i < CHECKS.length; i++) {
      var c = CHECKS[i], r;
      try { r = c.run(doc); }
      catch (e) { r = { pass: false, detail: 'Check crashed: ' + (e && e.message) }; }
      results.push({ id: c.id, what: c.what, pass: !!r.pass, detail: r.detail || '' });
    }
    return results;
  }

  /* Text + shape, never colour alone. The product styles the classes. */
  function renderPanel(results, mount, doc) {
    doc = doc || global.document;
    var table = doc.createElement('table');
    table.className = 'darpan-panel';
    var passing = 0;
    for (var j = 0; j < results.length; j++) if (results[j].pass) passing++;
    var caption = doc.createElement('caption');
    caption.textContent = 'Self-audit — ' + passing + ' of ' + results.length + ' checks passing';
    table.appendChild(caption);
    for (var i = 0; i < results.length; i++) {
      var r = results[i];
      var tr = doc.createElement('tr');
      tr.className = r.pass ? 'darpan-pass' : 'darpan-fail';
      var verdict = doc.createElement('th');
      verdict.setAttribute('scope', 'row');
      verdict.textContent = r.pass ? '✓ pass' : '✗ fail';
      var what = doc.createElement('td');
      what.textContent = r.what;
      var detail = doc.createElement('td');
      detail.textContent = r.detail;
      tr.appendChild(verdict);
      tr.appendChild(what);
      tr.appendChild(detail);
      table.appendChild(tr);
    }
    if (mount && mount.appendChild) mount.appendChild(table);
    return table;
  }

  var api = {
    PROVENANCE_TEXT: PROVENANCE_TEXT,
    CHECKS: CHECKS,
    audit: audit,
    renderPanel: renderPanel
  };

  global.Darpan = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
