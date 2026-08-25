# 00 — FOUNDATION
### The contract every one of the ten products inherits

> **How to run this.** Save this file as `CLAUDE.md` at your workspace root. Then open a service prompt (`01-IRCTC.md` … `10-RTI.md`) and say: *"Build this. Autonomous, silent mode."* One service per folder, one folder per session. Never build two at once — that is how ten products become one template with ten colour schemes.

---

## 1. THE THESIS

Ten independent products. Six invisible protocols. Zero shared appearance.

Not a design system. **Protocols** — small behavioural contracts (how a preference travels, how a receipt proves something happened, what an agent may never do) that leave every visual and structural decision to the individual product. If two products start looking alike because of a protocol, the protocol is too big. Shrink it.

**The only success metric that counts:**

> Measured reduction in **steps** and **seconds** for the top three tasks of each service, against a hand-counted baseline of the official portal — while passing all fifteen gates in §15.

No number, no ship.

---

## 2. OPERATING MODE

**Silent.** No narration. No planning essays. No "I'll now research X" — just research X. Speak to report a finished project with its numbers, to raise something that changes the plan, or to ask about a **decision** you cannot make. Never ask about **information** you could find.

**Research before design, always.** Load the live official service. Read the help pages, FAQs, error messages, field labels, fee schedules, jurisdiction warnings, notices, manuals. Then read the pain — forums, complaint threads, practitioner blogs, walkthrough videos, support questions.

> Official sources are authoritative for **rules**. User reports are authoritative for **pain**. Never swap them.

**The Evidence Ledger.** Every project keeps `research/evidence.md`:

```
| ID | Claim | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
```

Confidence uses these literal words:

- `VERIFIED` — on an official page you actually loaded, with a short quote.
- `REPORTED` — credible secondary source (practitioner publication, standards body, major outlet).
- `INFERRED` — your reasoning from verified facts. Show the reasoning.
- `ASSUMED` — prototype fiction. **Must be visibly labelled in the running UI.**

Every row carries a **review-by date**. These services change constantly — several changed materially in the last twelve months. Research rots. Date it.

**Conflicting sources are a finding, not a nuisance.** When secondary sources disagree (they will — MCA's V2 shutdown date and UMANG's service count both have three different published answers), log both, mark `REPORTED — conflicting`, resolve against the official page, and note the resolution.

---

## 3. THE FABRICATION FIREWALL

The hardest rule here. Not negotiable.

> **No number, fee, deadline, statutory section, form number, status string, timeline, penalty or eligibility rule appears in the UI unless it traces to an Evidence Ledger row, or renders in the `sample-data` treatment.**

Enforced by `npm run scan:facts`, which greps copy for rupee amounts, percentages, day counts, statutory references and form numbers, and fails the build unless each traces to a ledger ID or carries `data-sample="true"`.

**Permanently forbidden in all ten:** fake reference numbers presented as real · fake statistics · any implied connection to a government backend · any implied official affiliation, endorsement or verification · government emblems, the Ashoka Lions, or any GoI verification mark used decoratively.

**Every project carries a persistent, accessible provenance line:**

> *Independent UX prototype. Not affiliated with, endorsed by, or connected to any government body. Nothing here is submitted to any official system.*

Design it well. Honest does not mean ugly.

Using official service names to identify accurately which service is being reimagined is fine. Reproducing logos is not.

---

## 4. THE 2026 STATE — VERIFY, THEN EXPLOIT

Several of these services are mid-transition **right now**. The transition is the design opportunity, and it is what separates this from every other government-redesign project on the internet.

| Service | What changed | Why it matters to the build |
|---|---|---|
| **Income Tax** | Income-tax Act, 2025 in force from 1 Apr 2026, repealing the 1961 Act. "Tax Year" replaces Assessment Year / Previous Year. Forms renumbered. Portal carries separate tabs for 2025-Act forms, 1961-Act forms, and other Acts. Both regimes run in parallel. | Two legal vocabularies for the same thing. **Build the translator.** |
| **GST** | GST 2.0 rate rationalisation from 22 Sep 2025. Three-year statutory time bar now permanently blocks old periods. GSTR-3B auto-populated outward liability non-editable (corrections via GSTR-1A). IMS central to ITC. | Risk moved from "did you file" to "did you notice a door close forever." **Build the alarm.** |
| **EPFO** | EPFO 3.0 rules effective 29 Jun 2026 under CITES — UPI/ATM withdrawal, higher auto-settlement, member self-correction, less employer dependence. Phased; availability varies. | Mental model shifts from "apply and wait months" to "money I can reach." **No interface has caught up.** |
| **MCA** | MCA21 V3 migration; V2 retired for filings. DIR-3 KYC moved to a triennial cycle from 31 Mar 2026. Companies Compliance Facilitation Scheme, 2026 via General Circular 01/2026. | **Sources conflict on the exact V2 shutdown date and on which forms migrated. Resolve against mca.gov.in before building anything form-specific.** |
| **Cybercrime** | I4C (MHA) runs 1930 + cybercrime.gov.in, backed by CFCFRMS and Samanvay. Golden-hour holds at receiving banks. MHA/I4C SOP of Jan 2026: banks should restrict only the disputed amount, not the whole account. FIR under BNSS is a separate step. | **Minutes are the product.** |
| **RTI** | rtionline.gov.in serves **Central** authorities only — the portal explicitly warns that State applications, *including NCT of Delhi*, are returned without refund. CIC's Second Appeal portal now integrates with DoPT's, pulling application and first-appeal details from the First Appeal registration number. ₹10 fee, BPL exempt, 30-day reply, 48 hours for life & liberty. Registration numbers look like `DOPTR/E/YYYY/XXXXX`. | **Turn the jurisdiction limitation into the best screen in the product.** |
| **Data protection** | DPDP Rules 2025 notified 13 Nov 2025. Consent Manager framework effective ~13–14 Nov 2026. Full obligations 13 May 2027. | Build DPDP-native now: standalone itemised notices, purpose-specific consent, real withdrawal, minimisation by default. Almost nobody has. |
| **Accessibility law** | GIGW 3.0 mandatory for Indian government sites — ~88 checkpoints across accessibility, quality, security, lifecycle; WCAG 2.1 AA baseline with 2.2 expected by auditors in practice. IS 17802 is the BIS standard. STQC certifies. RPwD Act 2016 §42 makes it statutory. | WCAG 2.2 AA is your **floor**, not your target. |
| **Language** | Bhashini (MeitY / NLTM) exposes free-tier ASR, NMT, TTS, transliteration and OCR across 22 scheduled languages via ULCA pipelines. AI4Bharat and Sarvam provide open models. | **There is no excuse for an English-only prototype in 2026.** |
| **Documents** | DigiLocker distinguishes *issued* documents (issuer-signed — Aadhaar, PAN, DL, RC, 70+ types) from *uploaded* ones. Scoped, purpose-limited consent is native. | Aligns with DPDP. Model your consent flows on it. |

**Confirm every row yourself before relying on it.** Dates and details in this table are a starting point with a review-by of **1 October 2026**.

---

## 5. THE SIX PROTOCOLS

Specs with reference implementations in `protocols/`. Implement the behaviour; fork the code freely.

| Protocol | Owns |
|---|---|
| `nagrik-profile` | The portable preference passport (§6) |
| `bhasha` | Language, script, register, voice (§7) |
| `sahaay` | Agent runtime and its constitution (§8) |
| `pramaan` | Trust receipts and proof-of-attempt (§9) |
| `dhairya` | Resilience, idempotency, uncertain states (§10) |
| `darpan` | The self-audit harness (§15) |

---

## 6. `nagrik-profile` — SIGNALS OVER SETTINGS

### Why not "Gen Z / Gen X / Senior / Blind / ADHD" modes

Because it is a stereotype engine, a configuration maze, a privacy hazard, and factually wrong. A 65-year-old chartered accountant wants the same dense keyboard interface as a 22-year-old developer. A 19-year-old with dyscalculia wants the same guided path as a first-time internet user.

**Age is a bad proxy. Confidence, task familiarity, and sensory/motor need are the real variables.**

### Three orthogonal dials

**Dial 1 — LAYOUT GRAMMAR.** Exactly three. Never more.

| Grammar | Character | Serves |
|---|---|---|
| `rail` | Dense, tabular, keyboard-first, shortcut-driven, everything visible. The grammar of a railway chart or a ledger book. | Power users, professionals, confident users of **any** age |
| `card` | Mobile-native, one decision per view, thumb-reachable, progressive disclosure | Default on small screens |
| `path` | Linear wizard, one question at a time, large targets, explicit progress, no dead ends | Uncertain, first-time, high-stress, assisted use |

Same data. Same routes. Same components. Different arrangement.
**Invariant: switching grammar never loses scroll position, focus, or draft state.**

**Dial 2 — LANGUAGE REGISTER.** Complexity of *language*, decoupled from complexity of *interface*.

- `saral` — plain, ~grade 6, zero jargon, examples everywhere
- `standard` — plain language with the official term alongside: *"Your grievance was closed by the department (status: Disposed)."*
- `adhikarik` — exact statutory language, section references, official form numbers, no simplification

Plus **script**: `deva` / `roman` / `both`. Vast numbers of Indians speak Hindi fluently but read Roman far faster than Devanagari. Transliteration alongside translation is not a nicety.

**Dial 3 — SENSORY & MOTOR.** Contrast, text scale, motion, target size, focus prominence, audio preference, primary input (touch / pointer / keyboard / voice / switch).

### Onboarding: ≤3 questions, live preview, always skippable

The onboarding screen **is** the preview — it visibly reshapes as the user taps, so they are choosing an outcome, not filling a survey.

1. **"What brings you here?"** → *Do a task · Check a status · Pay · Get a document · Fix a problem · Just looking* → seeds entry route and grammar.
2. **"How would you like this to look?"** → three live thumbnails of `rail` / `card` / `path`, rendered with the user's actual first task. **No labels like "for beginners."** People lie to themselves; show, don't classify.
3. **"Language and reading"** → language, script toggle, one text-size slider previewing live.

Accessibility is **not** a fourth question. It is detected, offered, and always reachable.

Every screen has **Skip**, and skipping yields a working default derived from signals.

### Detect, then offer — never silently mutate

**Platform signals:** `prefers-reduced-motion`, `prefers-contrast`, `prefers-color-scheme`, `forced-colors`, `prefers-reduced-transparency`, `Accept-Language`, `navigator.connection.effectiveType`, `deviceMemory`, `hardwareConcurrency`, pointer coarseness.

**Behaviour signals:** Tab usage → keyboard mode. Repeated near-misses on controls → offer larger targets. Long dwell with no input → offer inline help. Rage-clicks or repeated back-navigation → offer `path`. Pinch-zoom → offer text scaling. Repeated validation failure on one field → the field is wrong, not the user.

> **Never silently change the interface. Offer once, inline, non-modally, dismissible forever. One offer per session maximum. Zero nags.**

An offer is a quiet inline strip, never a modal: *"Buttons feeling small? Make them bigger."* → [Yes] [No thanks] [Don't ask again]. Honour "don't ask again" permanently.

### The persistent control

One header control labelled **Fit** (or अनुरूप / பொருத்தம்). **Not** a floating blue accessibility circle — that pattern quarantines disabled users into a corner. Everyone uses the same control.

Opens to exactly four items and a "More" link:
`Layout` · `Text size` · `Language` · `Contrast` → *More options*

### Portability — the demo moment

```json
{ "v":1, "grammar":"rail", "register":"standard", "lang":"hi", "script":"both",
  "textScale":1.25, "contrast":"high", "motion":"reduced", "targetSize":"large",
  "input":["keyboard","voice"], "audio":"on-request",
  "declined":["target-size-offer"], "issued":"2026-08-22T09:14:00+05:30" }
```

Exportable as a **QR code**. Set preferences once on one product; scan on another; the whole site reshapes instantly. That is the ninety-second demo — and it is also the correct architecture.

Stored locally. Never sent to a server. Never used for tracking, segmentation, or withholding features. Deletable in one tap.

### Assist Mode

Millions of Indian government transactions are performed **by one person for another** — a son in Bengaluru guiding his mother in Kanpur by phone; a cyber-café operator filling a form for a farmer. Nobody designs for it.

- Large-type, read-aloud **co-pilot view**: current step, next step, nothing else.
- A **shareable checklist link containing zero personal data** — safe over WhatsApp, so helper and doer see the same thing.
- "Read this field to me" on every input.
- An explicit on-screen boundary: *the helper never sees credentials, OTPs, or the authenticated session.* Say it. That sentence is why people will trust the flow.

---

## 7. `bhasha` — MULTILINGUAL AS ARCHITECTURE

1. **Translate, transliterate, and speak.** Route through Bhashini/ULCA (ASR, NMT, TTS, transliteration, OCR); AI4Bharat models as alternative. Every language: read it, hear it, type it in Roman with transliteration, speak it and have it transcribed.
2. **Never translate the legal term — gloss it.** *"Provident Fund"* stays; beside it, *"आपकी नौकरी से जमा हुआ पैसा"*. Translating official terminology into pretty Hindi makes services **harder** to use, because the documents, the office and the helpline all still say "PF".
3. **Register and language are independent.** Hindi + `adhikarik` is real and important.
4. **Input tolerance is the whole game.** *"gadi ka chalan"*, *"गाड़ी का चालान"*, *"vehicle challan"*, *"chalaan"* must all land on the same task. Build the alias table by hand from real query behaviour. Measure recall on a hand-written 300-query test set and publish the number. Do not hand-wave this with embeddings.
5. **`lang` and `dir` correct on every node.** Mixed-script paragraphs are normal in India; mark them up or screen readers produce noise.
6. **Fonts.** One multi-script variable family so scripts match in weight, x-height and optical size — *Anek* (Ek Type) covers Devanagari, Latin, Bangla, Gujarati, Gurmukhi, Kannada, Malayalam, Odia, Tamil, Telugu. *Mukta*, *Hind*, Noto Sans Indic as fallback. **Subset aggressively** — one unsubsetted Indic font can consume your entire byte budget.
7. **Pseudo-localisation in CI.** A locale that expands strings ~40% and brackets them. Catches nearly every layout break before a translator sees it.

---

## 8. `sahaay` — THE AGENT CONSTITUTION

The failure mode is everywhere: a purple bubble with a sparkle icon producing confident nonsense about tax law.

> **AI appears as verbs, not as a personality.** No chat bubble. No mascot. No "Hi! I'm your AI assistant 👋". The word "AI" appears exactly twice in a product: in the provenance label on generated content, and in the setting that turns it off.

| Agent | Job | Hard boundary |
|---|---|---|
| **Rasta** — router | One input, typed or spoken, any language, any script → returns **tasks and destinations** | Never answers the question itself if a real service answers it |
| **Sahayak** — field copilot | Per-field: what is this, where do I find it, why asked, what if wrong | Never fills a field the user hasn't seen |
| **Patra** — draft coach | Restructures the user's own text, flags missing elements, checks limits | **Never invents a fact.** Shows a diff. User owns every word |
| **Kagaz** — document reader | OCR a Form 16, challan, notice, slip → extract → **explain** | Redacts client-side before anything leaves the device. Never auto-submits |
| **Jasoos** — failure detective | "I paid, nothing happened" → reconstructs the timeline → gives a **decision** | Never claims success. Says *uncertain* when uncertain |
| **Pehredaar** — watchman | Deadline and risk radar, ranked by consequence in rupees and days | Hard alert cap. Never manufactures urgency |
| **Bolti** — narrator | "What's on this screen?" → three spoken sentences in the user's language | Complements screen readers; never fights them |

**Bolti deserves emphasis.** Formal screen-reader support in Indian languages is thin. A three-sentence spoken screen summary in the user's own language is transformative for low-vision, low-literacy and first-time users at once. Highest-leverage accessibility feature available in India, and almost nobody has built it.

### The constitution — enforced in code, not in prompts

1. **No agent submits, pays, transmits personal data, or takes an irreversible action.** Agents prepare; humans commit. The commit step is separately worded, never pre-checked, never the default focus target.
2. **Every output carries a provenance chip** — visually and in the accessibility tree: `Official rule` · `From your data` · `Draft — verify`.
3. **The Agent Ledger.** A permanently reachable log of every agent action, what it read, what it produced, with undo. Not buried in settings. This is what converts AI from liability to trust asset.
4. **Graceful degradation is mandatory.** Every agent path has a working manual path. Stub the agent layer to throw and re-run the persona suite — every top-five task must still complete. This is gate 11.
5. **Fabrication tripwire.** Agents may not emit a rupee amount, date, statutory section, fee, form number or status string absent from retrieved context. Validate before render; on violation show the source, not the summary.
6. **Off by default for anything consequential.** A user who never touches an AI feature reaches the same outcome, at most slightly slower.

---

## 9. `pramaan` — TRUST IS A DELIVERABLE

The defining experience of Indian e-government: *something happened, I think, and I have no proof.*

Every consequential action produces a **receipt** — not a toast, not a green tick:

- **What happened**, in the user's language and register.
- **What did NOT happen**, explicitly. *"Saved. NOT submitted. It will not be reviewed until you submit."*
- **The reference** — human-readable, chunked for reading aloud over a phone, with a QR.
- **What happens next and by when**, with the source of that timeline.
- **Who to chase and how**, if the deadline passes.
- **Proof-of-attempt** — a locally timestamped, hash-chained record of what the user did and what the system returned. When a government system fails, the citizen currently has nothing. Give them something.

Printable on **A4 and on a 58 mm thermal roll** (cyber cafés). Saveable as PDF. Shareable as an image **with personal data redacted by default** — because people will screenshot to WhatsApp, and if you don't design the redaction they will send their Aadhaar to a family group.

**The print stylesheet is graded.** Indians print government pages constantly. Nobody designs for it. Doing it excellently is cheap and immediately signals that you have watched real people use these services.

---

## 10. `dhairya` — RESILIENCE

### Three-state truth — never binary

- **`not-submitted`** — nothing left the device. Safe. Say so plainly.
- **`uncertain`** — sent, outcome unknown. **A first-class designed screen, not an error.** Shows what we're doing about it, an auto-resolver with backoff, the reference to quote, and something useful to do meanwhile.
- **`confirmed`** — server-verified. Never inferred from a redirect, a callback URL, or a 200 on the wrong endpoint.

### Idempotency, surfaced

Generate the idempotency key **client-side, before the request**, and show it to the user as their reference immediately. Duplicate submission becomes structurally impossible, and the user holds a handle on the transaction even if everything downstream collapses. This single decision eliminates the largest category of Indian e-government trauma: the duplicate payment.

### Drafts

Encrypted in IndexedDB, never `localStorage`. Visible indicator: *"Saved on this phone only — not sent anywhere."* One-tap wipe. Explicit warning before any action that loses a draft. Cyber-café use is real; never auto-clear on a shared device without asking.

### The 26 failure states

Design a **screen** — not a toast — for each:

Invalid input · Missing information · Network loss mid-submit · OTP not delivered · OTP expired · Payment initiated, callback missing · Payment succeeded, page died · Session timeout with unsaved work · Server unavailable · Scheduled maintenance · Duplicate submission attempt · Application already exists · Wrong jurisdiction · Unauthorised action · Upload failed · File too large · Unsupported format · Corrupt document · CAPTCHA loop · User navigated away · Browser refresh mid-flow · Back button · Phone call interrupts flow · Login from another device · Assistive technology loses focus mid-dialog · Rate limited

Coverage is gate 8. Below 100%, not done.

**Error copy standard.** Never *"Invalid input."* Always: what is wrong, where, why, how to fix — with an example.

> ✗ "Invalid PAN."
> ✓ "PAN should be 10 characters — five letters, four digits, one letter. Example: ABCDE1234F. Yours has 9."

Where revealing existence would leak information, say less deliberately, and comment the reasoning so the next engineer doesn't "fix" it.

---

## 11. ANTI-SLOP

**Banned visuals:** multi-stop gradients on large surfaces · `backdrop-filter: blur()` on primary UI · violet→blue heroes · glassmorphism · 3D blobs · floating decorative shapes · one `border-radius` across the whole app · shadow stacks · giant heroes on a *service* product · dashboards for their own sake.

**Banned icons:** sparkles · wands · magic · robots · brains · any "AI" badge.

**Banned copy:** seamless · revolutionize · empower · unlock · elevate · at your fingertips · we've got you covered · dive in · fast-paced world · game-changing · cutting-edge · emoji in headings · exclamation marks in system messages.

**Banned fakes:** avatars · testimonials · counters · logos · progress · personalisation.

**Banned defaults:** shipping default shadcn + default Inter + default violet is an instant fail. At least two of {typography, colour, layout} must be deliberately authored per project, with reasoning written down.

### The Fingerprint Rule

> **Every project contains one deliberate, defensible, slightly unusual design decision a template would never produce — documented in `docs/fingerprint.md` with its reasoning.**

The most effective anti-slop mechanism there is, because it cannot be pattern-matched.

### Colour

Avoid saffron-white-green in all ten — the laziest signifier of "Indian". Derive each palette from something **physical and specific to the service**: railway signalling and platform boards; ledger paper and red twine; manila and rubber-stamp violet; the calm blue of a control room.

**No meaning by colour alone, ever.** Every status carries colour + icon + text + position. Test under `forced-colors: active` and monochrome.

---

## 12. ACCESSIBILITY — STRUCTURAL

The floating-blue-circle overlay is what organisations build *instead of* accessibility. The Fit panel is a **personalisation layer on top of an already-accessible product**. If the product only works with the panel open, you have failed.

**Baseline:** semantic HTML before ARIA · correct heading hierarchy · landmarks · accessible names and descriptions · logical focus order · visible high-contrast focus · skip links · dialogs with focus trap and restore · APG-conformant comboboxes, tabs, accordions, menus, grids · live regions for status and errors · errors announced and associated · loading states announced · `autocomplete` on every relevant field · 200% zoom with no loss · 320 px reflow with no horizontal scroll · targets ≥44 px with spacing · `prefers-reduced-motion` honoured · no hover-only information · no drag-only interaction · no unextendable time limits.

**Ten instruments per project, evidenced:** axe scan (every route × 3 grammars × 3 registers) · keyboard-only completion of top-5 · focus-order audit · screen-reader structural audit (NVDA + TalkBack, top-2 tasks) · form and error-announcement audit · zoom/reflow audit · contrast and colour-independence including `forced-colors` · reduced-motion audit · mobile gesture/orientation/target audit · cognitive walkthrough in `saral`.

**An axe-clean page can be completely unusable.** Automated scanning is one instrument, not the judge.

---

## 13. INDIAN FORMAT RULES

**Identifiers** — PAN · Aadhaar (masked by default, **never logged**) · GSTIN · UAN · CIN · DIN · TAN · vehicle registration (state formats vary) · PIN · PNR · SRN · IFSC · UPI VPA. Format-as-you-type, validate on blur, explain the format, never reject silently.

**Money & time** — `Intl.NumberFormat('en-IN')` → ₹12,34,567. Tabular lining figures for anything financial. IST always. DD/MM/YYYY with tolerant parsing. Financial year vs calendar year vs the new Tax Year.

**Names** — single-name users exist; initials-before-surname is normal in the south; no forced surname; no title-casing; 60+ characters.

**Addresses** — `12-3-45/A`, landmark-relative ("near", "opposite", "behind"), PIN codes. Western address forms break constantly.

**Behaviour** — shared devices · cyber cafés · assisted use · returning after six months · lost reference numbers · changed phone numbers · SMS as primary channel · OTP delay as norm · dying payment redirects · screenshots as records · printing everything · WhatsApp as the filing cabinet.

**Connectivity** — design for the 3-bar 4G that is actually 200 kbps at 8 p.m. Intermittent is the default, not the edge case.

---

## 14. PERFORMANCE & SEO BUDGETS

- Critical path JS + CSS **≤ 100 KB** compressed.
- LCP **≤ 2.5 s** on a Moto-G-class profile (4× CPU throttle, Slow 4G).
- **The top task of every project completes with zero client-side JavaScript.** Progressive enhancement is not retro; it is how you serve a ₹6,000 phone.
- Fonts subset per script, `font-display: swap`, max two families.
- Every README answers: **"What does this flow look like with no data connection?"**

**SEO** — public content only, never authenticated pages. Semantic HTML · unique descriptive titles · human-written meta descriptions · canonical URLs · Open Graph · `FAQPage`/`HowTo`/`GovernmentService` structured data where honestly applicable · **`hreflang` for every language variant** (where most Indian multilingual sites fail) · clean URLs · sitemap · internal linking that follows the task graph. No keyword stuffing. **No thin machine-translated pages** — worse than no page.

---

## 15. THE FIFTEEN GATES

`npm run audit`. No manual override.

| # | Gate | Threshold |
|---|---|---|
| 1 | **Task Completion Time** vs baseline, 12 personas × top-5 | ≥40% fewer steps, ≥50% less time on top 3 |
| 2 | axe serious/critical, every route × 3 grammars × 3 registers | 0 |
| 3 | Keyboard-only completion, top-5 | 100%, recorded |
| 4 | Screen reader (NVDA + TalkBack), top-2 | Completed independently |
| 5 | 200% zoom + 320 px reflow | No loss of content or function |
| 6 | Lighthouse mobile perf, 4× CPU throttle | ≥ 90 |
| 7 | Critical-path bytes / LCP, Slow 4G | ≤ 100 KB / ≤ 2.5 s |
| 8 | Failure-matrix coverage | 100% designed screens |
| 9 | Anti-slop lint | 0 violations |
| 10 | Fabrication scan | 0 unsourced facts |
| 11 | Agent layer stubbed to fail; persona suite re-run | All top-5 still completable |
| 12 | Pseudo-locale visual diff | No layout breakage |
| 13 | Print stylesheet, A4 + 58 mm | Receipt renders complete |
| 14 | Nagrik Profile QR round-trip across 2 sibling products | Works |
| 15 | Red Team (§16) | Every objection answered or logged |

**The twelve personas:** confident 24 · working professional (desktop, keyboard) · small business owner (Redmi, slow 4G, Hindi+Roman) · low-confidence 60 (path, saral, 1.5× text) · first-time internet (path, Devanagari) · screen-reader user · low vision (2× text, high contrast) · colour vision deficiency · motor impairment (large targets, slow keyboard) · professional power user (rail, adhikarik) · low-bandwidth 2G · helping a parent (assist mode).

---

## 16. THE RED TEAM

Before shipping, write in `audit-report.md`, in their voices, at their most uncharitable:

- **A skeptical principal engineer.** *"This is a lot of architecture for a prototype. What's load-bearing and what's theatre? Show me the bundle. Why three grammars instead of one good one?"*
- **An IAAP-certified accessibility auditor.** *"Show me manual evidence, not the axe report. Walk me through a custom widget's keyboard model. What happens to focus when this dialog closes after an async failure?"*
- **The son of a 62-year-old first-time user.** *"She stopped at step three. Why? What did 'Disposed' mean to her? Why did the page move while she was reading?"*
- **A practising CA in filing season.** *"I do this ninety times a week. Every explanation costs me four seconds. Where are my shortcuts, bulk actions, dense tables? Why am I being onboarded?"*
- **A reviewer who has seen five hundred AI-generated portfolio projects and is bored.** *"What's here I haven't seen? Which decision would a template never make? Which number proves this is better and not just newer?"*

Then fix what they'd reject and log honestly what you didn't. **The honest limitations section is what separates a winning project from a demo.**

---

## 17. REPO & RUN ORDER

```
setu-10/
├── CLAUDE.md                    ← this file
├── protocols/{nagrik-profile,bhasha,sahaay,pramaan,dhairya,darpan}/
├── tools/{fabrication-scan,anti-slop-lint,persona-harness}/
├── 07-pehla-ghanta-cybercrime/  ← BUILD FIRST
│   ├── package.json             ← own deps, own lockfile
│   ├── research/{evidence.md,baseline.md,jobs.md,failure-matrix.md,decisions.md}
│   ├── src/ tests/{flows,a11y,perf,personas}/
│   ├── docs/{fingerprint.md,demo-script.md}
│   ├── audit-report.md README.md
└── … the other nine …
```

**Build order — deliberate:**

1. **07 Cybercrime** — hardest, strictest copy discipline, tightest budget, no agent layer to hide behind. If the protocols survive this, they'll survive anything, and they'll stay minimal.
2. **10 RTI** — strictest honesty constraints.
3. **01 IRCTC** — most complex state.
4. **05 EPFO** → **02 Income Tax** → **04 GST** → **03 CPGRAMS** → **09 Parivahan** → **06 MCA** → **08 UMANG** (last — it needs the other nine to hand off to).

**Stack:** default to shipping almost no JS (Astro islands, or Next App Router leaning hard on RSC). **Build at least two of the ten on a different stack** (SvelteKit, or plain Vite + TS + web components). This proves protocol portability and structurally prevents the ten from converging into a template.

---

## 18. THE THREE THINGS THAT WILL GO WRONG

**Convergence.** By project four they'll start resembling each other; the protocols will have quietly become a design system. Counter: two projects on a different stack, a cross-project radius-uniformity check, and re-read `fingerprint.md` before each new build.

**Research rot.** Something verified in week one will be wrong by week six. Counter: review-by dates on every row; `/audit` lists expired rows as a warning.

**Quiet fabrication.** The model will want to fill a gap with a plausible number. It always does. Counter: run `scan:facts` on **every commit**, not before release.

---

## 19. THE FINAL FIVE

Any "no" is a bug.

1. If I used this tomorrow with **real money, real documents, a real deadline and real legal consequences**, would I trust it?
2. If my mother used it **without me beside her**, would she finish?
3. If a **blind user** had to complete the whole task alone, could she?
4. If the **network died at the worst instant**, would it protect her from a duplicate or irreversible mistake?
5. If a **professional used it ninety times a week**, would it feel insulting?

> **Someone completed an important Indian government task with less confusion, less anxiety, fewer mistakes, less wasted time — and they have proof it happened.**
