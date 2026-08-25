# HISAAB — Evidence Ledger

**Build honesty note.** This prototype was built **without fetching any live official
portal or source**. Every row in the mapping table below is therefore **ASSUMED** tier
— prototype fiction, written from the builder's general knowledge of the 2026
income-tax transition and required by the fabrication firewall to be visibly labelled
in the running UI. The second table (nominative references, E-27 onward) marks two rows
**INFERRED**, because the reference follows from the spec doc rather than from general
recall. Nothing in this build is VERIFIED. The UI
complies: every figure, date, section number, form number and mapping renders in the
`sample-data` treatment (dotted underline + "sample" tag), and the Rosetta ledger says
"ASSUMED — verify before reliance" on every row.

A shipped HISAAB would hold VERIFIED rows only: each mapping quoted from the
Income-tax Act, 2025 and the department's own 1961→2025 correspondence utilities,
with the URL and retrieval date filled in. Rows that could not be verified would be
removed from the UI, not softened.

| ID | Claim | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|----|-------|-----------|-----------|----------------------|------------|--------------------|-----------|
| E-01 | Income-tax Act, 2025 in force from 01/04/2026, repealing the 1961 Act | — (not fetched in this build) | — | — | ASSUMED | Two vocabularies run in parallel → the Rosetta layer exists | 2026-10-01 |
| E-02 | "Tax Year" replaces the Previous Year + Assessment Year pair | — | — | — | ASSUMED | Every year label in the UI shows both names | 2026-10-01 |
| E-03 | AY 2026-27 (old label) = Tax Year 2025-26 (new label); pre-switchover years keep old vocabulary end-to-end | — | — | — | ASSUMED | The year-input catch on filing step 1; regime-mix failure screen | 2026-10-01 |
| E-04 | Old s.80C (PPF/LIC/ELSS basket, ₹1.5L cap) maps to s.123 of the 2025 Act | — | — | — | ASSUMED | Headline Rosetta demo row ("80C" search) | 2026-10-01 |
| E-05 | Old s.87A rebate maps to s.156 (2025 Act) | — | — | — | ASSUMED | Rosetta row | 2026-10-01 |
| E-06 | Standard deduction s.16(ia) maps to s.19 (Table) (2025 Act) | — | — | — | ASSUMED | Rosetta row; both computations use their own standard deduction | 2026-10-01 |
| E-07 | Duty to file, s.139(1), maps to s.263 (2025 Act) | — | — | — | ASSUMED | Rosetta row | 2026-10-01 |
| E-08 | Intimation s.143(1) maps to s.270 (2025 Act); proposed adjustments give a 30-day response window | — | — | — | ASSUMED | The decoded-notice screens; response deadline copy | 2026-10-01 |
| E-09 | Scrutiny notice s.143(2) ≈ s.270(8) (2025 Act) | — | — | — | ASSUMED | Rosetta row, flagged "illustrative" even inside the sample | 2026-10-01 |
| E-10 | Updated return s.139(8A)/ITR-U ≈ s.263(6) (2025 Act) | — | — | — | ASSUMED | AIS-changed-after-filing failure screen options | 2026-10-01 |
| E-11 | Interest ss.234A/B/C ≈ ss.423–425 (2025 Act); ≈1%/month style interest on shortfall | — | — | — | ASSUMED | Rupee-cost-of-inaction figures on Tax Home and Attention | 2026-10-01 |
| E-12 | TDS on salary s.192 ≈ s.392 + TDS tables (2025 Act) | — | — | — | ASSUMED | Rosetta row | 2026-10-01 |
| E-13 | Advance tax ss.207–211 ≈ ss.404–409 (2025 Act); instalments 15/45/75/100% on 15 Jun/Sep/Dec/Mar | — | — | — | ASSUMED | TY 2026-27 running-year page schedule | 2026-10-01 |
| E-14 | Exempt incomes s.10 move into Schedules II–VII (2025 Act) | — | — | — | ASSUMED | Rosetta row | 2026-10-01 |
| E-15 | Portal carries separate form tabs for 1961-Act and 2025-Act forms; return forms renumbered | — | — | — | ASSUMED | "Pick the tab that matches the year you are filing for" copy | 2026-10-01 |
| E-16 | Form 16 name retained; issued under 2025-Act tables from TY 2026-27 | — | — | — | ASSUMED | Document Shelf row | 2026-10-01 |
| E-17 | Form 26AS and AIS both continue under the new regime | — | — | — | ASSUMED | Document Shelf + AIS Explainer exist for both eras | 2026-10-01 |
| E-18 | Non-audit due date rhythm (31 Jul style) continues under s.263; TY 2025-26 shown extended to 15/09/2026 in this sample | — | — | — | ASSUMED | The headline deadline on Tax Home — explicitly sample | 2026-10-01 |
| E-19 | Notice of demand s.156 has a 2025-Act equivalent (number unverified) | — | — | — | ASSUMED | Rosetta row admits its own gap rather than inventing a number | 2026-10-01 |
| E-20 | E-verification window: 30 days from filing; unverified return treated as never filed | — | — | — | ASSUMED | The unmissable verify banner + countdown; everify failure screen | 2026-10-01 |
| E-21 | New regime is default (s.115BAC lineage) with opt-out preserved for eligible taxpayers | — | — | — | ASSUMED | Both computations always shown; regime radio never pre-selected | 2026-10-01 |
| E-22 | Sample slab schedules (old: 0/5/20/30; new: 0/5/10/15/20/30 with larger standard deduction), 4% cess, 80C ₹1.5L cap, 80D ₹25k cap, ₹10k savings-interest allowance | — | — | — | ASSUMED | The computation engine's constants — all marked sample in every expander | 2026-10-01 |
| E-23 | ITR form selection logic (ITR-1 salaried ≤₹50L; ITR-2 capital gains/foreign/>₹50L; ITR-3 business; ITR-4 presumptive) | — | — | — | ASSUMED | "Which return applies to me" three-question router | 2026-10-01 |
| E-24 | Processing + intimation typically ~2–12 weeks after verification | — | — | — | ASSUMED | Receipt "what happens next" timeline | 2026-10-01 |
| E-25 | Refunds issue only to a pre-validated bank account linked to PAN; failed validation silently holds refunds | — | — | — | ASSUMED | Refund Diagnosis stage 4; pre-filing check on step 1; bank failure screen | 2026-10-01 |
| E-26 | Department has historically extended deadlines during verified portal outages | — | — | — | ASSUMED | Outage failure screen — phrased as "sample claim, verify" even in-page | 2026-10-01 |


## Nominative references printed verbatim in the running page

The rows above record *mappings*. The rows below exist for a narrower reason: the page
prints these reference strings as **names** — a section number a reader can type into a
search box, the label a real notice carries — so the fabrication firewall needs each one
cited rather than disguised as sample data. Naming a provision is not restating it: no
row below claims what the provision *says*, and every figure that sits beside these
labels in the UI is still sample data in the sample treatment.

**This build loaded no official page.** Nothing below is verified. Rows are ASSUMED, or
INFERRED where the reference follows from `docs/02-INCOME-TAX.md` (which names "80C" and
the "143(1)" notice as the vocabulary real users arrive with). A shipped HISAAB replaces
each row with the section quoted from the bare Act, its URL and its retrieval date.

| ID | Claim | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|----|-------|-----------|-----------|----------------------|------------|--------------------|-----------|
| E-27 | The reference string "Section 80C" (1961 Act) is printed as a name — the number a lay reader already knows for the PPF / LIC / ELSS savings basket | — none loaded in this build | — | Not quoted — no official text loaded in this build | INFERRED | Rosetta search for "80C" must resolve; the string appears as a label, never as a restatement of what the section says | 2026-10-01 |
| E-28 | "Section 123" is printed as the stated 2025-Act counterpart of old 80C | — none loaded in this build | — | Not quoted — no official text loaded in this build | ASSUMED | Rosetta row prints both numbers and carries its ledger ID + "verify the clause before citing" | 2026-10-01 |
| E-29 | The reference string "Section 87A" (1961 Act) names the rebate that can bring a small tax bill to nil | — none loaded in this build | — | Not quoted — no official text loaded in this build | ASSUMED | Rosetta row; the rebate is named, its amount is never stated as fact | 2026-10-01 |
| E-30 | "Section 156" is printed as the stated 2025-Act counterpart of old 87A | — none loaded in this build | — | Not quoted — no official text loaded in this build | ASSUMED | Rosetta row; a separate row (E-19) admits the old s.156 demand-notice mapping is an open gap rather than inventing one | 2026-10-01 |
| E-31 | "Section 19 (Table)" is printed as the 2025-Act home of the standard deduction | — none loaded in this build | — | Not quoted — no official text loaded in this build | ASSUMED | Rosetta row; the deduction amounts used by the two computations are sample constants (E-22), marked in every expander | 2026-10-01 |
| E-32 | "Section 263" is printed as the 2025-Act home of the duty to file (old s.139(1)), with 263(6) for the updated return | — none loaded in this build | — | Not quoted — no official text loaded in this build | ASSUMED | Rosetta rows; the updated-return route on the AIS-changed-after-filing screen | 2026-10-01 |
| E-33 | "Section 270" is printed as the 2025-Act home of the intimation (old s.143(1)), with 270(8) for scrutiny selection | — none loaded in this build | — | Not quoted — no official text loaded in this build | ASSUMED | Decoded-notice screens cite it alongside the 1961-Act label so a reader can match either vocabulary | 2026-10-01 |
| E-34 | "Section 392" is printed as the 2025-Act home of TDS on salary (old s.192), read with the TDS tables | — none loaded in this build | — | Not quoted — no official text loaded in this build | ASSUMED | Rosetta row, flagged illustrative in the row note | 2026-10-01 |
| E-35 | Salary rows on the AIS / Form 16 are conventionally labelled "TDS u/s 192" — the string is reproduced as a label on the sample AIS row | — none loaded in this build | — | Not quoted — no official text loaded in this build | ASSUMED | AIS row A1 type column; the amount beside it is sample data in the sample treatment | 2026-10-01 |
| E-36 | Notices of the two decoded types are labelled "u/s 143(1)" (intimation) and "u/s 143(1)(a)" (proposed adjustment) — the label a real notice carries | — none loaded in this build | — | Not quoted — no official text loaded in this build | INFERRED | Notice table + both decoded-notice screens print the label so a reader can recognise their own paper; deadlines and amounts beside it are sample data | 2026-10-01 |
| E-37 | Advance tax runs on cumulative instalments of 15%, 45%, 75% and 100% of estimated liability | — none loaded in this build | — | Not quoted — no official text loaded in this build | ASSUMED | The TY 2026-27 instalment schedule; percentages label the rows, every rupee figure in the table is sample data | 2026-10-01 |

**Late fee figure (₹5,000)**, the **₹12,300 sample demand**, the **₹32,450 sample
refund**, all PANs, names, dates and notice numbers are invented sample data and are
not ledger rows — they are demo fixtures, marked `data-sample="true"` in the DOM.

**Conflict log:** none recorded — no sources were fetched, so no conflicts could be
observed. This is itself a finding: a real build must start by resolving the exact
section-to-section correspondence table against the official text, where secondary
sources are known to disagree.
