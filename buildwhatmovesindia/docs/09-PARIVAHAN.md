# 09 — SARATHI · Parivahan Sewa
### सारथी — the charioteer, the one who drives

> **Run:** `00-FOUNDATION.md` as `CLAUDE.md`, then this file. Autonomous, silent mode. Folder `09-sarathi-parivahan/`.

---

## 0. IDENTITY

**Thesis.** Nobody wakes up wanting *"Form 2 under the CMVR."* They wake up having **a situation**.

**The object.** *A thing that happened to me or my vehicle, and what I now have to do about it.*

**Fingerprint.** The **number plate as an input control** — a component typographically and dimensionally modelled on an Indian registration plate, with state-code-aware formatting and validation, that a user recognises instantly and can fill without instruction. Small idea, enormous usability payoff, completely unmistakable.

---

## 1. RESEARCH FIRST

**Load and study:** the current service inventory across the licence side and the vehicle side · learner's licence and driving licence application flows and their medical/test requirements · renewal rules and age thresholds · duplicate licence · international permit · vehicle registration, transfer of ownership, address change, hypothecation addition and termination, NOC, fitness, permit · the e-challan system and dispute routes · appointment booking and slot mechanics · document requirements per service · fee schedules · **what is national versus state-specific** · the DigiLocker relationship for DL and RC.

**Then study the pain:** search "ownership transfer seller not signing", "challan not mine wrong vehicle", "RTO appointment slot not available", "DL renewal medical certificate", "NOC pending vehicle other state", "sold car challan coming to me". **That last one is the product.**

**Resolve before building:** which services are genuinely national versus state-implemented · current transfer timelines and who is liable in the interim · challan dispute routes and who hears them.

---

## 2. ENTRY BY SITUATION

The home page is situations, not services:

> I'm turning 18 · I bought a used vehicle · I sold my vehicle · I got a challan · I lost my licence · I'm moving to another state · My RC expired · I need an NOC · My vehicle was scrapped · **Someone else's challan is showing on my vehicle**

That last one is real, common, enraging, and nobody has a path for it.

---

## 3. JOBS & BASELINE

| # | Job | Beat by |
|---|---|---|
| 1 | Check and pay a challan | ≥50% less time |
| 2 | Start a transfer of ownership | ≥40% fewer steps |
| 3 | Renew a licence | ≥40% fewer steps |
| 4 | Find out what I need to physically carry to the RTO | — |
| 5 | Dispute a challan that isn't mine | — |

---

## 4. ROUTE MAP

```
/                       situations
/s/:situation           the guided path for one situation
/vehicle/:reg           Vehicle Passport
/challan                challan lookup (plate input)
/challan/:id            one challan: pay, or dispute
/challan/:id/dispute    "is this actually mine?"
/transfer               used-vehicle transfer tracker
/transfer/pre           pre-purchase check
/licence                licence lifecycle timeline
/appointment            slot + the physical checklist
/appointment/checklist  printable, in your language
/state                  what's national, what's your state's
/receipt/:ref
/judge
```

---

## 5. SIGNATURE COMPONENTS

**`<PlateInput>`** — the fingerprint. Modelled on an Indian plate: state code, district, series, number. Formats as you type, understands the format variations across states and vehicle classes, validates on blur, and explains rather than rejects. Works with a screen reader as a single labelled field with a clear format description, not four separate boxes that fragment the announcement.

**`<UsedVehicleTrapDetector>`** — the highest-value component in the project. Ownership transfer is where Indians get financially destroyed: **challans, liabilities and insurance obligations follow the RC, not the person.**

- **Pre-purchase check** — what to verify before you pay: outstanding challans, hypothecation status, fitness, permit, insurance, whether the seller is the registered owner, whether there's an existing NOC.
- **Post-purchase transfer tracker** — a countdown, the current state, and the **exact escalation path if the seller stalls**, including what to do when the seller has vanished.
- **Seller-side mirror** — for the person who sold and is still receiving challans. Different situation, different path, equally unserved.

**This alone justifies the project.**

**`<ChallanTruth>`** — one search across the challan systems. Then the harder, more useful question: **"is this actually mine?"** Handle wrong vehicle number, camera misread, vehicle already sold, duplicate entry, challan against a cloned plate. Each with its dispute path and what evidence is needed.

**`<AppointmentReality>`** — RTO slot booking with the thing the official flow never gives you: a **printable physical checklist of what to carry**, in your language, with originals versus photocopies distinguished, plus the realistic answer to "how long will I be there" and "what happens if a document is missing."

**`<LicenceLifecycle>`** — one timeline from learner's licence through renewal at the age thresholds, with the medical certificate requirement surfaced **before** you book, not at the counter.

**`<VehiclePassport>`** — everything about one vehicle in one place: RC, insurance expiry, PUC expiry, fitness, permit, hypothecation status, challan history, and a single "what expires next" line at the top.

---

## 6. STATE FRAGMENTATION — DO NOT PAPER OVER IT

Rules, fees and processes genuinely differ across states. **Detect or ask for the state early**, then be explicit throughout about what is national and what is state-specific.

Where the prototype doesn't know a state's rule, **say so** and route to that state's transport department rather than guessing. A `<StateScope>` chip on every service tells the user which regime they're in. This honesty is a feature, not a limitation — it is exactly what the official portals fail to do.

---

## 7. AGENTS

- **`Kagaz`** — reads a challan photo or an RC and extracts the details, on-device.
- **`Rasta`** — situation routing: *"gaadi becha challan aa raha hai"* → the seller-side transfer path.
- **`Pehredaar`** — the four expiries that actually matter (insurance, PUC, fitness, permit) plus the transfer countdown and the licence renewal window.
- **`Sahayak`** — *"what is hypothecation?"*, *"what's an NOC for?"*
- **No `Patra`** except the seller-chase message template, which the user edits.

---

## 8. SERVICE-SPECIFIC FAILURE STATES

**Seller won't complete the transfer.** The signature failure. Designed screen: the countdown, who's currently liable, the escalation with the exact authority, and what to do if the seller has disappeared.

**Challan against a sold vehicle.** Distinct from a wrong-vehicle challan. Different evidence, different path.

**No appointment slots available.** Don't show an empty calendar. Show when slots typically release, which nearby RTOs have availability, and whether the service can be done without an appointment.

**Document missing at the counter.** Prevent it — the checklist is the prevention. But also design the "you got turned away" screen: what to bring next time, whether the fee is retained, how to rebook.

**Payment succeeded, challan still showing.** Reference shown immediately, poll with backoff, "do not pay again."

**Vehicle in one state, owner moved to another.** NOC dependency chain — explain the ordering, because doing these out of order costs months.

**Medical certificate required and the user didn't know.** Surface at the very start of the renewal path, with the age threshold cited.

---

## 9. DESIGN DIRECTION

**Palette:** Indian road furniture — the yellow-black of a commercial plate, the white-black of a private one, highway-sign green, and a single functional amber for expiring documents. Restrained; the plate component carries the identity, so nothing else needs to shout.

**Type:** a condensed grotesque with a clear 0/O and 1/I distinction for the plate component (misread plates are the source of half the pain here), humanist sans for body, tabular figures for dates and fees.

**Motion:** expiry countdowns update without animation. Nothing else moves.

**Print:** the appointment checklist and the Vehicle Passport are first-class print artefacts. People carry these to the RTO.

**Language:** use Indian terminology throughout — *licence*, *RC*, *challan*, *NOC*, *hypothecation*, *fancy number*, *fitness*, *PUC*, *learner's licence*. Never "driver's license", never "vehicle title", never "registration renewal."

---

## 10. COPY EXAMPLES

| Instead of | Write |
|---|---|
| "Transfer pending" | "You bought this on 12/06. The transfer isn't complete. Until it is, any challan on this vehicle goes to the seller's name — and the seller can be held liable. N days left in the normal window. Chase the seller →" |
| "Challan: ₹1,000" | "₹1,000 — over-speeding, 14/07, [location], camera-recorded. Pay it, or dispute it if this isn't your vehicle." |
| "Slot not available" | "No slots at [RTO] this week. Slots usually open at 6 a.m. Meanwhile: [nearby RTO] has 4 slots on Thursday." |
| "Application rejected" | "Turned away because the medical certificate was missing. Your fee is retained for 30 days. Get Form 1A from any registered doctor and rebook →" |
| "Enter vehicle number" | "Enter your number plate — like DL 8C AB 1234" |

---

## 11. ACCEPTANCE TESTS

1. **`<PlateInput>` is announced as a single labelled field with a clear format description in NVDA and TalkBack** — not four fragmented inputs.
2. **Every service displays a `<StateScope>` chip; unknown state rules route out honestly rather than guessing.** Automated.
3. **The seller-side transfer path exists and is reachable from the situations home page.**
4. **Persona C (small business, Redmi, slow 4G, Hindi+Roman) completes job 1 unaided.**
5. **Persona D (60, `path`, `saral`) completes job 3 unaided, with the medical requirement surfaced before booking.**
6. **Persona I (motor impairment, large targets, slow keyboard) completes job 1 by keyboard.**
7. **Appointment checklist prints complete on A4 in the selected language.**
8. **Agent layer stubbed to fail; all five jobs complete.**
9. **`scan:facts` finds zero unsourced fees, timelines, age thresholds or document requirements.**
10. **Vehicle Passport prints complete and is legible in greyscale.**

---

## 12. NEVER

- Guess a state's rule. Say you don't know and route out.
- Invent a fee, a timeline, an age threshold or a document requirement.
- Show a real-looking registration number, DL number or challan as anything but `sample-data`.
- Use American vehicle terminology.
- Let a user complete a purchase-side flow without seeing the liability warning.
- Present a challan dispute as likely to succeed.
