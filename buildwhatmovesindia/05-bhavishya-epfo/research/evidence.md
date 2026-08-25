# Evidence ledger — BHAVISHYA · भविष्य (05, EPFO)

**Read this first.** This build did **not** fetch any live official portal. Every row
below is therefore `ASSUMED` tier — prototype fiction, modelled on widely reported
member experience and on the general shape of the scheme, not quoted from a page we
loaded. The `00-FOUNDATION.md` contract says an `ASSUMED` row **must be visibly
labelled in the running UI**, and that is why **every** figure, rate, timeline, status
string and reference in `index.html` carries the sample-data treatment: a dotted
underline on each figure, a `sample` stamp on the heading of each sample-marked block,
a legend line under the provenance banner, a "SAMPLE DATA · PROTOTYPE" watermark
across the passbook that survives cropping and greyscale printing, and a print banner
on the first page of any printout.

No row here should be relied on for a real decision. Anything marked
`needs verification` is a thing a production build must resolve against
`epfindia.gov.in` / `unifiedportal-mem.epfindia.gov.in` before it is shown to a
member without a sample stamp.

**Review by: 01/10/2026** for every row.

| ID | Claim | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|---|---|---|---|---|---|---|---|
| E01 | A passbook is kept per **member ID**, not per person, so one member can hold several passbooks. | not fetched in this build | — | — | ASSUMED | The `<Passbook>` renders **five separate books**, one per employer, each with its own header, member ID and closing balance. This is the single decision that makes "where is my money" answerable. | 01/10/2026 |
| E02 | Member IDs are region-coded (`TN/CBE/…`, `MH/PUN/…`), and the office named in the ID is the office that can act on that account. | not fetched | — | — | ASSUMED | The `/fail/wrong-office` screen exists solely because of this: the copy tells members to address the account, not themselves. | 01/10/2026 |
| E03 | Interest is credited once, at the end of the financial year, calculated on the running monthly balance. | not fetched | — | — | ASSUMED | The interest row in every book prints its own arithmetic: `rate% × ₹(sum of month-end balances) ÷ 12`. Members can check it by hand. | 01/10/2026 |
| E04 | The declared rate changes every year and is announced after the year it applies to. | not fetched | — | — | ASSUMED | Rates are held per financial year in a table in the script, every displayed rate carries a `sample rate` stamp, and `/decide` makes the rate a field the member controls rather than a promise. | 01/10/2026 |
| E05 | Rates used in this prototype: 8.75 / 8.80 / 8.65 / 8.55 / 8.65 / 8.50 / 8.50 / 8.10 / 8.15 / 8.25 / 8.25 / 8.25 for FY 2014-15 to FY 2025-26. | not fetched | — | — | ASSUMED — **needs verification** | Plausible values chosen so the compounding story is realistic. Marked sample everywhere. A production build must replace these with sourced, dated figures. | 01/10/2026 |
| E06 | The employee contributes 12% of the wage; the employer contributes 12%, of which 8.33% goes to the pension fund (EPS) and the remainder to PF. | not fetched | — | — | ASSUMED | Drives the three money columns in the passbook and the "why is there a pension column" explanation. | 01/10/2026 |
| E07 | A statutory wage ceiling of ₹15,000 applies to the contribution base unless the employer chooses otherwise; the EPS share is capped in rupees. | not fetched | — | — | ASSUMED — **needs verification** | The Meghdoot chapter says the ceiling is "a choice your employer made and is allowed to make" — the fact members most often misread as underpayment. | 01/10/2026 |
| E08 | The EPS (pension) balance is not withdrawable as PF and does not receive a credited interest line in the passbook. | not fetched | — | — | ASSUMED | Its own column, never added into the balance, plus an explicit sentence in `/passbook`: "Most people find that out at the worst possible moment." | 01/10/2026 |
| E09 | Claims are commonly **returned** rather than refused on merit, and the status word shown is harsher than the situation. | not fetched (pain, widely reported) | — | — | ASSUMED | The whole vocabulary of the product: "returned, not rejected on merit", with the reason in plain language and never a code. | 01/10/2026 |
| E10 | Documented causes of return include: Aadhaar not linked/verified; name mismatch; date-of-birth mismatch; bank account not seeded or unverified; exit date not marked; an earlier transfer still pending; nomination absent (does not block, but is checked). | not fetched | — | — | ASSUMED — **needs verification** | These are exactly the seven `<ClaimWeather>` checks, each with an owner chip (You / Employer / Bank / EPFO), a fix path and a sample time. | 01/10/2026 |
| E11 | Aadhaar is treated as the authoritative record for name and date of birth; the PF record follows it; the bank record follows nothing. | not fetched | — | — | ASSUMED | The `/kyc` table has an explicit "treated as authority" column, and `/fail/name-mismatch` ranks the three records by how hard each is to change — the point being *change the easiest one that is wrong*. | 01/10/2026 |
| E12 | Only the employer can record a member's date of exit; a final settlement cannot be processed while an employment is open. | not fetched | — | — | ASSUMED | `/fail/exit-date` is a whole designed screen with an editable chase template and a four-rung escalation, because the member cannot fix this themselves. | 01/10/2026 |
| E13 | A member-side route to mark exit exists in some cases, is slower, and needs proof of the last working day. | not fetched | — | — | ASSUMED — **needs verification** | Named as an option, deliberately not presented as a control, because we cannot verify who it is open to. | 01/10/2026 |
| E14 | Multiple UANs for one person are common, usually because a new employer generated one instead of reusing the existing one. | not fetched (pain, widely reported) | — | — | ASSUMED | A first-class finding in `<GapDetective>` and its own screen at `/fail/two-uans`, with the ordering constraint that the merge must precede the transfer. | 01/10/2026 |
| E15 | A transfer request must wait for the duplicate UAN to be blocked before it can be raised. | not fetched | — | — | ASSUMED | Step 3 of the merge ladder. This ordering is why people report a duplicate twice and believe nothing happened. | 01/10/2026 |
| E16 | An open transfer blocks a final settlement but does not block an advance against the receiving account. | not fetched | — | — | ASSUMED | `/fail/transfer-pending` states which four things are and are not blocked — one blocked, three not. `/claim/file` offers the advance as the route that works today. | 01/10/2026 |
| E17 | A member's balance keeps earning interest while a transfer is pending. | not fetched | — | — | ASSUMED | The Vayu Retail book keeps crediting interest through FY 2025-26 while its transfer sits open, which is visible in the passbook. | 01/10/2026 |
| E18 | An advance from the provident fund is paid from accumulated balance, is not a loan, and is not repaid. Purposes include illness, education, housing and marriage. | not fetched | — | — | ASSUMED — **needs verification** | The claim form's reason list and the sentence under it. Purpose-specific limits are **not** modelled and are not claimed. | 01/10/2026 |
| E19 | Where an employer deducted a contribution and did not remit it, the default is the employer's liability and the fund can recover it, with damages. | not fetched | — | — | ASSUMED — **needs verification** | Cause 1 in `<GapDetective>`, and the reason the escalation ladder ends with "ask for the status of recovery in writing". | 01/10/2026 |
| E20 | A remittance that happened has an electronic challan (ECR) and a transaction reference (TRRN); one that did not, does not. | not fetched | — | — | ASSUMED | The single most actionable line in the product, and the entire content of the employer chase template. | 01/10/2026 |
| E21 | Some employers run exempted PF trusts; those members' statements come from the trust, not the EPFO passbook, while the pension share stays with EPFO. | not fetched | — | — | ASSUMED | Cause 4, shown and then explicitly ruled out for this member — so the reader can see it was considered. | 01/10/2026 |
| E22 | A missing recent month may simply not be reflected yet; a missing old month is a different situation. | not fetched | — | — | ASSUMED | `/fail/missing-contribution` separates "deducted not deposited" / "not yet reflected" / "you were not a member" into three rows with three different actions. | 01/10/2026 |
| E23 | Grievances are filed through EPFO's grievance system (EPFiGMS) and are acted on by the office holding the account. | not fetched | — | — | ASSUMED | Rung 2 of every escalation ladder, always paired with "quote the wage months / the request number, not the words PF problem". | 01/10/2026 |
| E24 | Escalation timelines used here (acknowledgement same day; first response 15–30 days; Commissioner 30–45 days; refile reprocessed 3–5 days; bank name change 3–7 days; bank verification 2–5 days; merge and transfer 30–60 days) | not fetched | — | — | ASSUMED | Every one is labelled "sample expectation for this prototype, not a published service standard", in the same sentence as the number. | 01/10/2026 |
| E25 | Date-of-birth corrections are slower than name corrections because DoB determines when a pension starts. | not fetched | — | — | ASSUMED | `/fail/dob-mismatch` exists even though this member's DoB matches — a screen that shows only current problems teaches nothing about the next one. | 01/10/2026 |
| E26 | Absence of a nomination does not block the member's own claim; it delays payment to the family after death. | not fetched | — | — | ASSUMED | Check 7 of Claim Weather is deliberately "check this", not "blocking", with the consequence stated plainly. | 01/10/2026 |
| E27 | EPFO 3.0 under the Centralised IT Enabled Services platform, effective 29 June 2026, describes UPI- and ATM-based withdrawal, higher auto-settlement limits and member self-correction, with a phased rollout whose availability varies by region. | `00-FOUNDATION.md` §4 (inherited, itself dated with a review-by of 01/10/2026) | 2026-08-23 (from the inherited contract, not from an official page) | "UPI/ATM withdrawal, higher auto-settlement, member self-correction… Phased; availability varies." | ASSUMED — **needs verification** | The most consequential design decision in the build: **no control is shown for any of it.** `/fail/upi-not-available` explains that the rules exist, that we cannot verify whether the rollout has reached this member, and that we would rather say so than show a button that fails at the last step. | 01/10/2026 |
| E28 | What a member can self-correct versus what still needs the employer differs by region and rollout stage. | not fetched | — | — | ASSUMED — **needs verification** | `/kyc` splits actions into "yourself / employer / nobody quickly" and attaches an explicit disclaimer that self-correction availability varies. | 01/10/2026 |
| E29 | Members print these pages constantly, and take the printout to whoever they are arguing with. | field behaviour, `00-FOUNDATION.md` §9 | 2026-08-23 | "Indians print government pages constantly. Nobody designs for it." | REPORTED (from the inherited contract) | The print stylesheet is treated as a graded deliverable: A4, greyscale-legible, repeated table headers, no navigation, sample watermark preserved, and a 58 mm till-roll variant of the receipt. | 01/10/2026 |
| E30 | Formal screen-reader support in Indian languages is thin, and a three-sentence spoken screen summary is high-leverage for low-vision, low-literacy and first-time users at once. | `00-FOUNDATION.md` §8 | 2026-08-23 | "three-sentence spoken screen summary in the user's own language is transformative" | REPORTED (from the inherited contract) | `Bolti` is implemented as one header verb, per-screen authored summaries in English and Hindi, and — crucially — the summary is **always printed on screen** whether or not a voice exists. | 01/10/2026 |

## Conflicts and unresolved questions

1. **The 2026 rollout state (E27) is the one genuine conflict.** The inherited
   contract asserts the rules; it also says availability varies and tells us to verify
   before building around any specific feature. We could not verify. Resolution taken:
   build the ordinary claim route, and turn the uncertainty itself into a designed
   screen. Logged rather than guessed.
2. **Auto-settlement conditions (E27) are unmodelled.** The spec asks us to resolve
   "exact auto-settlement conditions" before building. We could not, so the product
   never mentions an auto-settlement limit or promises a fast payout.
3. **Purpose-specific advance limits (E18) are unmodelled.** The form validates
   against the account balance only, and says so. A real form would validate against
   a purpose-specific limit and a minimum service period.
4. **The rejection taxonomy (E10)** is the highest-value claim in the product and the
   one most in need of verification against the current claim-rejection reason list.
   If any of the seven is wrong, Claim Weather gives false confidence — which is why
   the verdict panel is worded as a comparison of records rather than a prediction.

## What a verification pass would change in the UI

Rows that move from `ASSUMED` to `VERIFIED` would lose their sample stamp and gain a
source line. Until then the honest state of this build is: **the arithmetic is real
and printed so you can check it; every input to the arithmetic is invented.**
