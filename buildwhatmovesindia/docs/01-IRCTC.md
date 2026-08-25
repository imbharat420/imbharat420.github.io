# 01 — YATRA · IRCTC
### यात्रा — the journey

> **Run:** `00-FOUNDATION.md` as `CLAUDE.md`, then this file. Autonomous, silent mode. Folder `01-yatra-irctc/`, own `package.json`, own lockfile.

---

## 0. IDENTITY

**Thesis.** The object is the **journey**, not the train. And the real pain is not the twelve minutes of booking — it is the three days of waitlist anxiety and the ten-second Tatkal sprint. Every IRCTC redesign on the internet redesigns the search form. **The search form is not the problem.**

**The object in the user's head.** *Me and three others, Delhi to Patna, around the 14th, we can flex a day, two of us are over 60.*

**Fingerprint.** Availability renders as a **chart grid in the typographic idiom of a station departure board** — condensed caps, tabular figures, rule-and-column structure. In `rail` grammar it reads like the reservation chart pasted on a coach door; in `card` it becomes a scrollable comparison. Same component, same data.

---

## 1. RESEARCH FIRST

**Load and study:** the live booking flow (origin/destination/date/class/quota), availability display, fare breakdown, passenger management, PNR status, booking history, cancellation and refund rules, the current assistant features, Tatkal timing rules, chart preparation timing, quota definitions (GN, TQ, PT, LD, SS, HP), berth preference logic, senior-citizen and child rules, ID requirements, payment options and their failure modes.

**Then study the pain:** search "IRCTC money deducted ticket not booked", "IRCTC tatkal failed", "waitlist confirmation chance", "IRCTC refund not received", "chart prepared but status not updated". Read the complaint threads, not the SEO articles.

**Open questions to resolve before building:** current Tatkal opening times by class · exact chart-preparation window · which quotas are user-selectable vs system-assigned · current cancellation charge slabs · what the official flow does when payment succeeds but ticket generation fails.

**Log everything in `research/evidence.md` with confidence tiers.**

---

## 2. JOBS & BASELINE

Count steps and time these **on the live official portal**, by hand, and write `research/baseline.md`.

| # | Job | Baseline target to beat |
|---|---|---|
| 1 | Search → compare → book a simple A→B journey | ≥40% fewer steps |
| 2 | Check PNR and understand what the status means | ≥50% less time |
| 3 | Cancel and understand the refund | ≥40% fewer steps |
| 4 | Book for a family of 5 with mixed ages | — |
| 5 | Recover from "money debited, no ticket" | — |

**Also map:** rare-but-critical (train cancelled at 2 a.m.) · high-stress (Tatkal) · high-risk (wrong boarding station) · power-user (books weekly) · mobile-only · accessibility-critical (blind user booking alone).

---

## 3. ROUTE MAP

```
/                          intent entry (grammar-aware)
/journey                   search + results
/journey/:id               a specific train, all classes
/journey/:id/passengers    passenger selection
/journey/:id/review        fare breakdown + confirm
/journey/:id/pay           payment + reconciler
/pnr                       PNR-first quick access
/pnr/:pnr                  live journey card
/trips                     the Journey Ledger
/trips/:id                 one journey, full lifecycle
/passengers                saved passenger management
/tatkal/rehearse           the dry-run
/help/:topic               contextual help
/receipt/:ref              Pramaan receipt (printable)
/judge                     innovation walkthrough
```

---

## 4. SCREEN INVENTORY

Every screen exists in all three grammars. Build for three from the first component; never retrofit.

**Entry.** `path`: "Where are you going?" one field at a time. `card`: a single journey card with from/to/date. `rail`: a dense form with keyboard shortcuts and last-five-journeys as a table.

**Results.** `rail` = the departure-board chart grid, all classes visible, sortable, keyboard-navigable. `card` = one train per card with the three classes that matter. `path` = "Here are three options. Which suits you?" with plain-language trade-offs (faster / cheaper / more likely to confirm).

**Journey card (`/pnr/:pnr`).** The most important screen in the product. Holds: PNR, current status with plain-language meaning, chart-preparation countdown, coach position, boarding station and platform where data exists, and — the part nobody builds — **the written contingency plan, generated at booking time**.

**Fare breakdown.** Every component named and explained. Never a single total with a chevron.

**Payment reconciler.** See §8.

**Failure screens.** All 26 from the Foundation, plus the service-specific ones in §8.

---

## 5. SIGNATURE COMPONENTS

**`<ChartGrid>`** — the fingerprint. Availability as a departure-board chart. Colour + icon + text + position for every status (AVL / RAC / WL / REGRET / NOT AVAILABLE). Fully keyboard-navigable as a grid per ARIA APG. Reads correctly in a screen reader — this is the hardest a11y problem in the project; solve it properly with `role="grid"`, row/column headers, and an accessible summary.

**`<JourneyCard>`** — one journey's whole lifecycle in one object. Renders in all three grammars and prints on A4.

**`<ConfirmationOutlook>`** — a probability estimate for a waitlisted ticket, with **its inputs visible** (quota, class, days to departure, waitlist position, route) and a confidence interval. Copy: *"Roughly two in three tickets in this position on this route confirm. This is an estimate from historical patterns, not railway data, and not a guarantee."* Provenance chip: `Draft — verify`. Never styled to look official.

**`<TatkalRehearsal>`** — at 9:55 the user does a full dry run: passengers pre-staged, berth preferences locked, payment method chosen, every keystroke practised. When the window opens the real attempt is eight seconds and four keystrokes. Genuinely useful, genuinely novel, demos beautifully.

**`<PassengerSheet>`** — Indian families. Six passengers, mixed ages, senior berth logic, a child without a berth, ID name spelled differently from the booking name, saved list that does not silently expire. Single-name passengers must work.

---

## 6. DATA MODEL

```ts
type Journey = {
  id: string; from: Station; to: Station; date: ISODate;
  flexDays: 0|1|2; class: TravelClass; quota: Quota;
  passengers: Passenger[];
  state: 'draft'|'not-submitted'|'uncertain'|'confirmed'|'cancelled';
  idempotencyKey: string;        // client-generated, shown as the reference
  pnr?: string;                  // sample-data in prototype
  contingency: ContingencyPlan;  // written at booking time, not after panic
};
type Passenger = {
  name: string;                  // single-name allowed, 60+ chars, no title-casing
  age: number; gender: Gender;
  berthPreference?: Berth; seniorConcession?: boolean;
  idType?: IdType; idLast4?: string;   // never store full ID
};
```

**All train, fare, availability and PNR data in the prototype is `sample-data` treated** and visibly marked even in a screenshot.

---

## 7. AGENTS

- **`Rasta`** — *"delhi to patna 14 tarikh"*, *"दिल्ली से पटना"*, *"del pat 14th"* → the journey search, pre-filled. Not a chatbot; returns a destination.
- **`Pehredaar`** — chart preparation, boarding reminders, "your waitlist moved" signals. Hard cap on alerts.
- **`Jasoos`** — the classic *"money debited, no ticket."* Reconstructs the timeline from the local idempotency log and status checks, then gives a **decision**: wait / retry / claim / escalate, with the exact reference to quote.
- **No `Patra`.** Nothing here needs drafting.

Stub all three to throw; every top-five task must still complete (gate 11).

---

## 8. SERVICE-SPECIFIC FAILURE STATES

Beyond the base 26, design screens for:

**Payment debited, ticket not generated.** The signature failure. Show the reference immediately, poll with backoff, state plainly *"Do not book again"*, show the amount and timestamp, and give the exact next step with a countdown. Never show success from a redirect.

**Tatkal window missed by seconds.** Do not say "failed". Say what happened, what is still available, and offer the next-best option in one tap.

**Waitlist not confirmed at chart preparation.** The contingency plan written at booking time surfaces automatically. Refund status, alternative trains, and the honest statement of what happens now.

**Train cancelled / rescheduled / diverted mid-journey.** Push the change, explain the refund entitlement, and give the one action that matters.

**Boarding station different from origin.** A high-risk, easily-missed detail. Surface it at review, at booking confirmation, and in the reminder.

**ID name mismatch flagged at TTE stage.** Explain before booking, not after.

---

## 9. DESIGN DIRECTION

**Palette source:** Indian railway signalling and platform boards. Signal greens and ambers used **functionally, never decoratively**. Board-black, chalk-white, the ochre of a platform sign. No saffron-white-green.

**Type:** a condensed grotesque for the chart grid (departure-board idiom), a humanist sans for body, Anek for Indic scripts. Tabular lining figures everywhere numbers appear.

**Motion:** almost none. A status change may animate; nothing else. `prefers-reduced-motion` removes all of it.

**Print:** the journey card and the receipt must print on A4 and on 58 mm thermal. People print tickets. Design for it.

---

## 10. COPY EXAMPLES

| Instead of | Write |
|---|---|
| "WL 23" | "Waitlist 23 — 23 people ahead of you. Not yet confirmed." + outlook |
| "RAC 4" | "You have a seat, not a berth, unless someone cancels. You can travel." |
| "Chart prepared" | "The final passenger list is out. Your status is now fixed." |
| "Transaction failed" | "Your booking did not go through. If money left your account, it returns automatically — usually within a few working days. Your reference is XYZ-4471. Do not book again yet." |
| "Invalid input" | "Enter a station name or code — for example 'New Delhi' or 'NDLS'." |

---

## 11. ACCEPTANCE TESTS

1. **`<ChartGrid>` is fully operable by keyboard and comprehensible to NVDA and TalkBack**, in all three grammars. Recorded.
2. **Grammar switch mid-booking preserves passengers, date, class and scroll position.** Automated.
3. **Search → confirmed journey with zero client-side JavaScript.** Automated.
4. **Persona D (low-confidence 60, `path`, `saral`, 1.5× text, Redmi, slow 4G) completes job 1 unaided.**
5. **Persona F (screen reader) completes job 2 unaided.**
6. **Stub the agent layer to throw; all five jobs still complete.**
7. **Confirmation Outlook never renders without its inputs and its provenance chip visible.** Unit-tested.
8. **Journey card prints complete on A4 and 58 mm.**
9. **`scan:facts` finds zero unsourced fares, timings, quotas or charge slabs.**
10. **Nagrik Profile QR from another product reshapes this one correctly.**

---

## 12. NEVER

- Invent train numbers, timings, fares, availability, PNRs or route data.
- Present the Confirmation Outlook as official railway information.
- Show booking success from a payment redirect.
- Let a duplicate booking be structurally possible.
- Store a full government ID number.
- Use a countdown timer to create urgency anywhere except a real Tatkal window.
