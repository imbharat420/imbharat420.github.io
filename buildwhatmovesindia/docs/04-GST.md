# 04 — KHATA · GST
### खाता — the account, the books

> **Run:** `00-FOUNDATION.md` as `CLAUDE.md`, then this file. Autonomous, silent mode. Folder `04-khata-gst/`.

---

## 0. IDENTITY

**Thesis.** GST is a **calendar and a risk radar**, not a portal of forms. And in 2026 the risk is no longer *"did you file"* — it is *"did you notice a door close permanently."*

**The 2026 gift.** GST 2.0 simplified the slab structure from 22 September 2025. But the portal hardened at the same time: a **three-year statutory time bar permanently blocks old periods**, GSTR-3B's auto-populated outward-liability fields became non-editable with corrections only via GSTR-1A, and the Invoice Management System became central to credit claims. Filing on estimates and reconciling later no longer works. **Verify the current state of each of these before building around it.**

**The object.** *My business's compliance position: what's due, what's late, what it's costing me, and what I permanently lose if I don't act.*

**Fingerprint.** A **wall calendar** as the primary navigation object, in the visual idiom of an Indian office wall planner — month grid, filing deadlines as marked days, a red thread marking the time-bar horizon. In `rail` grammar the same component becomes a dense compliance matrix.

---

## 1. RESEARCH FIRST

**Load and study:** the current return types and their periodicity · GSTR-1 / 1A / 2B / 3B / 9 / 9C relationships · the Invoice Management System and how it gates ITC · the three-year time bar and exactly which periods it affects · the current rate structure post-GST-2.0 · registration and amendment flows · bank-account validation requirements and what suspension does · e-invoice and e-way bill requirements and their recent API changes · ledgers (cash, credit, liability) · notices and their response paths · refund flows · the composition scheme · QRMP.

**Then study the pain:** search "GSTR-2B mismatch ITC", "GST return blocked 3 years", "GSTIN suspended bank account", "GSTR-3B auto populated not editable", "late fee GSTR-9C". Read CA forums — they document the failure modes in operational detail.

**Resolve before building:** current rate slabs verbatim · exact time-bar mechanics and dates · whether ITC-side locking against 2B is live or announced · current late-fee and interest computation.

---

## 2. TWO FRONT DOORS

At entry: **"I run a business"** or **"I file for others."**

These are not two skins. They are **two information architectures, two default densities, two navigation models, two notification policies, over one data layer.**

A kirana owner must never see a CA's screen. A CA must never be onboarded. Both must be able to switch, and switching must be one control, not a settings page.

---

## 3. JOBS & BASELINE

| # | Job | Beat by |
|---|---|---|
| 1 | Know what I owe and by when | ≥50% less time |
| 2 | File a nil return | ≥40% fewer steps |
| 3 | Understand why my ITC doesn't match | ≥50% less time |
| 4 | See which periods are about to be permanently blocked | — |
| 5 | (Pro) Review compliance across 40 GSTINs in one pass | — |

---

## 4. ROUTE MAP

```
/                        door selection, remembered
/wall                    The Wall — every GSTIN × return × period
/calendar                the wall calendar (card/path grammars)
/period/:gstin/:period   one filing period, everything about it
/itc                     ITC Reconciler
/timebar                 periods approaching permanent block
/rates                   Rate Migration Helper
/ledgers                 cash / credit / liability
/notices
/pro                     multi-entity workspace (rail, bulk, keyboard)
/receipt/:ref
/judge
```

---

## 5. SIGNATURE COMPONENTS

**`<TheWall>`** — one screen. Every GSTIN × every return × every period as a grid. Status by **colour and icon and text and position**, never colour alone. In the corner, one number: **the rupee cost of doing nothing today** — accumulated late fees and interest, updating live. That number is the entire product's argument, and it must be traceable to a cited computation, not invented.

Full `role="grid"` keyboard navigation per ARIA APG. This is the hardest a11y problem in the project — solve it properly with row/column headers and an accessible summary that a screen-reader user can act on without traversing 400 cells.

**`<TimeBarAlarm>`** — loud, early, unmissable. Which periods approach the three-year block, days remaining, and **what is permanently lost** if missed. This is the highest-consequence, least-communicated fact in Indian GST right now. It gets its own route and its own persistent indicator.

**`<ITCReconciler>`** — a 2B-vs-books mismatch explained the way you'd explain it to a shopkeeper:
*"Sharma Traders billed you ₹42,000 in June but hasn't filed their return, so you can't claim ₹7,560 yet. Here's a message you can send them."*
Then, for the CA: the full reconciliation table, keyboard-navigable, sortable, exportable. **Same data, same component, two densities.**

**`<ConsequencePanel>`** — attached to every obligation. What breaks, what it costs, who becomes liable, if you miss this. The simple view may hide **detail**; it may never hide **risk**.

**`<RateMigrationHelper>`** — post-GST-2.0 many businesses still carry stale rates in their masters. A checker flagging likely-misclassified items against the current structure, clearly labelled as a check, not an opinion, with the classification source cited.

---

## 6. AGENTS

- **`Pehredaar`** is the star — deadline and consequence radar, ranked in rupees. Hard alert cap; the top three, always, never twenty.
- **`Kagaz`** — reads purchase invoices and extracts line items for reconciliation. On-device. Never files anything.
- **`Sahayak`** — field-level explanation of terms a small-business owner has never had explained. *"What is a reverse charge? Why is this blocked?"*
- **`Rasta`** — *"nil return kaise bhare"*, *"2b mismatch"* → the right screen.
- **`Jasoos`** — payment made, liability not cleared.

---

## 7. SERVICE-SPECIFIC FAILURE STATES

**GSTIN suspended.** Blocks filing and e-way bills entirely — operations halt. Detect, explain the likely cause, and give the reinstatement path.

**Period permanently time-barred.** Not an error — a designed screen stating plainly what is now impossible and what the remaining options are.

**GSTR-3B blocked by ledger conditions.** Explain which condition, what it means, and the exact clearing sequence.

**Filed on estimates, 2B arrives later and differs.** Explain the exposure and the correction route.

**Bank details missing or unvalidated on the profile.** Silent suspension risk. Surface before it bites.

**Supplier hasn't filed.** The most common ITC failure and it isn't the user's fault. Give them a message to send, not a shrug.

---

## 8. DESIGN DIRECTION

**Palette:** an Indian office wall planner and a bound ledger — newsprint cream, printer's blue-black, a single alert amber for approaching deadlines, one accounting red used **only** for money owed. Never a red/green traffic-light system as the primary status carrier.

**Type:** condensed grotesque for the grid headers, humanist sans for body, tabular lining figures everywhere. GSTINs in mono so they can be read aloud.

**Density:** `rail` should be genuinely, unapologetically dense — this is a professional tool and a CA in filing season will thank you for it.

**Print:** The Wall must print as a compliance summary on A4. CAs print these for client meetings.

---

## 9. COPY EXAMPLES

| Instead of | Write |
|---|---|
| "ITC mismatch detected" | "You can't claim ₹7,560 yet. Sharma Traders billed you in June but hasn't filed their return. Send them a reminder →" |
| "Return filed successfully" | "GSTR-3B for June filed. Reference: XYZ. Your liability is cleared. GSTR-1 for June is still pending — due in 4 days." |
| "Late fee applicable" | "Filing this today costs ₹500 in late fee and ₹212 in interest. Filing it a week ago would have cost nothing." |
| "Period not available" | "August 2023 can no longer be filed. The three-year window closed on [date]. Here's what that means for your credit." |
| "GSTIN suspended" | "Your GSTIN is suspended. You cannot file returns or generate e-way bills until this is resolved. The most common cause is unvalidated bank details. Check yours →" |

---

## 10. ACCEPTANCE TESTS

1. **`<TheWall>` is fully keyboard-operable and gives a screen-reader user an actionable summary without traversing every cell.** Recorded with NVDA.
2. **The "cost of doing nothing" figure traces to a cited computation.** Unit-tested against the ledger.
3. **No simple-view screen hides a consequence that the pro view shows.** Automated diff of consequence fields across doors.
4. **Persona C (small business, Redmi, slow 4G, Hindi+Roman, `card`, `saral`) completes jobs 1 and 2 unaided.**
5. **Persona J (CA, `rail`, `adhikarik`) completes job 5 with zero onboarding shown and full keyboard operation.**
6. **Door switch preserves selected GSTIN, period and scroll position.**
7. **Time-bar alarm is visible in all three grammars and both screen readers.**
8. **Agent layer stubbed to fail; all five jobs complete.**
9. **`scan:facts` finds zero unsourced rates, fees, interest calculations or deadlines.**
10. **The Wall prints as a legible compliance summary on A4.**

---

## 11. NEVER

- Invent a rate, a slab, a late fee, an interest rate, or a filing deadline.
- Present a classification check as a tax opinion.
- Let the simple view hide a permanent consequence.
- Show a real-looking GSTIN as anything but `sample-data`.
- Onboard a professional who has already chosen the pro door.
