# Demo script — BHAVISHYA · भविष्य

**Ninety seconds.** Open `index.html` from the file system — no server, no build step.
Everything below is also reachable live from `#/judge`, which carries the same six
stops with the toggles inline, so you never have to leave the page to test a claim.

---

## 0:00 — 0:15 · The timeline is the home page

`#/`

Land on it. It is not a dashboard: it is five employers since July 2014, oldest first,
told as chapters with the months underneath them.

- **Say:** "This is the most emotionally loaded money in an Indian household, and the
  official portal treats it like a database table. Here it is a life story."
- Point at the headline: **₹3,42,740**, then the sentence under it — ₹2,60,850 paid in
  over 111 contributions, ₹1,03,890 of interest, ₹22,000 paid out to you in 2020. The
  figures add up, because they were computed on the device from a ledger you can print.
- Point at the line below that: **a further ₹1,02,102 sits under an older UAN you have
  never seen.** Thirty contributions from your first two jobs, which have since earned
  ₹58,335 of interest on their own.
- Press **Jump to the 2019 gap** (on `#/judge`) or open the *Nirmal Auto Components*
  chapter and scroll to March 2019. Three hatched rows: **"No deposit received ·
  Employer."**
- **Say:** "That is the feature. A real passbook skips a month where nothing arrived.
  You cannot see a row that is not there."

## 0:15 — 0:35 · Flip the layout grammar

Header → **Fit** (अनुरूप), or the radio group at stop 2 on `#/judge`.

- `rail` — the timeline becomes a dense contribution table, extra money columns appear,
  the keyboard hint strip appears. Press `g` then `p`.
- `path` — one employer at a time with Previous / Next employer, larger line height.
- `card` — each employer collapses to a card you open.

Same data, same routes, same URLs. Scroll position and any draft survive the switch.

## 0:35 — 0:50 · Flip the register, then the text size

- **saral** → the heading becomes "Your PF money, month by month" and the navigation
  becomes *Your money · Passbook · Missing months · Getting money out · Your details ·
  Take it or keep it*.
- **adhikarik** → "Member contribution ledger — Employees' Provident Fund, wage-month
  wise", and the navigation becomes *Ledger · Member passbook · Non-remittance ·
  Claims 19 / 10C / 31 · KYC · Withdraw vs retain*.
- **Say:** "Register changes the language, never the layout. And a legal term is never
  translated, only glossed — Provident Fund stays Provident Fund, because the office
  and the helpline still say PF."
- Drag **Text size** to 1.6×. The passbook columns scale with it; nothing overflows.
- Switch **Language** to हिन्दी: the three-sentence screen summaries and the headings
  become Hindi. Press **Read this screen** (सुनिए) in the header — spoken through
  `speechSynthesis`, and if the device has no Hindi voice it says so and highlights the
  printed text instead. That degradation is the accessibility win, not the failure.

## 0:50 — 1:05 · Kill the agent layer

Tick **Agent verbs off** (Fit → More options, `#/judge` stop 4, or the Prototype
controls strip).

Go to `#/gaps`. The "what was compared" panel disappears and a manual note takes its
place: *"Agent verbs are off. The findings below are the same ones — they come from a
fixed comparison of wage months against credits, which runs whether or not the agent
layer is on."* The four causes, the escalation ladder and the employer message are all
still there. **Nothing becomes unreachable.**

Then answer the four diagnostic questions ("payslip shows a deduction" / "colleagues
were also missing"). The conclusion changes to **Cause 1 — deducted from you and not
deposited**, with the note that this is a fixed rule over your four answers, not a
guess. Change one answer and watch it change.

## 1:05 — 1:20 · Three-state truth, then the receipt

1. Tick **Simulate network failure** in the Prototype controls.
2. `#/claim` — Claim Weather. Seven checks, three blocking, each with an owner chip:
   **Bank**, **Employer**, **EPFO**, **You**. Point at check 5: *"Only they can fix
   this."*
3. Press **File an advance anyway** → `#/claim/file`. Note the reference
   `BHV-…-…-…` **already generated, before you press anything**, with a read-aloud
   spelling underneath.
4. Submit with the declaration unticked. The error says what is wrong, where, why and
   how — *"It is not a formality: it is the record that you were told about the two
   blockers before you filed, and it is deliberately not ticked for you."*
5. Tick it and submit. The state strip moves **Not submitted → Uncertain**, and the
   uncertain state is a designed panel with a retry schedule, not a spinner. After four
   widening retries it stops rather than hammering a struggling system.
6. Untick the network switch, press **Reset sample state**, and file again. It reaches
   **Confirmed** and lands on `#/receipt/BHV-…`.

The receipt: what happened · **what did NOT happen** (four bullets in red, including
"the name mismatch on your bank record was not fixed") · the chunked reference · what
happens next and by when, labelled as a sample expectation · who to chase · and a
**hash-chained proof of attempt**, each line carrying a hash of the line before it.

Press **Share redacted** — the name, UAN, Aadhaar and account digits are removed
before the text exists; the reference stays, because the reference is the point.

Press **Show the 58 mm till-roll version** — the same receipt at cyber-café printer
width.

## 1:20 — 1:30 · Print the passbook

`#/passbook` → **Print this passbook**, or the print-preview button on `#/judge`.

- A4 portrait. Five books. Table headers repeat on every page. No navigation, no
  buttons.
- Colour becomes italics and dashed rules, so it reads correctly in black and white.
- The **SAMPLE DATA · PROTOTYPE** watermark survives into the print, and a banner on
  the first page says it is not an official document.
- Every interest row prints its own arithmetic:
  `8.50% (sample rate) × ₹1,84,320 of month-end balances ÷ 12`.

**Close on:** "The passbook is the fingerprint. Everything else in this product exists
to explain something the passbook shows."

---

## If you have thirty seconds more

- `#/decide` — the withdraw-or-keep calculator. Type any amount; it prints the
  year-by-year arithmetic to age 58, three rate scenarios, and **five things it does
  not know**. It names no right answer, on purpose, and says why.
- `#/judge` → **All the failure states, as screens.** Eighteen of them, each with its
  own address. Start with `/fail/duplicate` — the screen that explains why sending the
  same reference twice is refused deliberately.
- `#/assist` — the co-pilot view for the person doing this on someone else's behalf.
  One step at a time in large type, and a checklist link that contains no personal
  data at all. The boundary is stated on the screen: *the helper never sees the
  credentials, the one-time code, or the signed-in session.*
- The bottom of `#/judge` — **nine things this prototype does not solve**, starting
  with the one that matters: an interface cannot deposit money an employer did not
  deposit.

## Carrying preferences to a sibling product

On `#/judge`, copy the profile JSON. Open any other product in this collection and
paste it into its Fit dialog. All ten read the same `localStorage` key, `nagrik.v1`, so
a text size set here reshapes the others.
