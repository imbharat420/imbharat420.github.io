# SARATHI — the ninety-second walkthrough

Open `index.html` from the file system. No server, no build. The live version of
this script, with the toggles beside it, is at **`#/judge`**.

---

## 0:00 — The framing (10 seconds)

The home page is ten **situations**, not services. Read the last tile aloud:

> *"Someone else's challan is showing on my vehicle."*

That is a real, common, enraging problem with no path anywhere on the official
portals. It is the tile this whole product is built around.

## 0:10 — The fingerprint (15 seconds)

In *Check a challan on a vehicle*, type into the plate — **lower case, no
spaces**:

```
dl8cab1234
```

Three things happen in one field: the spaces appear as you type
(`DL 8C AB 1234`), the state is named underneath (*DL — Delhi*, labelled a
sample mapping), and it stays **one** input, so a screen reader announces one
labelled field with a format description rather than four blank boxes.

Press the **Commercial** swatch. The plate turns yellow and the placeholder
changes. Press **BH series** and type `24bh5501aa` — the grouping rule changes
branch. Then type nonsense, `zz9`, and read the message: it says what was
expected, gives an example, and still lets you search. It explains; it never
rejects.

## 0:25 — Challan Truth (20 seconds)

Press **Check challans**. Four challans come back — and before you can pay
anything, a red panel says **three of these look wrong**:

- a red-light challan whose photograph shows a white sedan when the RC is a grey
  hatchback,
- a second entry for the same junction, same date, **same minute**,
- and, on another vehicle, one dated after the day it was sold.

Open the mismatched one and press **Is this actually mine?**

Five grounds, each with the evidence it needs, the authority that hears it, and
an honest *how this usually ends* line. Read the last panel: this product will
not tell you a dispute is likely to succeed. Most are refused. It says so.

## 0:45 — Three-state truth (20 seconds)

Scroll to **Prototype controls** at the foot of the page and tick *Simulate a
network that dies mid-submit*. Now open a clean challan
(`#/challan/CH-DL-2026-0007742`) and press **Pay this challan**.

Notice the order of events: the reference existed **before** the send. The state
goes to *Uncertain — sent, outcome unknown*, which is a designed screen with
retries that back off, and the words **do not send it again**. It never upgrades
itself to "done" on a guess.

Untick the toggle, pay again, and the receipt appears: what happened, what did
**not** happen, the reference spelled out for reading over a phone
(*P as in Patna…*), what happens next and by when, who to chase, and a local
hash-chained proof of the attempt. Press **Show the 58 mm thermal variant**, then
**Share redacted** — the plate and the tail of the challan number are masked
before anything can reach a family group.

## 1:05 — The Trap Detector (20 seconds)

Go to **Transfer → Checks before you buy** (`#/transfer/pre`), press the sample
plate `MH 12 QR 7788` and run the nine checks. Three come back **Stop**: the
seller is not the registered owner, the loan on the RC is live, and an NOC to
another state is already out and uncancelled. Each has a *what it costs you if
you skip it* column.

Then scroll to the liability panel. The button *I am going ahead* is **disabled**
until the acknowledgement is ticked — no purchase-side flow in this product can
be completed without seeing who carries the liability.

Open the tracker (`#/transfer`) and press **I sold it**. Same data, the other
person's problem: the liability line flips, and the escalation ladder changes to
the seller's — intimation of transfer first, then disputes on every challan
dated after the handover. The chase message is a draft you can edit, and it is
the only drafted text in this product.

## 1:25 — Fit, and print (5 seconds each)

Open **Fit** in the header. Set *Wording* to **Official wording**, *Language* to
**हिन्दी**, and text size to **1.6×**. The strings swap; the legal terms —
challan, RC, NOC, hypothecation, PUC — stay, with a plain gloss beside them; the
page does not lose your place. Set *Layout* to **Step by step** and the situation
paths become one question at a time with larger targets. The profile is stored
under `nagrik.v1`, the key all ten SETU products read, so this reshapes the other
nine too.

Finally, open `#/appointment/checklist` and press **Print this list**. Originals
and photocopies are separated, with counts, plus the pen, the spare photograph,
what happens if a document is missing, and how long you will actually be there.
That sheet does not exist on the official flow at all, and it is the thing people
would carry to the RTO.

---

## If you have thirty more seconds

- `#/state` — the honesty page: what is national, what is your state's, and the
  rows we refuse to guess at.
- `#/fail/seller-stalled` — the signature failure screen: the countdown, who is
  liable, the exact escalation order, and what to do when the seller has
  vanished.
- `#/judge` — the failure-state index (seventeen designed screens), the route
  list, the assist ledger with undo, and the *what we did not solve* list.
- In **Fit**, set *Assist verbs* to **Off**, then walk any job again. Word
  matching, photo reading, the term explainer and the chase draft each visibly
  fall back to a manual path, and every job still completes.
