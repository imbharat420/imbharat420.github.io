# SETU-10 — The Ten Project Briefs

Each brief is a **starting thesis, not a specification**. Research the live service first; if the evidence contradicts a brief, follow the evidence and record why in `research/decisions.md`.

Every project needs, before any CSS is written:
- **The object** — the one thing the user has in their head. Design around it.
- **The fingerprint** — one deliberate, unusual, defensible decision a template would never make.
- **The baseline** — steps and seconds for the top 3 tasks on the official portal, counted by hand and written down.

---

## 01 — YATRA · IRCTC

**यात्रा — the journey**

### Thesis
> The object is the **journey**, not the train. And the real pain is not the twelve minutes of booking — it is the three days of waitlist anxiety and the ten-second Tatkal sprint.

Every IRCTC redesign on the internet redesigns the search form. The search form is not the problem. The problem is everything after you press Book.

### The object
A journey: *me and three others, Delhi to Patna, around the 14th, we can flex a day, two of us are over 60.*

### Killer features

**The Journey Ledger.** One card per journey, not one row per booking. It holds the PNR, the current status, the chart-preparation countdown, the coach position on the platform, boarding station, and — the part nobody builds — **a written plan for what happens if it does not confirm**, generated the moment you book, not after you panic.

**Confirmation Outlook.** A probability estimate for a waitlisted ticket, with its inputs visible (quota, class, days to departure, position, route). Labelled unmistakably as a model, never as railway data, with the confidence interval shown and a plain-language sentence: *"Roughly two in three tickets in this position on this route confirm. This is an estimate, not a guarantee."* Provenance chip: `Draft — verify`.

**Tatkal Rehearsal.** At 9:55 a.m. the product lets you do a full dry run — passengers pre-staged, berth preferences locked, payment method chosen, every keystroke practised. When the window opens, the real attempt is eight seconds and four keystrokes. This is genuinely useful, genuinely novel, and it demos beautifully.

**Family booking that understands Indian families.** Six passengers, different ages, senior-citizen berth logic, a child without a berth, one person's ID in a different name spelling, and a saved passenger list that does not silently expire.

**Disruption recovery.** Train cancelled, rescheduled, diverted, platform changed at 2 a.m. — a designed screen for each, with the refund path and the timeline.

### Agents
`Rasta` for "delhi to patna 14 tarikh" in any script → journey. `Pehredaar` for chart preparation, boarding reminders, and the "your waitlist moved" signal. `Jasoos` for the classic *"money debited, no ticket."*

### Fingerprint
Availability rendered as a **chart grid in the typographic idiom of a station departure board** — condensed caps, tabular figures, a rule-and-column structure any Indian recognises from a platform. In `rail` grammar it looks like the reservation chart pasted on a coach door. Same component, same data, in `card` grammar it becomes a scrollable comparison.

### Hardest problem
Waitlist ambiguity. The honest answer is uncertainty, and the design challenge is presenting uncertainty without either falsely reassuring someone or making them feel doomed. Solve this and the rest is easy.

### Baseline these three
Search-to-booked for a simple A→B journey · check PNR status · cancel and understand the refund.

### Guardrails
Never invent train numbers, timings, fares, availability or PNRs. All journey data in the prototype is `sample-data` treated. Never present the probability model as official.

---

## 02 — HISAAB · Income Tax e-Filing

**हिसाब — the reckoning, the account**

### Thesis
> Filing is one day. Tax is 365 days. And in 2026 the country is running **two legal vocabularies at once** — that gap is the product.

### The 2026 gift
The Income-tax Act, 2025 replaced the 1961 Act on 1 April 2026. "Tax Year" replaced the Assessment Year / Previous Year pair. Forms were renumbered. Returns for pre-April-2026 income still follow the old structure, so the portal carries both. Millions of people — and a great many professionals — are about to spend two years confused about which vocabulary applies to which year.

### Killer features

**The Rosetta Panel.** A persistent toggle on every screen: old-Act ⇄ new-Act terminology, with the mapping shown inline. *"Assessment Year 2026-27"* ⇄ *"Tax Year 2025-26"*, section 80C ⇄ its 2025-Act equivalent, old form number ⇄ new form number. Searchable in both directions. **This product does not exist and a lot of people need it.**

**Tax Home.** Not a dashboard. Five questions answered above the fold: *What needs my attention? What is already done? What is pending on someone else (employer, bank, deductor)? What changed since I last looked? What deadline actually costs me money?* Each with a rupee figure attached to inaction.

**The AIS Explainer.** The Annual Information Statement is a firehose. Turn it into three sentences: *"Three entries don't match what you'd expect. A bank has reported interest you may not have declared. One entry looks like a duplicate."* Every claim links to the exact AIS row. `Kagaz` reads it; the user decides.

**Refund Diagnosis.** Not a status string — a diagnosis. *"Your refund is held. The most common cause at this stage is a bank account that failed pre-validation. Here is how to check yours."*

**Document Shelf.** Tells you what you still need **before** you start, not on page four. Form 16, interest certificates, capital gains statements, home loan certificate, 26AS, AIS — with a "who do I ask for this" line for each.

### Personas that genuinely differ
Salaried single-employer · salaried multi-employer mid-year switch · freelancer with 44ADA · small business · investor with capital gains · senior citizen with pension and interest · first-time filer · the professional filing for ninety others.

### Agents
`Kagaz` reads Form 16 and salary slips **on-device** and explains them. `Sahayak` per-field. `Pehredaar` for advance-tax instalments and deadlines. `Patra` **does not** exist here — no drafting of anything with legal consequence.

### Fingerprint
Money rendered in a **ledger idiom** — ruled lines, tabular lining figures, right-aligned columns, a running balance — because that is the visual language of Indian accounting and it reads as competence to exactly the people who need to trust it.

### Hardest problem
Being useful without giving tax advice. The line: **explain the rule, show the user's data, never recommend a choice.** Every computed number carries a provenance chip and a "how this was calculated" expander. Never say "you should choose the new regime." Say "under the new regime this figure is X; under the old, Y; here is what drives the difference."

### Baseline these three
Find out what I owe or am owed · understand a notice · check refund status and know what to do about it.

---

## 03 — SUNWAI · CPGRAMS

**सुनवाई — a hearing, being heard**

### Thesis
> A grievance is a **case with a clock**, not a form submission. The failure loop is: file → wait → receive "Disposed" → not understand → give up.

### The object
An open case with a countdown, a department on the other end, and a ladder you can climb.

### Killer features

**The Eligibility Gate.** Thirty seconds, before anything else. Is this actually a CPGRAMS matter? Or is it an RTI request, a sub-judice matter, a service matter, a policy disagreement, or something for a different forum entirely? **Redirect the user to the right door before they lose thirty days finding out the hard way.** Turning the platform's exclusion list from small print into the first and most useful screen is the whole design move.

**The Ladder.** A visible escalation staircase — initial grievance, reminder, appeal, next authority — with days remaining at each rung, what each rung can actually do, and a one-tap draft for the next step. The user always knows which rung they are on and when the next one unlocks.

**Disposal Decoder.** The department writes officialese. Translate it. *"Disposed"* becomes *"The department has closed your grievance. That does not mean it was resolved."* Then: *"Here are your three real options, with what each costs you in time."*

**Evidence Kit.** Per grievance category, a checklist of what to attach — because a grievance without the right document is a grievance that gets closed.

**Draft with a diff.** `Patra` restructures what you wrote — adds the missing date, flags that you never stated what outcome you want, notes you have combined three separate issues into one — and shows it as a **diff against your words**. You accept or reject each change. It never invents a fact, never adds a claim, never signs your name to a sentence you did not write.

### Agents
`Patra` (with the diff discipline). `Rasta` for "bijli ka bill galat hai" → the right department. `Pehredaar` for the appeal window. `Bolti` — this product serves a lot of users who are angry, tired, and reading in their second language.

### Fingerprint
The case file as a **physical object**: a stamped cover sheet, a visible date stamp for every event, a margin timeline. Status is a rubber stamp, not a coloured pill. It looks like a file because it *is* a file, and that metaphor is instantly legible to every Indian who has ever visited a government office.

### Hardest problem
Helping people write better without putting words in their mouth. The diff is the answer. Enforce it structurally.

### Baseline these three
File a grievance in the right place · find out what happened to it · escalate when nothing happened.

---

## 04 — KHATA · GST

**खाता — the account, the books**

### Thesis
> GST is a **calendar and a risk radar**, not a portal of forms. And in 2026 the risk is no longer "did you file" — it is "did you notice a door closing permanently."

### The 2026 gift
GST 2.0 simplified the slabs from September 2025. But the portal hardened at the same time: a three-year statutory time bar now **permanently blocks** old periods, GSTR-3B auto-populated outward-liability fields became non-editable with corrections only via GSTR-1A, and the Invoice Management System became central to credit claims. Filing on estimates and reconciling later no longer works.

### Two front doors, one dataset
At entry: **"I run a business"** or **"I file for others."** These are not two skins — they are two information architectures, two default densities, two navigation models, two notification policies. A kirana owner must never see a CA's screen; a CA must never be onboarded.

### Killer features

**The Wall.** One screen. Every GSTIN × every return × every period, as a grid. Status by colour **and** icon **and** text **and** position. In the corner, one number: **the rupee cost of doing nothing today** — accumulated late fees and interest, updating live. That number is the entire product's argument.

**Time-Bar Alarm.** Loud, early, unmissable: which periods are approaching the three-year block, how many days remain, and what is permanently lost if you miss it. This is the highest-consequence, least-communicated fact in Indian GST right now.

**ITC Reconciler in one sentence.** A 2B-vs-books mismatch, explained the way you would explain it to a shopkeeper: *"Sharma Traders billed you ₹42,000 in June but hasn't filed their return, so you can't claim ₹7,560 yet. Here's a message you can send them."* Then, for the CA: the full reconciliation table, keyboard-navigable, exportable.

**Rate Migration Helper.** Post-GST-2.0, a lot of businesses still have stale rates in their masters. A checker that flags likely-misclassified items against the current structure — clearly labelled as a check, not an opinion.

### Agents
`Pehredaar` is the star here — deadline and consequence radar, ranked in rupees. `Kagaz` reads purchase invoices. `Sahayak` for the field-level explanation of terms that a small-business owner has never had explained.

### Fingerprint
A **wall calendar** as the primary navigation object, rendered in the visual language of an Indian office wall planner — month grid, filing deadlines as marked days, a red thread for the time-bar horizon. In `rail` grammar it becomes a dense compliance matrix; the calendar and the matrix are the same component.

### Hardest problem
Progressive complexity that does not condescend. The rule: **the simple view never hides a consequence.** It may hide detail; it may never hide risk.

### Baseline these three
Know what I owe and by when · file a nil return · understand why my ITC doesn't match.

---

## 05 — BHAVISHYA · EPFO

**भविष्य — the future**

### Thesis
> This is the most emotionally loaded money in an Indian household, and the portal treats it like a database table. Make it a **life story**.

### The 2026 gift
EPFO 3.0 rules took effect on 29 June 2026 under the CITES platform: UPI- and ATM-based withdrawal, higher auto-settlement limits, member self-correction of personal details, reduced dependence on the employer. Rollout is phased and availability varies by region. The mental model is shifting from *"apply and wait three months"* to *"money I can reach"* — and no interface has caught up to that shift.

### Killer features

**The Timeline.** Every employer, every month, every contribution, every **gap**, as a scrollable life story. Interest compounding is visible as it accrues. You can see the three months in 2019 when your employer stopped depositing. You can see the job you forgot you had. This is the feature people will screenshot and send to their family.

**Gap Detective.** *"March 2019 shows no contribution from Infosys. This usually means one of four things. Here is how to check which, and here is the exact escalation if it's the employer's fault."* Concrete, named, actionable.

**Claim Weather.** Before you file a claim, a pre-flight check of the seven things that actually cause rejection: KYC not verified, name mismatch against Aadhaar, date-of-birth mismatch, bank account not seeded, Aadhaar not linked to UAN, exit date not marked by the employer, a previous transfer still pending. Each with a fix path. **Claim rejection after a two-month wait is the single most demoralising experience in Indian social security.** Prevent it.

**Withdraw vs Keep.** A calculator, not an adviser. *"₹1,00,000 withdrawn today. At the current rate, that amount would have become approximately ₹X by age 58. Here is the arithmetic."* Shows the maths. Makes no recommendation. Names no "right" answer.

**The Passbook.** Rendered as an actual passbook — ruled lines, running balance, employer and employee columns — because that is the object in the user's head, and because it prints perfectly on A4, which is what people actually want.

### Agents
`Bolti` matters enormously here — a large share of EPF members are not comfortable readers. A spoken three-sentence summary of "where is my money" is transformative. `Jasoos` for claim-status opacity. `Pehredaar` for KYC gaps and nomination gaps.

### Fingerprint
The passbook. Not a card, not a chart, not a dashboard — a passbook, with the typographic and ruling conventions of a real one, that prints.

### Hardest problem
Never fabricating a balance. Every figure in the prototype is unmistakably sample data, with the treatment visible even in a screenshot — because these screenshots will be shared out of context.

### Baseline these three
See my balance and contributions · check why a claim is stuck · update KYC.

---

## 06 — VIDHI · MCA

**विधि — law, method, procedure**

### Thesis
> MCA serves **two entirely different populations** through one maze. Split them at the door.

**Filers** — company secretaries, chartered accountants, directors — are deadline-driven, form-number-fluent, and want density and speed.

**Lookers** — journalists, investors, job candidates, due-diligence teams, landlords checking a tenant company, ordinary citizens checking whether a company is real — want to *understand an entity* and have no idea what a form number is.

Today both get the same interface. That is the whole problem.

### Two products, one repo

**Compliance Cockpit** (filers). Entity → obligations → due dates → the form → DSC → SRN tracking. Every obligation carries a **consequence panel**: what breaks, what it costs, who becomes personally liable, if you miss this. Save-and-resume that actually survives. Role switching for professionals managing forty entities. Dense tables, keyboard shortcuts, bulk actions, `rail` grammar by default.

**Company Lens** (lookers). Search a company; get a readable dossier: who runs it, since when, when it was incorporated, its status, its registered office, charges registered against it, related entities through common directors, and honest red flags — struck off, dormant, charges outstanding, directors disqualified. **Every single fact links to the source document.** No inference presented as fact.

Company Lens is the demo moment. It is a product ordinary people would actually use, built from public data that is already there but effectively unreachable.

### Killer features

**DSC/DIN Rescue.** The single most hated step in Indian corporate compliance — driver installation, browser compatibility, token errors, expired certificates, emSigner. A diagnostic flow that identifies which of the eleven common failure causes you have hit, with a fix for each. Deeply unglamorous. Enormously valuable.

**The Fee Explainer.** MCA fees are computed from authorised capital, delay periods and form type, and are opaque before you commit. Show the computation, with the inputs, before payment.

**Name Reservation Reality Check.** Before you submit a name, check it against the actual rejection reasons — resemblance, prohibited words, trademark conflicts — with honest odds and a plain explanation.

### Agents
`Kagaz` reads a filed document and summarises it in plain language for the Lens side. `Pehredaar` for compliance calendars. `Sahayak` for form-field explanation. `Rasta` for "how do I change my company address."

### Fingerprint
Company Lens presents an entity as a **single-page dossier in the typographic idiom of a printed annual report** — serif headings, a fact column, a source column. It is designed to be printed and handed across a table, because that is what due diligence actually looks like.

### Hardest problem
Two front doors without two codebases. The protocols make this tractable: same data layer, same components, radically different grammar, density, navigation and terminology per door.

### Baseline these three
Find out if a company is real and who runs it · file a routine annual form · figure out what a company owes and by when.

---

## 07 — PEHLA GHANTA · National Cyber Crime Reporting

**पहला घंटा — the first hour**

### Thesis
> **The interface is a stopwatch.** This product is a different species from the other nine and it should feel like it.

### The mechanics, grounded
Reporting runs through I4C (MHA): the 1930 helpline and cybercrime.gov.in, backed by CFCFRMS and the Samanvay data-sharing tool. Fast reporting triggers holds at receiving banks before the money is layered away — the golden-hour principle. An MHA/I4C SOP from January 2026 provides that banks should restrict only the disputed amount rather than freezing an entire account. An FIR at a police station under BNSS is a **separate step** from the portal complaint, and both matter.

Recovery odds fall off a cliff with time. **Minutes are the product.**

### Killer features

**Minute Zero.** There is no homepage. The landing page is one question in enormous type:

> **Has money left your account?**
> **[ YES — right now ]** **[ No / not sure ]** **[ Something else happened ]**

Tap YES and a clock starts running. The screen becomes: `1930` as a live `tel:` link, and the six things to do while you are on hold — hang up on the caller, do not install anything they asked you to, screenshot the transaction, note the UTR, do not pay a "release fee", keep the phone free. Read aloud on request, in the user's language, at 22 words per sentence.

No navigation. No hero. No branding. No cookie banner. Nothing that costs a second.

**Evidence Vault.** Capture screenshots, SMS, UTRs, caller numbers and app names **locally, with timestamps and hashes**, before panic makes you delete the WhatsApp thread. Stays on the device. Exports as a single evidence bundle when you are ready to report.

**The Script.** Literal sentences to say — to the bank, to the helpline, at the police station. *"I want to report an unauthorised transaction. Please place a lien on the disputed amount only. My complaint reference is ____."* People freeze on the phone. Give them the words.

**Frozen Account Helper.** For the enormous and almost entirely unserved population of people whose own accounts got frozen because fraud money passed through them: what happened, why, the documents to gather, whom to write to, what to ask for in writing, and how long it typically takes. Nobody builds this.

**Digital Arrest Panic Card.** One screen, shareable in one tap, designed to be forwarded to a relative who is on the phone with a "CBI officer" right now: *No agency in India arrests anyone over a video call. No agency asks for money to clear your name. Hang up. Call 1930.* Large type, no scrolling, works with no data connection once loaded.

### Copy discipline — non-negotiable
Never *"you should have been more careful."* Never *"unfortunately."* Never blame. Never a red alarm aesthetic — this person's heart rate is already at 140. Calm, load-bearing typography, one amber accent, generous whitespace. The design job is to lower arousal enough that the user can follow six instructions.

### Agents
**None in the emergency path.** Static, verified, pre-written, instantly available. Latency and certainty beat cleverness when the money is moving. `Kagaz` and `Sahayak` may assist in the calmer, post-report branch only.

### Fingerprint
A running stopwatch as the primary UI element, and a page with **zero navigation** until the emergency branch resolves. Every other product on the internet would have put a nav bar there.

### Hardest problem
Emotional intelligence at speed. Test this with real people under simulated stress and watch where they freeze. Then remove whatever caused the freeze.

### Baseline these three
Report money-out fraud · find out what to do in the first ten minutes · check the status of a report.

### Guardrails
Collect the minimum. Everything else stays local. Never store an Aadhaar number. Never log evidence content. Make the data-minimisation visible on screen — it is the reason a frightened person will trust you.

---

## 08 — EK · UMANG

**एक — one**

### Thesis
> **The biggest information-architecture experiment of the ten.** Government by intent, not by ministry. One box. The user should never need to know which department owns what.

### Killer features

**The Intent Engine.** One input. Typed or spoken. Any of the 22 languages. Native script or Roman. Misspelled. Code-mixed. It returns **tasks**, not departments.

- *"pf paisa"* → check PF balance
- *"gaadi ka challan"* → challan lookup
- *"बिजली का बिल"* → electricity bill payment for your state
- *"licence renew karna hai"* → driving licence renewal, with eligibility check
- *"pension kab aayegi"* → pension status

Build the alias table by hand from real search behaviour. This is unglamorous manual work and it is the entire product.

**Life Events.** The genuine innovation. Government tasks do not arrive one at a time; they arrive in bundles, triggered by life:

*I turned 18 · I got married · I moved city · I had a baby · I bought a vehicle · I started a business · I lost my wallet · I lost my job · **My father passed away***

Each is a **dependency-ordered checklist across ministries** — you cannot do X until Y is done, and here is Y. The bereavement bundle in particular (death certificate → then succession → then bank → then PF nomination claim → then insurance → then property → then Aadhaar and PAN closure) is one of the most humane things anyone could build for Indian citizens, and it does not exist anywhere.

**The Handoff Contract.** EK must never pretend to own services it does not own. Every handoff shows four things: where you are going, what you will need when you get there, what to bring back, and a receipt of the handoff so you can find your way back. Handoffs are where cross-government products die; treat the handoff as a designed screen, not a link.

**Family Shelf.** With explicit per-person consent, one place that remembers *"I handle my mother's pension and my son's scholarship."* Separate profiles, separate consent, separate data, one navigation. Consent is DPDP-shaped: purpose-specific, itemised, withdrawable in one tap, with a visible record of what was shared and when.

### Agents
`Rasta` is the entire product. `Bolti` for spoken navigation. `Pehredaar` across all linked services.

### Fingerprint
**A product with almost no home page.** One input, three recent tasks, and nothing else — the anti-portal. The restraint is the statement, and it is exactly the opposite of what every government super-app does.

### Hardest problem
Search that genuinely handles code-mixed, transliterated, misspelled Indian input. Do not hand-wave this with embeddings. Build the alias table, measure recall on a hand-written test set of 300 real queries, and publish the number.

### Baseline these three
Find the right service for a stated need · complete one cross-ministry task · come back and find what you did last month.

---

## 09 — SARATHI · Parivahan Sewa

**सारथी — the charioteer, the driver**

### Thesis
> Nobody wakes up wanting *"Form 2 under the CMVR."* They wake up having **a situation**.

### Entry by situation, not by service

*I'm turning 18 · I bought a used vehicle · I sold my vehicle · I got a challan · I lost my licence · I'm moving to another state · My RC expired · I need an NOC · My vehicle was scrapped · Someone else's challan is showing on my vehicle*

That last one is real, common, and enraging, and nobody has a path for it.

### Killer features

**The Used-Vehicle Trap Detector.** Ownership transfer is where Indians get financially destroyed: challans, liabilities and insurance obligations follow the RC, not the person. A pre-purchase check (what to verify before you pay), and a post-purchase transfer tracker with a countdown and the **exact escalation path if the seller stalls** — including what to do when the seller has vanished. This alone justifies the project.

**Challan Truth.** One search across the e-challan and state systems. Then the harder, more useful question: **"is this actually mine?"** — wrong vehicle number, camera misread, vehicle already sold, duplicate entry, challan against a stolen plate. With the dispute path for each.

**Appointment Reality.** RTO slot booking with the thing the official flow never gives you: a **physical checklist of what to carry**, printed, in your language, with document originals versus copies distinguished, and the realistic answer to "how long will I be there."

**Licence Lifecycle.** One timeline from learner's licence through renewal at 40 and 50, with the medical certificate requirement surfaced *before* you book, not at the counter.

**Vehicle Passport.** Everything about one vehicle in one place: RC, insurance expiry, PUC expiry, fitness, permit, hypothecation status, challan history, and a single "what expires next" line.

### Agents
`Kagaz` reads a challan photo or an RC and extracts the details. `Rasta` for situation routing. `Pehredaar` for the four expiries that matter (insurance, PUC, fitness, permit) and for the transfer countdown.

### Fingerprint
The **number plate as an input control** — a component typographically and dimensionally modelled on an Indian plate, with state-code-aware formatting and validation, that a user recognises instantly and can fill without instruction. Small idea, enormous usability payoff, and completely unmistakable.

### Hardest problem
State fragmentation. Rules, fees and processes genuinely differ across states. **Do not paper over this.** Detect or ask for the state early, then be explicit about what is national and what is state-specific — and where the prototype does not know, say so.

### Baseline these three
Check and pay a challan · start a transfer of ownership · renew a licence.

### Language note
Use Indian terminology throughout: *licence*, *RC*, *challan*, *NOC*, *hypothecation*, *fancy number*, *fitness*, *PUC*. Not "driver's license", not "vehicle title", not "registration renewal."

---

## 10 — JAANKARI · RTI Online

**जानकारी — information, knowing**

### Thesis
> **Most RTI applications fail before anyone reads them** — wrong authority, wrong portal, vague question, asking for opinions instead of records. The product's job is to prevent failure, not to prettify a form.

### Killer features

**The Jurisdiction Gate — screen one.** Before anything else: *which authority?* The RTI Online portal serves Central Government authorities; State authorities have their own portals. A user who does not know this loses thirty days and a fee.

So make it the first and best screen: a searchable authority finder that answers honestly — *"This portal cannot serve the Maharashtra Revenue Department. Here is Maharashtra's RTI portal."* **Turn the platform's biggest limitation into its most useful feature.** That inversion is the whole design thesis.

**The Question Quality Meter.** Not a score out of ten — a **diagnostic**, with citations:

- *Asks for an opinion or a reason rather than a record* → the Act covers information held, not justifications. Here is how to rephrase.
- *Covers more than one subject* → likely to be transferred or rejected. Split it.
- *No time period specified* → the authority can respond with anything or nothing.
- *May fall under an exemption* → here is which one and why it might apply.
- *Exceeds the character limit* → here is what moves to an annexure.

Each diagnostic cites the provision. None of it says "AI suggests." It is a rules engine with a language model doing the phrasing, not the reasoning.

**The 30-Day Clock.** A visible statutory timer from the moment of filing. On day 31, the First Appeal draft is **already prepared and waiting** — pre-filled with the application reference, the dates, and the grounds. The user reviews and sends. Most people miss their appeal window simply because nobody told them it opened.

**Fee & Waiver, with dignity.** The BPL fee-waiver path is treated as a first-class flow, not a checkbox buried in fine print. No extra friction, no additional justification, no visual othering.

**The Trail.** Application → response → appeal → second appeal, as a single readable thread with every document, every date, and every deadline. Six months later you can reconstruct what happened, which is exactly when you need to.

### Agents
`Patra`, with the strictest possible discipline: it restructures your question, never invents a claim, never asserts a legal position, always shows a diff. `Pehredaar` for the 30-day and appeal clocks. `Bolti` for the many users reading in their second language.

### Fingerprint
**Paper and ink.** A palette of manila, ink-blue and rubber-stamp violet. Status rendered as a stamp. A physically ticking clock component. It looks like a file that a citizen filed, because that is the dignity of the thing — RTI is a citizen exercising a statutory right over the state, and the interface should feel like it knows that.

### Hardest problem
Helping someone write a better question without writing it for them, and without ever asserting a legal position. The diff, the citations, and the rules engine are the answer. `Patra` phrases; it does not reason.

### Baseline these three
Work out whether this portal can help me at all · file a well-formed request · file a first appeal.

---

## Cross-cutting: the demo package

Each project ships:

**A 90-second script** with the exact click path. Not a feature tour — one user, one real problem, start to finish, with the before/after number stated out loud.

**The before/after table.** Steps and seconds on the official portal versus this one, with the measurement method disclosed. This is the only number that matters and it must be honest — including where you did *not* improve.

**A `/judge` route.** Live toggles for the three innovations, so a reviewer can flip the grammar, switch the register, scan the Nagrik Profile QR, and kill the agent layer to watch the product still work.

**An honest "what we didn't solve."** The real constraints, the things the prototype fakes, the questions the research could not answer, and what you would build next with more time. Every experienced reviewer looks for this section first. Its absence is the tell.
