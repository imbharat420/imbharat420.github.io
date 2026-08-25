# SUNWAI · सुनवाई — Evidence Ledger

**Read this before you believe a single number in the interface.**

This build did **not** fetch, load or read the live CPGRAMS portal, its help pages, its
exclusion list, its status vocabulary or its timelines. Nothing was retrieved. Therefore
**every row below is `ASSUMED` tier** — prototype fiction, reconstructed from general
knowledge of how Indian public-grievance mechanisms are described, built to be
*structurally* right so the interaction design can be judged.

Per the fabrication firewall in `docs/00-FOUNDATION.md` §3, `ASSUMED` rows **must be
visibly labelled in the running UI**. They are: every figure, date, window, status
string, remark, reference number, department deadline and fee in `index.html` is wrapped
in `<data class="sample" data-sample="true">` and rendered with a dotted underline, with
a legend line directly under the provenance banner and a "What this prototype fakes"
list in the footer.

There are **no `VERIFIED`, `REPORTED` or `INFERRED` rows in this ledger.** An empty
column is more honest than a plausible one.

Review by: **1 October 2026** — and before that date, every row needs replacing with a
real retrieval, not a re-reading of this file.

| ID | Claim as used in the UI | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|---|---|---|---|---|---|---|---|
| A-01 | Requests for information/records belong to an RTI application, not a grievance | not fetched | — | — | ASSUMED | Gate question 1; `#/elsewhere/rti`; the "what action was taken on ref X **is** an RTI question" crossover | 2026-10-01 |
| A-02 | Sub-judice matters are excluded | not fetched | — | — | ASSUMED | Gate question 2; routes to advocate / legal-aid authority | 2026-10-01 |
| A-03 | Own-service matters (transfer, promotion, seniority, discipline) are excluded | not fetched | — | — | ASSUMED | Gate question 3; routes to internal channel then the tribunal | 2026-10-01 |
| A-04 | Disagreement with a rule (as opposed to its application) is treated as a policy suggestion | not fetched | — | — | ASSUMED | Gate question 4; the honest "there is no clock here" line | 2026-10-01 |
| A-05 | State and local subjects are outside a Central grievance desk | not fetched | — | — | ASSUMED | Gate question 5 — the highest-volume misfiling in the product's model | 2026-10-01 |
| A-06 | Private companies are a consumer matter, not a grievance | not fetched | — | — | ASSUMED | Gate question 6; National Consumer Helpline **1915** cited as a number | 2026-10-01 |
| A-07 | Crimes belong to a police / cybercrime channel, not a grievance desk | not fetched | — | — | ASSUMED | Gate question 7; cross-links to SETU-10 product 07 | 2026-10-01 |
| A-08 | Religious matters and requests to change a verdict are excluded | not fetched | — | — | ASSUMED | Gate question 8 — the only forum card that honestly says "no alternative door" | 2026-10-01 |
| A-09 | The department's reply window is **30 days** | not fetched | — | — | ASSUMED | The whole clock: `W_REPLY`, the countdown, the progress bar, the receipt dates | 2026-10-01 |
| A-10 | A reminder becomes available on **day 15** | not fetched | — | — | ASSUMED | Ladder rung 2 opening date; the deadline radar | 2026-10-01 |
| A-11 | A reminder does not restart the clock, change the department, or add facts | not fetched | — | — | ASSUMED | Rung 2 "what it can do" copy; the reminder draft warns against adding new facts | 2026-10-01 |
| A-12 | An appeal window of **30 days** runs from the date of closure | not fetched | — | — | ASSUMED | `W_APPEAL`; rung 3; the `#/fail/appealwindow` screen | 2026-10-01 |
| A-13 | The appeal is heard by a *designated appellate authority* attached to the office | not fetched | — | — | ASSUMED | Rung 3 powers/limits copy. **No officer, name or designation is invented anywhere** | 2026-10-01 |
| A-14 | Status vocabulary includes *Under Process*, *Disposed*, *Transferred* | not fetched | — | — | ASSUMED | `st.*` register strings; the rubber-stamp marks; the Decoder's premise | 2026-10-01 |
| A-15 | *Disposed* denotes closure in the register, not redress | not fetched | — | — | ASSUMED | The single most load-bearing claim in the product: the entire Disposal Decoder | 2026-10-01 |
| A-16 | Whether a transfer restarts the reply window is **unsettled** | not fetched | — | — | ASSUMED — treated as *conflicting* | `#/fail/transferred` shows **both** due dates and tells the user which to quote, rather than picking one | 2026-10-01 |
| A-17 | A satisfaction rating after closure is not an appeal and does not reopen a case | not fetched | — | — | ASSUMED | The "one trap worth naming" box on the Decoder; deliberately absent from the ladder | 2026-10-01 |
| A-18 | Attachment limit **4 MB**; PDF/JPG/PNG accepted; HEIC generally not | not fetched | — | — | ASSUMED | `#/fail/attach`; the staged convert-and-compress path | 2026-10-01 |
| A-19 | Free-text limit around **4,000 characters** | not fetched | — | — | ASSUMED | The live character counter and the "split it, do not cut the facts" advice | 2026-10-01 |
| A-20 | RTI: **₹10** fee, **30-day** reply, **48 hours** for life & liberty, BPL exempt | not fetched | — | — | ASSUMED | `#/elsewhere/rti` costs line; Decoder option 3 pricing | 2026-10-01 |
| A-21 | The Central RTI channel does not accept State applications | not fetched | — | — | ASSUMED | `#/elsewhere/rti` — stated as a warning, not as a feature | 2026-10-01 |
| A-22 | Reference numbers take a `PREFIX/E/YYYY/NNNNN` shape | not fetched | — | — | ASSUMED | `newRef()` produces `SUNWAI/E/2026/NNNNN` — a deliberately *non-official* prefix so a sample reference can never be mistaken for a real one | 2026-10-01 |
| A-23 | Ministry and department names used in the sample cases | nominative use only | — | — | ASSUMED as *attributions* | Real ministry names are used to identify a service accurately; no logo, emblem or officer is reproduced, and every case attached to them is fictional | 2026-10-01 |
| A-24 | "I do not know which office" costs roughly one extra transfer hop of about a week | not fetched | — | — | ASSUMED | The office picker's honest hint, so "I do not know" stays a usable answer | 2026-10-01 |
| A-25 | Two live grievances on identical facts are merged and closed as duplicates | not fetched | — | — | ASSUMED | Why the Decoder says "instead of an appeal, never alongside one"; the duplicate failure screen | 2026-10-01 |

## What a real build must do before this ships to anyone

1. Load the live portal and replace **A-01 … A-08** with the verbatim exclusion list.
   The gate is only as good as that list, and it is the product's front door.
2. Resolve **A-09, A-10, A-12** against the official timeline page, and **A-16** per
   department. Where sources conflict, log both and keep the both-dates UI.
3. Replace **A-13** with the actual designated appellate authority per office, pulled
   from each department's own grievance page. This is the single highest-value addition.
4. Re-run the fabrication scan. Any figure without a `VERIFIED`/`REPORTED` row keeps its
   `sample` treatment — the treatment is not a temporary scaffold, it is the contract.

## Pain-side research: also not done

The brief asks for the pain to be read from forums, complaint threads and practitioner
writing ("CPGRAMS disposed but not resolved", "grievance closed without action", "wrong
department transferred"). No such sources were loaded for this build either. The failure
states in the product were derived from the service brief in `docs/03-CPGRAMS.md` and
from general structural reasoning about grievance mechanisms — not from user reports.
Treat the *shape* of the pain as design hypothesis, and the *quantities* as fiction.
