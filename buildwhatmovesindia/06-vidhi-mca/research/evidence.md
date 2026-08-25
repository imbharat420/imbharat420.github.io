# VIDHI · विधि — Evidence Ledger

**Read this first.** This build did **not** fetch live portals. No page from
`mca.gov.in` or anywhere else was loaded, quoted or verified during it. Every
row below is therefore **`ASSUMED`** — prototype fiction standing in for a fact
that a real build would have to verify — with one exception, row **C-01**, which
records a known published conflict in the form the spec requires
(`REPORTED — conflicting`) and states plainly that the conflict is **not
resolved** here.

Because every row is `ASSUMED`, the running interface marks **every** figure as
sample data: `<data class="sample">` on each value, `data-sample="true"` on the
dossier, the rails and the receipt, a legend in the provenance banner, and a
"What this prototype fakes" disclosure in the footer. Nothing in the UI is
presented as a verified fact about any real company, fee, deadline or rule.

The **Verbatim** column is empty on every row of the first table on purpose.
Inventing a quotation to fill it would be the exact failure this ledger exists
to prevent. In the second table it carries the same statement in words rather
than a dash: nothing was quoted, because nothing was loaded.

| ID | Claim (as used in the prototype) | Source | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|---|---|---|---|---|---|---|---|
| C-01 | Published sources disagree on the MCA21 V2 shutdown date and on which forms migrated to V3, and in which batch. | Secondary practitioner commentary, remembered — not loaded in this build. To be resolved against mca.gov.in. | not fetched | — (no page loaded) | **REPORTED — conflicting · UNRESOLVED in this build** | Do not hard-code a version boundary anywhere. Ship a designed screen — "This form is not on the version of the portal you are on" (`#/fail/wrong-version`) — that detects, explains and routes instead of dead-ending. The conflict becomes a first-class interface state rather than a fact to get wrong. | 01 Oct 2026 |
| P-01 | The registry serves two populations with almost nothing in common: filers (company secretaries, chartered accountants, directors) and lookers (journalists, investors, candidates, landlords, counterparties). | Reasoning from the service's own structure; no user research performed. | not fetched | — | ASSUMED | The whole product: split at the door (`#/`). Two palettes, two typographic systems, two densities, one registry. | 01 Oct 2026 |
| P-02 | The DSC / signer-utility failure cluster is the single most hated experience in Indian corporate compliance. | Widely reported in practitioner forums; none loaded in this build. | not fetched | — | ASSUMED | `<DSCRescue>` at `#/dsc`, reachable in one interaction from every signing point, ranking eleven documented causes rather than showing one error. | 01 Oct 2026 |
| P-03 | Filing fees are opaque before payment: the inputs (form, authorised capital, length of delay) are knowable in advance but never shown as a computation. | Reasoning from the fee structure's shape. | not fetched | — | ASSUMED | `<FeeExplainer>` at `#/fees` shows base fee, additional fee, the slab and the rule **before** the pay step, and warns how many days remain before the next step up. | 01 Oct 2026 |
| P-04 | Name reservations are refused for documented reasons and the fee is not refunded, so the loss is avoidable and nobody helps you avoid it. | Reasoning from how reservation works. | not fetched | — | ASSUMED | `<NameCheck>` at `#/name` checks against refusal grounds and is framed as a check, never a prediction. | 01 Oct 2026 |
| F-01 | Master data on a company is free to view without login; **filed documents** are obtained through a separate public-documents route that needs registration and a fee. | mca.gov.in structure, not loaded here. | not fetched | — | ASSUMED | The Lens source column names the document a fact came from, and the source dialog says plainly that obtaining it costs money and a login. This is why so few citizens have ever seen a filing. | 01 Oct 2026 |
| F-02 | A filing is acknowledged by a Service Request Number (SRN), which is generated at submission and is the handle for everything afterwards. | mca.gov.in, not loaded here. | not fetched | — | ASSUMED | SRN tracking at `#/cockpit/srn/:srn`. The prototype additionally generates its **own** client-side reference before submission, which the SRN does not replace. | 01 Oct 2026 |
| F-03 | A filing can be marked "pending for resubmission" with a stated objection and a limited correction window; correcting inside the window costs no further fee. | mca.gov.in, not loaded here. | not fetched | — | ASSUMED | `#/cockpit/srn/X92847561` shows the objection verbatim, the days remaining, and "correct only what is objected to". `#/fail/resub-expired` handles the window closing. | 01 Oct 2026 |
| F-04 | If the window closes, the filing is treated as never made and the fee already paid is not recoverable. | Practitioner commentary, not loaded here. | not fetched | — | ASSUMED | `#/fail/resub-expired` states the loss plainly and recomputes the refiling cost from the original due date. | 01 Oct 2026 |
| F-05 | Payment can succeed while no SRN is generated, because the bank leg and the portal acknowledgement travel separately. | Widely reported; not loaded here. | not fetched | — | ASSUMED | `#/fail/paid-no-srn` and `#/cockpit/srn/X92831190`: reference shown immediately, poll with backoff, payment-status route surfaced, "do not pay again" as the loudest line on the screen. | 01 Oct 2026 |
| F-06 | DIR-3 KYC moved to a triennial cycle from 31 March 2026, and non-filing deactivates the director's identification. | General Circular / rule amendment reported in 2025-26; not loaded here. | not fetched | — | ASSUMED | The KYC obligation is shown as the **individual's** obligation, not the company's, with the consequence that a deactivated director blocks filings across every board they sit on. | 01 Oct 2026 |
| F-07 | A Companies Compliance Facilitation Scheme, 2026 was introduced by General Circular 01/2026. | Reported; not loaded here. | not fetched | — | ASSUMED | **Deliberately not used in the UI.** A scheme with real relief terms is exactly the kind of fact a prototype must not paraphrase. It is logged here and left out of the interface. | 01 Oct 2026 |
| F-08 | A charge must be registered within a short window from creation, with a longer outer window at higher cost, after which the route becomes an application to the Tribunal. | mca.gov.in, not loaded here. | not fetched | — | ASSUMED | The CHG-1 obligation names the creation date as the trigger (not the drawdown date) and its consequence panel notes the lender's own interest in chasing it. | 01 Oct 2026 |
| F-09 | Absence of a satisfaction filing is why old charges appear open indefinitely; an open charge is not evidence of default. | Reasoning from the charge-record model. | not fetched | — | ASSUMED | Every open charge in the Lens carries the sentence "what this does and does not mean". This is the single most misread field in company diligence. | 01 Oct 2026 |
| F-10 | Annual accounts and annual return carry a per-day additional fee with no upper limit; other forms use a multiple of the base fee that steps up with delay. | Fee rules, not loaded here. | not fetched | — | ASSUMED | Two fee rules modelled in `computeFee()`: `perday` and `multiple`. The step behaviour is what the slider in `#/fees` exists to expose. | 01 Oct 2026 |
| F-11 | Base fee is banded by authorised capital (for an LLP, by contribution), not by turnover or paid-up capital. | Fee rules, not loaded here. | not fetched | — | ASSUMED | Five capital slabs in `FEE_SLABS`. The Fee Explainer states which slab applies and why, since using the wrong figure is a common error. | 01 Oct 2026 |
| F-12 | Names are refused for resemblance to an existing name, restricted or prohibited words, trade-mark conflict, and absence of an activity indicator. | Name rules, not loaded here. | not fetched | — | ASSUMED | Four rule families in `checkName()`, each reported with its ground, severity and a plain explanation of what it costs you. | 01 Oct 2026 |
| F-13 | Adding "India", a plural, a full stop or different spacing does not make a name distinct. | Name rules, not loaded here. | not fetched | — | ASSUMED | Stated in the resemblance finding, because it is the first thing everybody tries. | 01 Oct 2026 |
| F-14 | A company can be struck off the register for persistent non-filing, preceded by a notice of intention; restoration is by Tribunal order. | mca.gov.in, not loaded here. | not fetched | — | ASSUMED | Two sample entities carry this: one struck off, one under process. Both dossiers say what the status does and does not mean, and neither predicts an outcome. | 01 Oct 2026 |
| F-15 | Striking a company off does not by itself discharge a registered charge or a debt. | Reasoning from the charge model. | not fetched | — | ASSUMED | A red flag on the struck-off entity states this as an observation, with the charge documents named. | 01 Oct 2026 |
| F-16 | A disqualification recorded against an individual prevents them acting as a director or signing filings, across every company. | Companies Act consequence, not loaded here. | not fetched | — | ASSUMED | `#/fail/din-blocked`, and the blocker panel on `#/cockpit/U46909KA2018PTC087654`. Surfaced on the dashboard, never discovered at the signing step. | 01 Oct 2026 |
| F-17 | LLPs file an annual return and a statement of account and solvency on different deadlines, and designated partners carry the exposure. | LLP rules, not loaded here. | not fetched | — | ASSUMED | The LLP entity's obligations name designated-partner liability specifically, because ordinary partners do not carry it. | 01 Oct 2026 |
| F-18 | Non-compliance exposes the company **and** "every officer in default", which is where personal liability enters. | Companies Act structure, not loaded here. | not fetched | — | ASSUMED | `<ConsequencePanel>` has a third column that exists only for this: who becomes personally liable. It is the column a filer actually reads. | 01 Oct 2026 |
| F-19 | Statutory references used in the interface (strike-off under s.248, dormancy under s.455, disqualification under s.164) are the commonly cited sections. | Not verified in this build. | not fetched | — | ASSUMED | Section numbers appear **only** in the `adhikarik` register, inside the sample-data treatment. Nothing depends on them being right, and the register switch removes them entirely. | 01 Oct 2026 |
| A-01 | GIGW 3.0 / WCAG 2.1 AA is the mandatory floor for Indian government sites; auditors expect 2.2 in practice. | Standards position stated in the inherited foundation. | not fetched | — | ASSUMED | WCAG 2.2 AA treated as the floor: landmarks, one `h1` per view, focus moved to the heading on route change, dialogs per ARIA APG, live region, no colour-only status, 44px targets, 320px reflow. | 01 Oct 2026 |
| A-02 | People print government pages constantly, and nobody designs the print. | Behaviour noted in the foundation. | not fetched | — | ASSUMED | Two graded print paths: the Lens dossier as a one-page A4 artefact with its source column intact, and the receipt on A4 and 58 mm. | 01 Oct 2026 |
| A-03 | Screenshots to WhatsApp are the real sharing channel, so redaction has to be the default rather than an option. | Behaviour noted in the foundation. | not fetched | — | ASSUMED | "Share redacted" on both the dossier and the receipt, producing a text block with identifiers already removed and a list of what was removed. | 01 Oct 2026 |

## Nominative references printed verbatim in the interface

The rows above cover the claims the prototype makes. These rows cover the
*names* it prints: official form numbers and statutory filing windows that
appear as labels rather than as figures. They are listed separately because a
name behaves differently from a figure — a form number is either the right one
or it is useless, and no amount of labelling makes a wrong one safe. They are
logged so that a reader can check each one, and so that a real build has a
checklist of exactly what to verify first.

Being listed here does not take them out of the sample-data treatment. In the
running interface a form number still renders through `S()` and still carries
the dotted underline, because in this build it is unverified like everything
else, and pretending otherwise is what this ledger exists to prevent.

None of these was verified here. No page from `mca.gov.in`, no fee
notification and no rule was loaded, so every row is `ASSUMED`, except `N-01`,
where the form number is `INFERRED` from the inherited spec `docs/06-MCA.md`,
which names it. No source URL is given for any row because none was opened.

| ID | Reference (as printed in the interface) | Source | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|---|---|---|---|---|---|---|---|
| N-01 | Form **AOC-4** — the form number printed for a company's annual financial statements. | Named in the inherited spec `docs/06-MCA.md`; no official page loaded in this build. | not fetched | Nothing quoted — unverified in this build. | **INFERRED** (from the spec doc) | Printed as a label in `DOCS`, `FORMS`, `CHECKLIST`, `RASTA`, the fee explainer and the route `#/cockpit/:cin/file/AOC-4`. Nominative only; every figure beside it stays sample-labelled. | 01 Oct 2026 |
| N-02 | Form **MGT-7** — the form number printed for the annual return. | Practitioner usage, remembered. No official page loaded in this build. | not fetched | Nothing quoted — unverified in this build. | ASSUMED | Same treatment as N-01. If the number is wrong, the label is wrong and nothing else in the model changes — which is the point of keeping names out of the computation. | 01 Oct 2026 |
| N-03 | Form **DIR-12** — the form number printed for particulars of directors and changes among them. | Practitioner usage, remembered. No official page loaded in this build. | not fetched | Nothing quoted — unverified in this build. | ASSUMED | Named as the source document behind the people table in every dossier, and as the destination of the "director resign" route in `RASTA`. | 01 Oct 2026 |
| N-04 | LLP **Form 11** — the form number printed for an LLP's annual return. | Practitioner usage, remembered. No official page loaded in this build. | not fetched | Nothing quoted — unverified in this build. | ASSUMED | The LLP obligation list and the LLP filing route. Kept distinct from the company forms because conflating the two is a common and expensive error. | 01 Oct 2026 |
| N-05 | LLP **Form 8** — the form number printed for the statement of account and solvency. | Practitioner usage, remembered. No official page loaded in this build. | not fetched | Nothing quoted — unverified in this build. | ASSUMED | As N-04. Its due date is modelled separately from Form 11 because the two windows differ. | 01 Oct 2026 |
| N-06 | A **30 days** filing window, printed as "within 30 days" for annual financial statements after the general meeting, for a change in directors, for registration of a charge from its creation, for a change of registered office, and for the LLP solvency statement after the six-month point. | Reasoning from the shape of the obligation, not from any loaded rule. | not fetched | Nothing quoted — unverified in this build. | ASSUMED | Printed in the `basis` line of each obligation and in the "Why this date" note on the consequence panel. The due date is computed from it, so if the window is wrong the date is wrong — which is why the date carries the sample treatment and the window is logged here. | 01 Oct 2026 |
| N-07 | A **60 days** filing window, printed as "within 60 days" for the annual return after the general meeting and for the LLP annual return after the close of the financial year. | Reasoning from the shape of the obligation, not from any loaded rule. | not fetched | Nothing quoted — unverified in this build. | ASSUMED | As N-06. | 01 Oct 2026 |
| N-08 | A **15 days** filing window, printed as "within 15 days" for recording the appointment of an auditor after the meeting that appointed them. | Reasoning from the shape of the obligation, not from any loaded rule. | not fetched | Nothing quoted — unverified in this build. | ASSUMED | As N-06. The shortest window in the model, and the one the calendar surfaces earliest. | 01 Oct 2026 |

## What a real build would do next, in order

1. Load `mca.gov.in` and resolve **C-01** — the current form inventory, which
   forms are web forms and which are uploads, and what the version boundary
   actually is today. Until that is done, no form-specific claim can leave the
   sample-data treatment.
2. Replace `FEE_SLABS`, `DELAY_MULT` and every `FORMS[…].srcRule` string with
   the fee rules as published, each carrying a ledger ID.
3. Replace the eleven DSC causes with causes traced to the portal's own
   troubleshooting material plus dated practitioner reports, keeping the ranking
   logic but sourcing each fix step.
4. Replace the five sample entities with a real master-data lookup, and design
   the search failure modes (spelling, name order, transliteration) properly —
   they are the hardest unsolved part of the Lens.
5. Confirm every row in the nominative table (`N-01`–`N-08`) against the
   official form inventory and the filing rules as published, and add the
   verbatim wording to each. A wrong form number or a wrong window is the one
   class of error in this prototype that a reader cannot see for themselves.
6. Re-date every row. Nothing here survives contact with October 2026 unchecked.
