# KHATA · खाता — Evidence Ledger

**Tier of this whole file: `ASSUMED`.**

This build did **not** fetch the live GST portal, notifications, circulars or any
secondary source. Every row below is prototype fiction written from general
familiarity with how GST works, recorded here so that each figure in the running
UI has a traceable ID — and so that a reviewer can see exactly which inputs would
have to be replaced with `VERIFIED` rows before this product could be used for a
real filing decision.

Because every row is `ASSUMED`, **every figure in the UI is rendered inside the
sample-data treatment** (`<data class="sample" data-sample="true">`, dotted
underline, a `sample` tag on first use in each view, and a legend line near the
top of the entry screen). That is the fabrication firewall doing its job: the
arithmetic in this product is real and shown; the inputs are placeholders.

Review-by date for every row: **1 October 2026** — or immediately before any
real use, whichever comes first.

| ID | Claim as used in the UI | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|---|---|---|---|---|---|---|---|
| GST-01 | GST returns are periodic per registration: GSTR-1 (outward supplies) and GSTR-3B (summary and payment) for a regular monthly filer; CMP-08 for a composition dealer; an annual return per financial year. | not fetched | — | — | ASSUMED | The data object is `GSTIN × return × period`. That triple is the row key of every screen. | 01/10/2026 |
| GST-02 | GSTR-3B auto-populates outward liability from GSTR-1 and those fields are not editable; a correction runs through GSTR-1A. | not fetched | — | — | ASSUMED | Never draw an editable box around an auto-populated figure. The `3b-blocked` failure screen says which route a correction takes. | 01/10/2026 |
| GST-03 | A statutory time bar of **three years** from the due date permanently blocks the furnishing of a return. After it, the return cannot be filed at all and credit tied to that period is lost. | not fetched | — | — | ASSUMED | The whole product. `#/timebar`, the red thread on the calendar, the header chip, and the `timebarred` failure screen. Parameter: `RP.timeBarYears = 3`. | 01/10/2026 |
| GST-04 | Input tax credit is contingent on the supplier filing, and on the buyer actioning the invoice in the Invoice Management System. Credit is not available merely because a tax invoice exists. | not fetched | — | — | ASSUMED | `#/itc` reasons: `supplier-not-filed`, `not-in-2b`, `ims-pending`. The one-sentence reading and the chase message. | 01/10/2026 |
| GST-05 | Sample due days used by the planner: GSTR-1 on the 11th of the following month, GSTR-3B on the 20th, CMP-08 on the 18th after a quarter, QRMP invoice furnishing on the 13th, annual return on 31 December after the financial year. | not fetched | — | — | ASSUMED | Every deadline mark on the wall calendar and every `due` date in the grid. Parameters `RP.dueDayR1`, `dueDayR3B`, `dueDayCMP`, `dueDayIFF`, `annualDue`. | 01/10/2026 |
| GST-06 | Sample late fee: ₹50 per day for a return carrying liability, ₹20 per day for a nil return, capped at ₹5,000 per return. | not fetched | — | — | ASSUMED | The late-fee half of "cost of doing nothing". Shown per return in the workings table with the cap flagged. Parameters `RP.lateFeeRegPerDay`, `lateFeeNilPerDay`, `lateFeeCap`. | 01/10/2026 |
| GST-07 | Sample interest: 18% per year on unpaid tax, computed on days elapsed, not capped. | not fetched | — | — | ASSUMED | The interest half of the headline figure, and the only component that accrues continuously — which is why the paise move. Parameter `RP.interestPctYear`. | 01/10/2026 |
| GST-08 | Sample late fee for an annual return: ₹200 per day. | not fetched | — | — | ASSUMED | Annual-return rows in the sidecar and the workings table. Parameter `RP.lateFeeAnnualPerDay`. | 01/10/2026 |
| GST-09 | Sample rate-migration table: eight HSN lines whose slab is assumed to have moved (namkeen 12→5, hair oil 18→5, UHT milk 5→0, cement 28→18, toys 12→5, exercise books 12→0, garments above a value threshold 5→18, small car 28→18). | not fetched | — | — | ASSUMED | `#/rates`. Rendered as a *check*, never an opinion, with a `Draft — verify before use` chip and the sentence that classification is a reading of a description against a tariff. | 01/10/2026 |
| GST-10 | Unvalidated or missing bank details on a registration profile are a common trigger for suspension. | not fetched | — | — | ASSUMED | The `bank` failure screen, the profile chip on every period screen, and the practice-workspace "profile risks" tile. | 01/10/2026 |
| GST-11 | Suspension blocks both return filing and e-way bill generation. | not fetched | — | — | ASSUMED | The `suspended` failure screen and the blocking banner on the period screen. It is why the prototype control "mark sample GSTIN suspended" exists. | 01/10/2026 |
| GST-12 | Interest and late fee must be discharged in cash; the electronic credit ledger cannot be used for them. | not fetched | — | — | ASSUMED | `#/ledgers` and the `3b-blocked` clearing sequence. | 01/10/2026 |
| GST-13 | Notice types used as samples: GSTR-3A (non-filer), ASMT-10 (scrutiny discrepancy, replied via ASMT-11), DRC-01A (intimation before a demand). | not fetched | — | — | ASSUMED | `#/notices`. Each row shows what it wants, by when, what happens if ignored, and the ordered response path. | 01/10/2026 |
| GST-14 | Reverse charge shifts the tax to the buyer, payable in cash before the corresponding credit can be taken. | not fetched | — | — | ASSUMED | The `rcm` reason in the reconciler and the third nil-return declaration. | 01/10/2026 |
| GST-15 | GST 2.0 rate rationalisation (September 2025) changed slabs for many goods, leaving stale rates in item masters. | not fetched | — | — | ASSUMED | The existence of `#/rates` at all, and its framing as a migration check rather than a rate list. | 01/10/2026 |
| GST-16 | GSTIN format: two-digit state code, ten-character PAN, one entity code, the letter Z, one check character. | not fetched | — | — | ASSUMED | All sample GSTINs are built as `NN` + `SAMPLnnnn` + entity + `Z` + check, so they are structurally shaped but obviously fictitious, rendered in mono, and always inside the sample treatment. | 01/10/2026 |

## Sample data in the running UI

| What | Value in this build |
|---|---|
| Frozen clock | 08/09/2026, stated in the prototype-controls strip |
| Business door | 2 registrations (a Nashik kirana store and a dormant Surat branch) |
| Practitioner door | 40 client registrations — 12 written by hand, 28 generated from a fixed seed so the matrix is honestly dense |
| Tax periods | Apr 2023 → Sep 2026, 42 monthly periods, plus three annual returns per registration |
| Obligations generated | ~3,000 rows, all derived, none stored |
| Story periods | Jul 2023 permanently blocked (closed 11/08/2026 and 20/08/2026); Aug 2023 closing in 3 and 12 days; Jun and Jul 2026 GSTR-3B overdue; Aug 2026 GSTR-1 due in 3 days |
| Cost of doing nothing | Business door ≈ ₹40,551 accrued, growing ≈ ₹183 a day; whole practice book ≈ ₹7.68 lakh, growing ≈ ₹5,086 a day — all computed by the engine from the parameters above |

## What would have to change for a real build

1. Replace GST-03, GST-05, GST-06, GST-07, GST-08 and GST-12 with `VERIFIED`
   rows quoting the official page, with a retrieval date. Those six parameters
   drive every rupee figure in the product.
2. Replace GST-09 entirely. A rate check must cite the notification that changed
   the entry, per line, or it should not exist.
3. Resolve GST-02 and GST-04 against the current portal behaviour — both were
   changing during 2025–26 and secondary sources disagree.
4. Re-run the arithmetic tests (`node test.js` in the build scratch) against the
   verified parameters. The engine does not change; only the inputs do.
