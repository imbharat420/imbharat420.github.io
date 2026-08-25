# YATRA · यात्रा — the ninety-second walkthrough

Open `01-yatra-irctc/index.html` (file:// is fine — no server, no build). The in-page version
of this script lives at **`#/judge`**, with the toggles beside it.

The demo clock is frozen at **22/08/2026, 09:41 IST** so every screenshot agrees with this
script. Every figure on every screen is sample data.

---

## 0:00 — 0:10 · The claim

> "IRCTC redesigns always redesign the search form. The search form is not the problem. The
> problem is the three days of waitlist anxiety and the ten-second Tatkal sprint. So the object
> here is the **journey**, not the train."

Point at the header: provenance line first, then the board, then the chart. No hero.

## 0:10 — 0:25 · The fingerprint: availability as a station chart

Go to **Find a journey** (`#/journey`, or press `g` then `j`).

- Availability is set like the reservation chart on a coach door: condensed caps, tabular
  figures, rule and column, signal colours used functionally.
- Click any cell, then press **arrow keys**. It is a real ARIA grid: one tab stop for the whole
  chart, `Home`/`End`, `Enter` to choose. Every cell announces train, class, status and fare,
  each marked sample.
- Point at the **flex-day strip** above it: "we can flex a day" is part of the question, so it
  is answered beside the chart, not in a separate search.

## 0:25 — 0:40 · The honest probability

Press **Enter** on the **3A** cell of **S1001 Ganga Setu Exp** (a waitlist).

- The **Confirmation Outlook** appears: a percentage, a band, and the phrase "About 4 in 5
  confirm".
- Open **"The six inputs, and the arithmetic"**. Waitlist position, days to departure, class,
  quota, route pressure, daily clearance — then the actual formula, printed.
- Read the chip aloud: **Draft — verify before use**, and the sentence "not railway data, and
  not a guarantee." It cannot render without them; the judge route tests that.

## 0:40 — 0:55 · An Indian family, and the plan before the panic

Press **Book this journey — choose passengers**.

- Six saved passengers: two over 60 (senior concession + lower berth), a **single-name**
  passenger, an **initial-before-name** passenger, and a **4-year-old with no berth** and an
  explicit opt-in to pay for one.
- One passenger's **ID name does not match** the ticket name. It is flagged here and again at
  review — before booking, not on the platform.
- Press **Review and confirm**. Two things to point at:
  1. the **contingency plan**, written now: what the refund will be, which two trains still
     have room on this date, when the final list is prepared, who to call with which reference;
  2. the **reference** — `YTR-…` — generated in the browser **before anything is sent**. That
     is the idempotency key, and it is why a duplicate booking is not structurally possible.

## 0:55 — 1:15 · The state nobody designs: uncertain

In the **Prototype controls** strip, tick **Simulate network failure on submit**. Then
**Go to the payment step**, tick the consent line, and press **Pay … and book**.

- State goes **not submitted → uncertain**. Not "failed".
- Watch the attempt log fill with **visible backoff** and a local **hash chain**.
- Read the copy: *"Do not book again — your reference protects you from a second charge."*
- After the third check, the **Find my money** decision appears: wait, do not retry, claim
  after the window, quote this reference. Turn the agent layer off in the controls and the same
  content becomes a five-step manual checklist.
- Untick the toggle, press **Check now** — the same reference resolves to **confirmed**, and the
  receipt opens. Confirmation came from a verification step, never from a redirect.

## 1:15 — 1:25 · Proof you can hold

On the receipt:

- **What happened** and, explicitly, **what did NOT happen**.
- The reference, chunked for reading aloud over a phone.
- **Print on A4** and **Print on a 58 mm roll** (cyber-café till roll) — try the on-screen
  58 mm toggle.
- **Share redacted** — names masked, ages masked, the middle of the PNR masked, before the text
  block exists. People screenshot tickets into family groups; if you do not design the
  redaction, they send their Aadhaar.

## 1:25 — 1:35 · The sprint, rehearsed

Go to **Tatkal rehearsal** (`g` then `t`). Tick **Tatkal window opens in 20 s** in the
prototype controls.

- Press **Start the dry run**, then keys **1 2 3 4** as they are called.
- Read the feedback: total time, per-step splits, and which step cost you the ticket.
- "Tatkal is not lost by typing. It is lost by reading a screen for the first time under a
  clock. So we move the reading to 9:55, when it is free."

## 1:35 — 1:50 · One preference, ten products

Open **Fit** in the header.

- Flip **Layout** to `card`, then `path`. Same data, same routes, same components — the chart
  becomes a stacked comparison, and `path` asks one question at a time with plain-language
  trade-offs ("fastest / cheapest / most likely to confirm").
- Flip **Register** to `saral`, then `adhikarik`, and watch the status sentence change from
  *"18 people are ahead of you"* to *"WL 18 — waiting list position 18. Confirmation subject to
  cancellations up to chart preparation."*
- Push **Text size** to 1.6×. Nothing you typed is lost; your place on the page is kept.
- Copy the JSON under **Carry this profile** and paste it into any sibling SETU-10 prototype:
  the key is `nagrik.v1` and all ten read it.

## 1:50 — 2:00 · The honest part

Go to **`#/judge`**.

- **Component contracts, checked now** — eight checks that run in the browser in front of you,
  including "every rupee figure carries the sample treatment" and "the reference is generated
  once, before any submit".
- **32 designed failure screens**, six of them bespoke to railways: money debited with no
  ticket, Tatkal window missed by seconds, waitlist not cleared at chart preparation, train
  cancelled, boarding station different from origin, ID name mismatch.
- **What we did not solve** — no live data anywhere, booking needs JavaScript, drafts in
  localStorage rather than encrypted IndexedDB, the outlook is a toy, no Bhashini, no recorded
  screen-reader run, no QR profile transfer, no assist mode.

Close with the evidence ledger: **every row is ASSUMED, and the interface says so on every
figure.**
