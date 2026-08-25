# YATRA · यात्रा — Evidence ledger

**Read this first.** This build fetched **no live portal**. Nothing here was loaded from
irctc.co.in, indianrail.gov.in, or any other official source during the build. Every row
below is therefore **ASSUMED** tier: prototype fiction written to make a UX argument, and
**visibly labelled as sample data in the running interface** (dotted underline + a "sample"
tag on first use per screen + a legend line under the header + the footer's "what this
prototype fakes" list).

That is a deliberate consequence of the fabrication firewall in `docs/00-FOUNDATION.md` §3:
if a figure cannot trace to a verified source, it must render in the sample-data treatment.
All of them do.

Confidence words are used exactly as the Foundation defines them. `VERIFIED` and `REPORTED`
rows do not appear because no source was loaded or cited. **Review by: 01/10/2026** for every
row — after which each one must either be verified against the official page or removed.

| ID | Claim as shown in the UI | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|---|---|---|---|---|---|---|---|
| A01 | Train numbers `S1001`, `S1004`, `S1012`, `S1020`, `S1033`, `S1041` and their names | — not fetched | — | — | ASSUMED | Numbers deliberately start with `S` and are 5 characters so they cannot be mistaken for a real 5-digit IR number | 01/10/2026 |
| A02 | Departure/arrival times and journey durations for those six trains | — not fetched | — | — | ASSUMED | Timings drive the "fastest" sort and the flex-date strip; both are labelled sample | 01/10/2026 |
| A03 | Running days ("Daily", "Tue Fri", "Daily except Thu") | — not fetched | — | — | ASSUMED | Used only to keep the sample journeys internally consistent (a journey never falls on a day its train does not run) | 01/10/2026 |
| A04 | Availability values (AVL 118, WL 18, RAC 6, REGRET …) per train × class | — not fetched | — | — | ASSUMED | The chart grid is the product's fingerprint; every cell is wrapped in the sample treatment and the grid caption repeats it | 01/10/2026 |
| A05 | Base fares per class (₹495–₹3,340) | — not fetched | — | — | ASSUMED | Fare breakdown names every component; each amount is sample-marked | 01/10/2026 |
| A06 | Reservation charge (₹20 SL / ₹40 3A / ₹50 2A / ₹60 1A) | — not fetched | — | — | ASSUMED | Shown as a named line, never folded into a single total | 01/10/2026 |
| A07 | Superfast charge ₹45 per passenger | — not fetched | — | — | ASSUMED | Named line in the breakdown | 01/10/2026 |
| A08 | GST at 5% on air-conditioned classes only | — not fetched | — | — | ASSUMED | Explains why SL and 3A totals differ by more than the fare | 01/10/2026 |
| A09 | Senior-citizen concession of 40% off the base fare; eligibility 60 (male) / 58 (female) | — not fetched | — | — | ASSUMED | Drives the senior logic on the passenger sheet and the lower-berth preference | 01/10/2026 |
| A10 | Children under 5 travel with no separate berth and no fare | — not fetched | — | — | ASSUMED | Child rows show ₹0 and a "no berth" note with an explicit opt-in to pay for a berth | 01/10/2026 |
| A11 | Tatkal charge (₹100 SL / ₹300 3A / ₹400 2A) | — not fetched | — | — | ASSUMED | Appears as a named line only when quota is TQ or PT | 01/10/2026 |
| A12 | Tatkal window opens 10:00 for AC classes and 11:00 for non-AC, one day before travel | — not fetched | — | — | ASSUMED | The **only** countdown in the product. Spec §12 forbids urgency timers anywhere else | 01/10/2026 |
| A13 | Chart (final passenger list) prepared the evening before departure, around 20:00 | — not fetched | — | — | ASSUMED | Drives the journey-card countdown and the contingency reminder date | 01/10/2026 |
| A14 | Quota codes GN, TQ, PT, LD are user-selectable; SS and HP are system-assigned | — not fetched | — | — | ASSUMED | The help page and the "that quota is not yours to choose" failure screen both say the split is assumed | 01/10/2026 |
| A15 | Cancellation slabs: flat ₹120/₹180/₹200 over 48 h; 25% at 48–12 h; 50% at 12–4 h; nil refund under 4 h on a confirmed ticket | — not fetched | — | — | ASSUMED | Refund preview appears **before** the cancel button, not after | 01/10/2026 |
| A16 | A waitlist that never clears refunds automatically, less clerkage | — not fetched | — | — | ASSUMED | Written into the contingency plan at booking time | 01/10/2026 |
| A17 | A railway-cancelled train refunds in full with no cancellation charge | — not fetched | — | — | ASSUMED | The disruption screen leads with the one action that matters (rebook) because the refund needs nothing | 01/10/2026 |
| A18 | Money debited with no ticket auto-reverses within roughly 5 working days | — not fetched | — | — | ASSUMED | Sets the "wait until" date in the reconciler decision; the screen never claims failure | 01/10/2026 |
| A19 | Railway enquiry line "139" | — not fetched | — | — | ASSUMED | Printed as a sample number on the receipt's "who to chase" block | 01/10/2026 |
| A20 | PNR shape `S4-4471-8823` | — not fetched | — | — | ASSUMED | Deliberately **not** the real 10-digit shape, so a screenshot cannot be mistaken for a real ticket | 01/10/2026 |
| A21 | Coach composition (ENG, SLR, B1–B5, PC) and coach position from the engine | — not fetched | — | — | ASSUMED | The coach diagram is drawn only when a coach exists; a waitlisted booking draws nothing rather than guessing | 01/10/2026 |
| A22 | Platform number 4 | — not fetched | — | — | ASSUMED | Shown with "platforms change; check the board" beside it | 01/10/2026 |
| A23 | Waitlist clearance of 3.2–9.0 berths/day and route-pressure values 0.38–0.81 | — not fetched | — | — | ASSUMED | The two inputs that actually drive the Confirmation Outlook; both printed on screen with the arithmetic | 01/10/2026 |
| A24 | Six passengers maximum in one booking | — not fetched | — | — | ASSUMED | Enforced on the passenger sheet with an announced message, not a silent block | 01/10/2026 |
| A25 | Boarding point may differ from the journey origin; the ticket is valid from the boarding point | — not fetched | — | — | ASSUMED | Surfaced in four places (review, receipt, journey card, reminder) — the product's highest-risk detail | 01/10/2026 |
| A26 | The TTE checks the ID name against the ticket name | — not fetched | — | — | ASSUMED | ID-name mismatch is flagged **before** booking, on the passenger sheet and again at review | 01/10/2026 |
| A27 | Accepted ID types (Aadhaar, Voter ID, driving licence, passport) | — not fetched | — | — | ASSUMED | Only the type and last four digits are ever stored; the help page says so | 01/10/2026 |
| A28 | RAC means a seat but not a berth, and two RAC passengers share one berth | — not fetched | — | — | ASSUMED | The RAC warning on the class view is written for a family travelling with an older passenger | 01/10/2026 |
| A29 | Station codes NDLS, PNBE, GZB, CNB, ALD, DDU, LKO, BSB, MFP, GAYA | — not fetched | — | — | ASSUMED (geography, but unverified here) | Used by the alias table so "delhi", "dilli", "del", "दिल्ली" all resolve | 01/10/2026 |
| P01 | "Money debited, no ticket" is the defining IRCTC pain, and duplicate payment is the usual second injury | — no source loaded | — | — | ASSUMED | The whole idempotency-first payment design: the reference is generated client-side before the request and shown immediately | 01/10/2026 |
| P02 | Tatkal is lost by reading unfamiliar screens under a clock, not by typing speed | — no source loaded | — | — | ASSUMED | Justifies the Tatkal Rehearsal as a feature rather than a faster form | 01/10/2026 |
| P03 | Waitlist anxiety lasts days; the portal offers no plan for non-confirmation | — no source loaded | — | — | ASSUMED | Justifies the contingency plan written at booking time and the Confirmation Outlook | 01/10/2026 |
| P04 | People print tickets and screenshot them into WhatsApp groups | — no source loaded | — | — | ASSUMED | A4 + 58 mm print stylesheets and a redact-by-default share action | 01/10/2026 |

## What must happen before any of this is trustworthy

1. Load the live booking flow and replace A01–A11 with real structures (or delete them).
2. Resolve A12, A13 and A14 against the official pages — these three are the ones most often
   wrong in secondary sources, and all three drive designed behaviour here.
3. Replace A15–A18 with the current charge and refund rules, each with a quoted line and a URL.
4. Turn P01–P04 into `REPORTED` rows with links to real complaint threads, or drop the claims.
5. Re-run the fabrication scan. Any figure that loses its ledger row must either gain the
   sample treatment or leave the interface.

Nothing in this prototype should be relied on for a real journey.
