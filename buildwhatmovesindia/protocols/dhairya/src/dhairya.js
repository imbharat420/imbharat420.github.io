/*
 * dhairya v1 — reference implementation.
 * Three-state truth, idempotent submission, visible backoff.
 * Browser global: Dhairya. Node (tests): module.exports. Zero dependencies.
 * States: not-submitted → uncertain → confirmed. confirmed is terminal.
 */
(function (global) {
  'use strict';

  var STATES = ['not-submitted', 'uncertain', 'confirmed'];
  var BACKOFF_MS = [2000, 5000, 10000, 30000];

  function nowISO() { return new Date().toISOString(); }

  /*
   * A submission cannot exist without its reference (see pramaan):
   * the idempotency key is generated client-side, before any request,
   * and shown to the user first. That ordering is the whole point.
   */
  function createSubmission(opts) {
    opts = opts || {};
    if (!opts.reference || typeof opts.reference !== 'string') {
      throw new Error('dhairya: create the reference BEFORE the submission (Pramaan.makeReference), then pass it here.');
    }

    var state = 'not-submitted';
    var attempts = 0;
    var inFlight = false;
    var history = [{ at: nowISO(), state: state }];
    var listeners = [];

    function notify(note) {
      for (var i = 0; i < listeners.length; i++) {
        try { listeners[i](snapshot(), note); } catch (e) { /* never block state */ }
      }
    }

    function to(next, note) {
      /* One-way street. confirmed is terminal; uncertain never goes back. */
      if (state === 'confirmed') return;
      if (state === 'uncertain' && next === 'not-submitted') return;
      state = next;
      history.push({ at: nowISO(), state: next, note: note || '' });
      notify(note);
    }

    function snapshot() {
      return {
        reference: opts.reference,
        state: state,
        attempts: attempts,
        nextRetryMs: nextRetryMs(),
        history: history.slice()
      };
    }

    function nextRetryMs() {
      if (state !== 'uncertain') return null;
      return BACKOFF_MS[Math.min(attempts, BACKOFF_MS.length) - 1] || BACKOFF_MS[BACKOFF_MS.length - 1];
    }

    /*
     * submit(transport, payload): moves to uncertain immediately (it left,
     * or tried to leave, the device). Only an explicit ok from the
     * transport confirms. Errors keep it uncertain with a retry note.
     * Idempotent: confirmed submissions and in-flight attempts are no-ops.
     */
    function submit(transport, payload) {
      if (state === 'confirmed' || inFlight) return snapshot();
      if (typeof transport !== 'function') {
        throw new Error('dhairya: submit needs a transport(payload, cb) function.');
      }
      attempts += 1;
      inFlight = true;
      to('uncertain', 'attempt ' + attempts + ' sent, awaiting reply');
      transport({ reference: opts.reference, payload: payload }, function (err, ok) {
        inFlight = false;
        if (!err && ok) {
          to('confirmed', 'explicit confirmation received');
        } else {
          /* stay uncertain — never invent an outcome */
          history.push({ at: nowISO(), state: state, note: 'no reply (attempt ' + attempts + ')' });
          notify('no reply');
        }
      });
      return snapshot();
    }

    /* Confirmation only ever follows an attempt. Redirects prove nothing. */
    function confirm() {
      if (state === 'not-submitted') {
        throw new Error('dhairya: cannot confirm before anything was sent.');
      }
      to('confirmed', 'explicit confirmation received');
      return snapshot();
    }

    return {
      submit: submit,
      confirm: confirm,
      state: function () { return state; },
      attempts: function () { return attempts; },
      nextRetryMs: nextRetryMs,
      history: function () { return history.slice(); },
      reference: function () { return opts.reference; },
      onChange: function (cb) {
        listeners.push(cb);
        return function () {
          var i = listeners.indexOf(cb);
          if (i !== -1) listeners.splice(i, 1);
        };
      }
    };
  }

  /*
   * Demo transport for the "Prototype controls" strip.
   * controls = { failNext: false, latencyMs: 800 }
   * While controls.failNext is true, every attempt times out — the
   * reviewer watches the uncertain state, then flips the toggle back.
   */
  function makeDemoTransport(controls) {
    controls = controls || {};
    return function transport(req, cb) {
      var latency = typeof controls.latencyMs === 'number' ? controls.latencyMs : 800;
      var t = global.setTimeout || setTimeout;
      t(function () {
        if (controls.failNext) cb(new Error('network lost mid-submit (simulated)'), null);
        else cb(null, { ok: true, reference: req.reference });
      }, latency);
    };
  }

  /*
   * Announce a status politely. System messages never shout:
   * exclamation marks become full stops here, by construction.
   */
  function announce(el, message) {
    if (!el) return '';
    var text = String(message == null ? '' : message).replace(/!+/g, '.');
    if (!el.getAttribute('aria-live')) el.setAttribute('aria-live', 'polite');
    el.textContent = text;
    return text;
  }

  var api = {
    STATES: STATES,
    BACKOFF_MS: BACKOFF_MS.slice(),
    createSubmission: createSubmission,
    makeDemoTransport: makeDemoTransport,
    announce: announce
  };

  global.Dhairya = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
