# KHATA · खाता — the ninety-second walkthrough

Open `index.html` directly from disk (`file://` works; no server, no build).
Every route below is a real hash URL you can paste. The in-product version of
this script, with live buttons, is at **`#/judge`**.

The demo clock is frozen at **08/09/2026** so the story is stable. All figures
are sample data.

---

## 0:00 — The door (`#/`)

Two front doors: **I run a business** and **I file for others**. Not two skins —
two information architectures over one data layer, with different navigation,
different density and different default routes.

Say: *"A kirana owner should never see a CA's screen. A CA should never be
onboarded."*

Point at the red panel at the bottom: two periods in this book closed
permanently last month; two more are inside the window, the nearest in three
days.

Click **Enter as a business owner**.

## 0:12 — The wall calendar (`#/calendar`) — the fingerprint

September 2026 on an office wall planner: punch holes, ledger rules, deadlines
written into the day boxes, today boxed on the 8th.

Point at the **red thread** pinned on the 11th and running off the page. That is
the day GSTR-1 for **August 2023** closes forever — three days from now. The
12th of the thread's other end is the 20th, when the 3B for the same period
closes.

Say: *"Left of the pin is history you can still fix. Right of it is money you
cannot get back. Nobody sends you a reminder on that day."*

## 0:25 — The same component as a matrix

Press the **Show as matrix** button (or flip to rail grammar in Fit — same
result, because the planner takes its mode from the grammar dial).

The planner redraws as obligations × days, and the thread becomes the vertical
red rule in the closing column. Same data, same component, different
arrangement.

## 0:35 — The Wall (`#/wall`)

Rows are returns, columns are tax periods, and the corner carries **the cost of
doing nothing today** — about ₹40,551 on this two-GSTIN book, growing ₹183 a
day. The paise move: interest accrues continuously, late fee steps at midnight.

Two things to do here:

1. Walk the grid with the **arrow keys**. `Home` / `End` run along a row,
   `Ctrl+Home` jumps to the first cell, `PageUp` / `PageDown` move five rows,
   `Enter` opens the period. One roving tabindex, so `Tab` leaves the grid
   instead of walking every cell.
2. Open **"How this number is built"**. Per-return workings — days late, rate per
   day, fee, cap flag, tax unpaid, interest, total — and underneath, the sample
   parameters with their evidence-ledger IDs. The arithmetic is real; the inputs
   are labelled placeholders.

Note the summary box *above* the grid: a screen-reader user gets an actionable
three-item ranking without traversing four hundred cells.

## 0:50 — The alarm (`#/timebar`)

"Closing next" first, with days remaining and, for each, **what is permanently
lost**: the ability to file, the credit tied to those purchases, a clean line in
the annual return. Then "Already closed", as a table, because that part is
history and history is a list.

Say: *"Every other GST failure is recoverable with money. This one is not."*

## 1:00 — One sentence, then the CA table (`#/itc`)

The shopkeeper sentence, first and largest:

> *"Sharma Traders billed you ₹42,000 in June but has not filed their return, so
> you cannot claim ₹7,560 yet."*

Press **Write the reminder for me** — a Hindi-Roman WhatsApp message with the
invoice number in it, and a second button that masks your own GSTIN before the
text exists. Nothing is sent; you copy it yourself.

Scroll to the twelve-row reconciliation: sortable, `Copy table as TSV`, seven
distinct reasons, and a column that says which of them are yours to fix today.
Same data, two densities, and neither hides a consequence the other shows.

## 1:15 — The consequential action (`#/file/24SAMPL0002F1Z4/2026-07`)

First tick **Simulate network failure on submit** in the prototype-controls
strip.

Then walk the nil return: confirm the period (with the cost of filing it today
stated), tick three declarations you are asked to *read* rather than habitually
tick, and then — before anything is sent — **the reference appears**:

> `KH · R3B · 202607 · 325D · BB23`

Say: *"That is the idempotency key. It exists before the request, so sending
twice cannot create two filings, and if everything downstream collapses the
citizen still holds a handle on the transaction."*

Press **Submit the nil return** and watch three states, not two:
`not-submitted` → **`uncertain`** (a designed screen: same reference, attempt
count, an auto-retry, a "stop waiting and keep the reference" escape, and
something useful to do meanwhile) → `confirmed`.

The receipt opens on its own. Show, in order:

- what happened,
- **what did NOT happen** — no tax paid, the late fee is *not* settled by this
  filing, nothing filed for any other period, and nothing sent to any government
  system,
- the chunked reference and the printed reference block (labelled honestly as a
  pattern, not a scannable code),
- what happens next and by when, who to chase if it does not appear,
- the hash-chained **proof of attempt**,
- **Share redacted** — GSTIN and business name masked *before* the text exists,
  because people screenshot receipts into family WhatsApp groups,
- **Show the 58 mm thermal version**, then print: A4 is graded, the thermal
  variant fits a cyber-café roll.

## 1:30 — The other door (`#/pro`)

Switch doors from the header. The layout becomes rail, the navigation changes,
and no onboarding appears — ever.

Forty client GSTINs, triaged by nearest permanent block and then by cost.
₹7.68 lakh accruing across the book at ₹5,086 a day. `Copy chase list` produces
tab-separated rows for a spreadsheet. `Queue the nil returns` queues them and
says plainly why a bulk button does not file: *a bulk button that files is a
bulk button that files the wrong thing.*

Press `g` then `w` for the full grid, `/` to search, `?` for the reviewer page.

---

## The three things to try if you have another minute

1. **Kill the agent layer** (Fit → Agent layer → Off, or the prototype strip).
   The deadline radar becomes a pointer to two ordinary screens, the invoice
   reader becomes manual entry, the field explanations and the drafted message
   disappear — and all five jobs still complete. Nothing was load-bearing.
2. **Flip the register** to `saral` and then `adhikarik` on `#/timebar`. The
   strings actually change: *"After three years, an old return cannot be filed at
   all"* becomes *"On expiry of three years from the due date, furnishing of the
   return is barred."* Legal terms are glossed in Devanagari, never translated.
3. **The failure states** (`#/fail`). Fifteen designed screens, each with what is
   true right now, an ordered fix, **what KHATA will refuse to do**, and who to
   chase. Start with `#/fail/timebarred`, then `#/fail/supplier`, then
   `#/fail/payment`.

## What to say at the end

*"The product is a calendar and a risk radar. The one number in the corner is the
argument for acting today; the red thread is the argument for acting this week.
Everything else — the grid, the reconciler, the receipt — exists to make those two
things actionable rather than merely alarming. And every figure on the screen is
marked sample, because this build did not fetch the portal, and a tax product that
guesses is worse than no product at all."*
