# 06 — VIDHI · MCA
### विधि — law, method, procedure

> **Run:** `00-FOUNDATION.md` as `CLAUDE.md`, then this file. Autonomous, silent mode. Folder `06-vidhi-mca/`.

---

## 0. IDENTITY

**Thesis.** MCA serves **two entirely different populations** through one maze. Split them at the door.

- **Filers** — company secretaries, chartered accountants, directors. Deadline-driven, form-number-fluent, want density and speed.
- **Lookers** — journalists, investors, job candidates, due-diligence teams, landlords checking a tenant company, ordinary citizens checking whether a company is real. They want to *understand an entity* and have no idea what a form number is.

Today both get the same interface. **That is the whole problem.**

**Fingerprint.** Company Lens presents an entity as a **single-page dossier in the typographic idiom of a printed annual report** — serif headings, a fact column, a source column. Designed to be printed and handed across a table, because that is what due diligence actually looks like.

---

## 1. RESEARCH FIRST — AND RESOLVE A CONFLICT

**This service has the messiest published record of the ten.** Secondary sources disagree on the V2 shutdown date and on which forms migrated to V3. **Resolve against mca.gov.in itself before building anything form-specific, and log both the conflict and the resolution in `research/evidence.md` as `REPORTED — conflicting`.**

**Load and study:** the V3 portal structure and login model · business-user registration and DSC association · the current form inventory and which are web forms versus upload · master data lookup (free, no login) versus View Public Documents (registration + fee) · SRN generation and tracking · resubmission windows · DIR-3 KYC and its move to a triennial cycle from 31 March 2026 · the Companies Compliance Facilitation Scheme, 2026 (General Circular 01/2026) · name reservation mechanics and rejection reasons · fee computation inputs · charge registration · LLP forms and their deadlines · the grievance route and payment-status check.

**Then study the pain:** search "MCA V3 DSC not working", "emSigner error MCA", "SRN stuck resubmission", "MCA name rejected reason", "AOC-4 upload failed". The DSC/emSigner failure cluster is the single most hated experience in Indian corporate compliance.

---

## 2. JOBS & BASELINE

| # | Job | Beat by | Door |
|---|---|---|---|
| 1 | Find out if a company is real and who runs it | ≥50% less time | Lens |
| 2 | File a routine annual form | ≥40% fewer steps | Cockpit |
| 3 | Figure out what a company owes and by when | ≥50% less time | Cockpit |
| 4 | Get a DSC working | — | Cockpit |
| 5 | Reserve a name without wasting the fee | — | Cockpit |

---

## 3. ROUTE MAP

```
/                        door selection, remembered
/lens                    company / LLP search
/lens/:cin               the dossier — printable, source-linked
/lens/:cin/people        directors, signatories, tenure
/lens/:cin/charges
/lens/:cin/related       common-director graph
/cockpit                 entity list (rail by default)
/cockpit/:cin            obligations, due dates, consequences
/cockpit/:cin/file/:form guided filing with save-and-resume
/cockpit/srn/:srn        transaction tracking
/dsc                     DSC Rescue diagnostic
/fees                    Fee Explainer
/name                    Name Reservation Reality Check
/receipt/:ref
/judge
```

---

## 4. SIGNATURE COMPONENTS

**`<CompanyLens>`** — the demo moment. Search a company; get a readable dossier: who runs it, since when, incorporation date, status, registered office, charges registered against it, related entities through common directors, and honest red flags — struck off, dormant, charges outstanding, directors disqualified.

**Every single fact links to its source document.** No inference presented as fact. Where the prototype cannot verify something, it says so rather than filling the gap.

This is a product ordinary people would actually use, built from public data that is already there but effectively unreachable. Prints as a one-page dossier.

**`<ComplianceCockpit>`** — entity → obligations → due dates → the form → DSC → SRN tracking. Every obligation carries a **`<ConsequencePanel>`**: what breaks, what it costs, **who becomes personally liable**, if you miss this. Role switching for professionals managing forty entities, with bulk views and keyboard operation. `rail` grammar by default; no onboarding.

**`<DSCRescue>`** — deeply unglamorous, enormously valuable. A diagnostic that identifies which of the common failure causes you've hit — driver version, browser compatibility, token not detected, certificate expired, wrong certificate class, signer utility version, Java state, port conflict, DSC not associated with the login, PAN mismatch on the certificate — each with a specific fix. Written from the documented failure cluster, not invented.

**`<FeeExplainer>`** — MCA fees compute from authorised capital, delay period and form type, and are opaque before you commit. Show the computation with its inputs **before** payment, with the fee-rule source cited.

**`<NameCheck>`** — before submitting a name, check it against the documented rejection reasons (resemblance to existing names, prohibited words, trademark conflict, missing activity indicator) with honest odds and a plain explanation. Framed as a check, never as an approval prediction.

---

## 5. AGENTS

- **`Kagaz`** — reads a filed document (financials, annual return) and summarises it in plain language on the Lens side. Every summary links to the page it came from.
- **`Pehredaar`** — compliance calendar with the triennial DIR-3 KYC cycle, AGM-linked deadlines, and charge-filing windows.
- **`Sahayak`** — form-field explanation, which the official flow gives almost none of.
- **`Rasta`** — *"how do I change my company address"*, *"director resign"* → the right form and its prerequisites.
- **No `Patra`.** Nothing with statutory effect is drafted.

---

## 6. SERVICE-SPECIFIC FAILURE STATES

**DSC not detected / signer utility failure.** The signature failure. `<DSCRescue>` is the designed screen for it, and it must be reachable from every signing point.

**SRN stuck in "Pending for resubmission."** Show the remaining window, what was objected to, and the exact resubmission path.

**Resubmission window expired.** Say plainly what is lost, what the refiling cost is, and whether the fee is recoverable.

**Form is on the other portal version.** Given the migration conflict, this must be handled gracefully: detect, explain, and route — never a dead end.

**Payment succeeded, SRN not generated.** Classic. Reference shown immediately, poll with backoff, payment-status check surfaced, "do not pay again."

**Director disqualified / DIN deactivated.** Blocks everything and is often discovered at the worst moment. Surface it on the entity dashboard, not at signing time.

**Name reservation lapsed.** Countdown before, honest explanation after.

---

## 7. DESIGN DIRECTION

**Palette:** two, deliberately. **Lens** — printed-report stock, ink black, a single archival red for red flags, generous margins, serif headings. **Cockpit** — dense, functional, near-monochrome with one alert amber, built for eight hours a day in filing season.

They should feel like siblings, not twins. That contrast is itself part of the argument.

**Type:** a text serif for Lens, a compact humanist sans for Cockpit, mono for CIN/DIN/SRN throughout.

**Motion:** none in Cockpit. Minimal in Lens.

**Print:** the Lens dossier is a first-class print artefact — one page, source column intact, legible in greyscale.

---

## 8. COPY EXAMPLES

| Instead of | Write |
|---|---|
| "Status: Strike Off" | "This company was struck off the register on [date]. It is not currently an active company. [Source: ROC order]" |
| "SRN pending" | "Filed. The ROC has raised an objection and you have N days to resubmit. What they objected to: [text]. Resubmit →" |
| "DSC error" | "Your signing certificate wasn't detected. The most common cause is the signer utility being out of date. Run the check →" |
| "Fee: ₹5,400" | "₹5,400 — ₹400 base fee for this form at your authorised capital, plus ₹5,000 additional fee for 63 days of delay. [How this is computed]" |
| "Name not available" | "This name closely resembles an existing company. Names like this are usually rejected, and the reservation fee isn't refunded. Try one of these variants →" |

---

## 9. ACCEPTANCE TESTS

1. **Every fact on a Lens dossier carries a source link or an explicit "not verified" marker.** Automated.
2. **The V2/V3 migration conflict is logged as `REPORTED — conflicting` with a resolution against the official site.** Ledger check.
3. **Cockpit shows a consequence panel on every obligation, including personal-liability exposure where documented.**
4. **Persona J (CS, `rail`, `adhikarik`) completes job 2 with full keyboard operation and zero onboarding.**
5. **Persona B (working professional, no corporate-law knowledge) completes job 1 unaided in the Lens door.**
6. **`<DSCRescue>` is reachable from every signing point in ≤1 interaction.**
7. **Door switch preserves the selected entity.**
8. **Agent layer stubbed to fail; all five jobs complete.**
9. **Lens dossier prints on one A4 page with the source column intact.**
10. **`scan:facts` finds zero unsourced fees, deadlines, form numbers or statutory references.**

---

## 10. NEVER

- Assert a company fact without a source link.
- Predict whether a name or form will be approved.
- Present an inference (e.g. "this looks like a shell company") as a finding. State the observable facts and let the reader conclude.
- Invent a form number, an SRN, a CIN, a fee, or a circular reference.
- Onboard a professional who has chosen the Cockpit door.
