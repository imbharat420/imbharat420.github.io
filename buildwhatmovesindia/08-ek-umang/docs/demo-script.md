# Demo script — EK · एक

Ninety seconds, spoken aloud, from a cold open of `index.html`. The same walkthrough
is built into the product at `#/judge`, with a button beside every step.

Before you start: if you have used this prototype before, open the
**Prototype controls** strip at the bottom right and press **Wipe local data** so
the seeded sample state is back.

---

### 0:00 — the home page (10s)

> "This is a government service product. That is the whole home page."

One input. Three recents. One line to life events. Say nothing else and let the
emptiness land for two seconds. Then:

> "No tiles, no departments, no counters. There is a test in this build that fails
> if a fourth block ever appears on this page."

### 0:10 — the input takes a sentence, not a category (15s)

Type `pf paisa`.

> "Three tasks come back. Not EPFO — *check your PF balance*. Tasks, never
> departments."

Point at the confidence bar and the word `computed`:

> "That number is measured in the browser, not a sample figure. Everything
> sample-marked has a dotted underline and a sample tag."

Back to the input with `/`. Type `गाड़ी का चालान` — or tap the example.

> "Devanagari. Same result. Now the misspelling —"

Type `bacche ka birth certificat`.

> "Roman, code-mixed, misspelled, still lands. Three hundred and fifty-nine aliases
> written by hand, and the recall number is published in the README and measurable
> on the reviewer page."

### 0:25 — too many matches is also a failure (10s)

Type `certificate` alone.

> "One generic word. A portal would give you forty tiles. This asks one question
> with four buttons."

### 0:35 — life events, and the bereavement bundle (20s)

Open **Life events** → **My father passed away**.

> "Eleven steps across seven authorities, in the order the offices ask for them.
> Step seven cannot start until steps one and two are done, and it says so, and it
> says why the revenue office will ask for both."

Scroll to step 10.

> "This one is the reason I would show you this product at all. Aadhaar. There is
> no public route to close an Aadhaar number after a death. Every other product
> would leave the step out, and leave a grieving person hunting for a door that
> isn't there. So the step is listed, and its action is *there is nothing to file*."

Point at the top of the page.

> "No progress bar, no percentage, no encouragement. A copy lint in the build
> checks that vocabulary is absent from this bundle. And *save and come away* is a
> button, because a month later is a normal time to come back."

Optional, five seconds: press **Print this checklist** and show the A4 preview with
the document lists expanded. People take these to offices.

### 0:55 — the handoff contract (15s)

From the bundle, open step 4, *claim the provident fund*. Note that its button reads
**see what it needs anyway** rather than *open the handoff*, because step 1 is not
marked done — that is the gating, not a broken button. Press it.

> "EK owns nothing, and says so in the first line. Four things before you leave:
> where you are going — named. What to carry — before you leave the house. What to
> bring back — the part everybody loses. And a receipt of the handoff."

Point at the reference.

> "Generated on this device *before* anything is written, so it is also the
> idempotency key. Tap twice and you cannot create two records."

If the task has a SETU-10 sibling, point at that line:

> "And because this is the tenth product in a set of ten, that handoff is real —
> it opens the EPFO prototype in the same repository."

### 1:10 — three-state truth (15s)

Open the **Prototype controls** strip, tick **Simulate network failure**, then press
**Record this handoff**.

> "Not recorded, then uncertain, then recorded. The middle state is a designed
> screen, not a toast: it retries on its own with a widening gap, tells you the
> reference to quote to a human meanwhile, and does not ask you to sit and watch."

Let it resolve, then **Open the receipt**.

> "What happened. What did *not* happen — nothing was filed, nothing was paid, EK
> did not contact anybody. What next and by when. Who to chase. A local proof
> chain. Print it on A4 or switch to the fifty-eight millimetre thermal view for a
> cyber café. And *share, redacted* masks the name and the long digit runs, because
> people screenshot receipts into family groups."

### 1:25 — the toggles, live (5s)

Open **Fit** in the header.

> "Layout, text size, contrast, language, script, register. Register actually swaps
> strings — watch." Switch to **Adhikarik**, then to **हिन्दी**.

> "It is stored under `nagrik.v1`, which all ten products read. Set it here, open
> any of the other nine, and they are already reshaped."

Then flip **Assist layer → Off**.

> "That kills the matcher and the spoken summary. Results become a plain index,
> every task is still reachable, job one still completes. Nothing else changes."

---

## If you have thirty extra seconds

- `#/judge` → **Run the structural tests**: nine tests, in the browser, including
  the handoff-completeness check across all thirty-five tasks and the bereavement
  copy lint.
- `#/judge` → **Run the 306-query recall set**: the published number, measured live,
  with the list of what it got wrong.
- `#/family`: switch to Kamla's shelf, then open `#/consent` and withdraw her
  pension permission. It takes effect at once, the shelf closes, and you land on the
  designed *consent withdrawn mid-task* screen rather than a stack trace.
- Prototype controls → **Force "not active in your district"**, then open any state
  service. That screen — a tile that exists and does nothing — is the failure that
  hollows out every government super-app, and it is treated as a first-class design
  problem here.
- Try a query this build cannot answer: `nal me pani nahi aa raha` — no water in the
  tap. Nothing matched, and it is still not a dead end: the three closest tasks, speech, the life-event route,
  and one field that puts your words in a queue a human reads. That queue shows up
  on the reviewer page.

## What to say if asked "what did you not solve"

Read the list on `#/judge`. It is honest and it is long: no live research, so every
figure is sample data; thirty-five tasks rather than two thousand; two languages of
twenty-two; twelve failure screens of twenty-six; receipts that do not survive a new
phone; SMS and IVR described but not built; and a page that is over the uncompressed
byte budget, which the README states in the same paragraph as the measurement.
