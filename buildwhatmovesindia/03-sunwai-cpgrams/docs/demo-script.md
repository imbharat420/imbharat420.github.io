# SUNWAI — the ninety-second walkthrough

Open `index.html` directly from disk (`file://` is fine — hash routing, no server, no
build). Everything below is also wired as live controls on **`#/judge`**, which is the
route to open if you are demoing this to someone else.

Sample data throughout. Dates are computed as offsets from *today*, so the clocks are
always correct relative to whenever you run it.

---

## 0:00 — 0:15 · Screen one is a gate, not a form

Land on **`#/`**.

> "The usual order is: file, wait thirty days, get told this was never the right forum,
> start again. That is a month spent on something answerable in thirty seconds."

Click **"That is mine"** on *"Do you want information, records or copies?"*
→ **`#/elsewhere/rti`**.

Point at four things on the redirect: the named forum, **what to bring** as a checklist,
the clock for *that* forum, and the section headed **"If you already filed it here"**
which separates what is recoverable (documents, the reference, the fee) from what is not
(the days). Then the edge case at the bottom: *"what action was taken on grievance X" is
an RTI question* — the one legitimate crossover, stated rather than hidden.

Optional, five seconds: type `bijli ka bill galat hai` into the router box on the gate and
press **Find the door**. Devanagari and Roman land on the same task; the alias table is
hand-written, and when it misses it says so instead of guessing.

## 0:15 — 0:35 · The case file, and the clock

Go to **`#/cases/C-418`**.

This is the fingerprint. Stamped cover sheet, a date stamp on every event, the timeline
down the margin, and status as a **rubber stamp** — `Disposed`, rotated, not a pill. The
punch-holes are drawn in CSS. Under the cover, one dot blinks and a live counter runs:
*the clock ticks, nothing else moves.*

Scroll to **The Ladder**. Four rungs. Rung 1 done, rung 2 done (a reminder was sent, and
the copy says plainly that it did not move the clock), **rung 3 is yours** with 21 days
on it, rung 4 not open yet. Every rung states *what it can do* and *what it cannot* —
"can direct action; cannot award compensation or punish anyone."

Then look at **`#/cases/C-701`**, the transferred one. Two due dates, side by side,
because practice differs on whether a transfer restarts the window and the product
refuses to invent a rule. It tells you which one to quote.

## 0:35 — 0:55 · The Disposal Decoder

**`#/cases/C-418/decode`** — the most important screen in the product.

The remark in a mono box, then each phrase taken apart:

- *"has been examined"* → somebody read it.
- *"forwarded to the concerned office"* → the file moved. No office, no date, no action.
- *"may approach the concerned office"* → you are being sent to do the chasing.
- *"is disposed of"* → their pending count went down by one. Your situation is unchanged.

Then **three real options priced in time** — appeal (20 minutes, 21 days left), fresh
grievance on the closure (15 minutes, new clock), information request (₹10, 30 days,
produces paper not redress) — plus the fourth nobody writes down: *stop here, and print
the file first.*

Finish on the trap: **a satisfaction rating is not an appeal.** It is deliberately absent
from the ladder.

## 0:55 — 1:10 · Patra shows a diff, never a rewrite

**`#/file`** → press **Check my draft** on the deliberately messy pre-filled paragraph.

Six findings, each independently **Accept** / **Reject** by keyboard. Note what the
insertions are: `[date this happened — DD/MM/YYYY]`, `[the one thing you want done]`.
**Bracketed blanks, not guesses.** It flags the accusation ("useless", "deliberately") and
offers to replace it with an observable fact — your sentence stays visible unless you
accept. It spots two unrelated issues bundled in and offers to split them out.

Then the **fact guard**: *numbers, dates and amounts added to your text that you did not
write: 0.* That is a computed count, not a promise. Press **Reject all** and the composed
text is your own words, character for character.

## 1:10 — 1:30 · Three-state truth, and the receipt

On the **Prototype controls** strip at the bottom of any screen, set
**Network → "drops mid-submit, then confirms"**. Go to **`#/file/review`**.

The reference and the idempotency key are **already there, before you submit** — that is
the point. Press **Submit**:

- **not-submitted** → *"Nothing has left this device. No clock has started."*
- **uncertain** → a designed screen, not an error. Attempt 1 of 3, same key, what to do
  meanwhile, and the reference to write down.
- **confirmed** → after the automatic retry, with the copy explaining that no duplicate
  could have been created because the key never changed.

Open **`#/receipt/SUNWAI%2FE%2F2026%2F00418`**. Read the black-bordered **"What did NOT
happen"** box — *nobody has read it yet; registration is not examination.* Then the
chunked read-aloud form of the reference, the proof-of-attempt checksum chain, **Print
(A4)**, the **58 mm thermal** variant, and **Share redacted** (name, mobile, PAN and email
masked; the reference kept, because it is the only part anyone needs).

---

## Three things to flip while you are there

1. **Fit → Layout → rail**, then reopen `#/cases`. Same data, dense table, one screen,
   keyboard shortcuts (`g` gate, `n` new, `c` cases, `j` judge). Then **path**: one case
   at a time, big targets. Nothing typed is lost across a switch.
2. **Fit → Language register → saral**, then **adhikarik**, on a case file. The status
   line, the rung names and every "what it can do" sentence change. Legal terms are never
   translated — they are glossed, in the script you chose (देवनागरी / Roman / both).
3. **Prototype controls → Assistance layer: off.** The router box becomes a browsable
   subject list; the draft check becomes the same six-point checklist as text; the
   deadline radar becomes a plain dates table; read-aloud prints its three sentences. Every
   job still completes.

## Failure states

`#/judge` indexes nine, each a designed screen: transferred · closed with one line ·
wrong forum after filing · attachment rejected · appeal window passed · never responded ·
network died mid-submit · signed out with unsaved work · duplicate submission. None is a
toast.

## The honest bit

`#/judge` also carries the "what we did not solve" list and a steps-and-seconds table
marked as a **reconstruction, not a measurement** — no timed baseline against the live
portal was run for this build. Read `research/evidence.md` before believing any figure:
every row in it is `ASSUMED` tier, which is why every figure in the interface is marked
as sample data.
