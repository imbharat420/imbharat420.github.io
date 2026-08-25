# Demo script — JAANKARI · जानकारी

Ninety seconds. Every step is a live control; nothing below is a screenshot.
Open `index.html` and go to **`#/judge`** — the same script is on that page with a
button for each beat.

---

## 0:00 — The thesis, in one screen

Open `#/`. Type **Delhi water supply**. Choose **Delhi Jal Board**.

The product refuses to help you:

> *This portal cannot serve Delhi Jal Board. It is a public authority of the
> Government of NCT of Delhi. An application for a State authority filed here is
> returned, and the ₹10 fee is not refunded — you also lose the 30 days you spent
> waiting.*

Now search **Delhi Police**. Same city, and it comes back **Central · can be filed
here**, because it is administered through the Union Ministry of Home Affairs.

**Say this:** two governments in one city, one surprising line, and it decides
whether your application is read or returned. Every other RTI interface puts that
warning after the payment. This one *is* the front door.

*(Buttons on `#/judge`: **Run the Delhi trap** · **Run the Central twin**.)*

## 0:20 — The question that would have been refused

Go to `#/write`. Press **Load a rejection-shaped example**.

Nine findings appear, six of them the refusal-shaped kind, each naming the
provision it derives from as sample text with an *Official rule* chip:

- asks for a reason, not a record — Section 2(f)
- asks for action, which RTI cannot order — Section 2(j), with a link to the
  sibling grievance prototype
- "all information about" — the most-refused phrasing there is
- three subjects in one application — Section 6(3)
- no period given — and the finding says plainly that this one is **practice, not
  statute**
- cites *Section 42(z)*, which the provisions table does not contain, so the
  product says it cannot explain it rather than guessing

Press **Load a well-formed example**. The findings collapse to one advisory and
six positive checks under **Clear** — drawn in ink with a tick, because there is
no green in this palette.

**Say this:** it is a rules engine, not a score out of ten, and it never says
"AI suggests".

## 0:35 — Patra shows a diff, and gets blocked when it should

Press **Review and check the draft** (`#/write/review`).

The left column is a word-level diff: your sentences struck through, the
restructured ones underlined. Beneath it, *every change and the provision behind
it*, numbered. The chip says **Draft — verify before use**.

Two things to point at:

1. **The fabrication tripwire panel.** Every number, date, rupee figure and
   section in the generated draft is checked against your own text and the
   provisions table. Clean, here.
2. **What it did with `Section 42(z)`.** The unrecognised section never reaches the
   draft; it is replaced by a visible marker. That is citation-injection defence,
   not copy-editing.

## 0:45 — Day 31

Press **Jump to day 31** in the prototype strip, then open `#/requests/R-1`.

The dial turns over to **D31**, the stamp changes to **DEEMED REFUSAL** in the only
red this product owns, and the appeal is **already drafted** — with the
registration number, the filing date and the date the reply fell due already in
it. Grounds are listed with their provisions and **nothing is pre-ticked**.

Also surfaced there, which almost nobody is told: because the deadline was missed,
the information must be supplied **free of cost**.

**Say this:** most people miss the appeal window for one reason — nobody told them
it opened.

*(Press **48-hour case** to see `#/requests/R-7`: a life-and-liberty file on a
completely different clock, with a different set of grounds.)*

## 1:05 — Proof, and the state nobody designs

Turn on **Simulate a network failure**, go to `#/pay`, and file.

You land in **uncertain** — a designed screen with its own copy, not an error —
holding the reference that was generated *on the device before the request left*.
It says the retry schedule, and it says **do not file again**, which is the whole
point of a client-side idempotency key.

Turn the failure off, press **Retry now**, and the receipt appears: what happened,
**what did NOT happen** (four explicit lines), the reference in read-aloud chunks,
what is due and by when with its source, who to chase, and a hash-chained proof of
attempt. Press **Show the 58 mm version** for the cyber-café roll, and
**Share redacted** to watch the name shorten and the long numbers mask before any
text is produced.

## 1:20 — Two other paths, and the equality of them

`#/pay` again: the paying path and the **BPL waiver** path sit side by side, same
size, same weight, same position, each stamped **2 steps**. A suite on `#/judge`
asserts that the waiver path never has more steps or more fields than the paying
one.

## 1:30 — The same product, four other people

From `#/judge`, flip **Rail**, **Path**, **Saral**, **Adhikarik**, **Hindi**,
**Text 1.4×**, **High contrast** — the page reshapes in place, nothing reloads, no
draft is lost. Then **Kill the assistance layer**: every verb disappears and the
same engine reappears as a printed six-item checklist. All five jobs still
complete.

Open **Fit → Copy my profile**, then open any sibling prototype in this
collection: it reads the same `nagrik.v1` key and reshapes to match.

## 1:40 — The tests, run in front of you

Still on `#/judge`, press **Run all suites**. Nine suites over the same rules
engine the product uses:

jurisdiction across all 32 sample authorities including NCT of Delhi · fact and
citation injection (4 adversarial cases) · every diagnostic carries a provision ·
the clock arms on day 31 and treats 48 hours separately · the BPL path is no
longer than the paying path · the character budget announces on band changes only ·
no screen passes judgement on a refusal · the manual path survives the assistance
layer being killed · every registration number carries the sample treatment.

Then scroll to **Designed failure states** — twelve screens, each with its own
copy, including the one this whole product exists to prevent:
`#/failure/wrong-jurisdiction`.

---

## If you have thirty seconds instead of ninety

1. `#/` → **Delhi water supply** → the refusal, and why (the thesis)
2. **Jump to day 31** → `#/requests/R-1` → the stamp and the pre-drafted appeal
3. `#/judge` → **Run all suites**

## The honest part, out loud

Say it in the demo, do not let a reviewer find it: **nothing here was fetched.**
Every provision is quoted from memory and marked sample text; the 32 authorities
are hand-written; the state portal addresses are placeholders, which is why the
redirect screen gives you a search phrase instead of a link it has not checked.
The first task of a real version is replacing all 22 evidence rows with verified
ones.
