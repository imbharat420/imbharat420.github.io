# Evidence ledger — JAANKARI · जानकारी (RTI)

> **Read this first.** This build fetched **nothing**. No official page was loaded,
> no section of the Act was read, no portal warning was quoted from source. Every
> row below is therefore **`ASSUMED`** tier — prototype fiction written from prior
> knowledge to make a UX argument.
>
> Consequence, enforced in the running UI: **every** figure, date, fee, deadline,
> registration-number shape, authority classification and statutory quotation is
> rendered with the sample-data treatment (a dotted violet underline plus a
> `sample` tag), every citation block is labelled `sample text`, and the redirect
> screen refuses to print a State portal address because it was never verified.
>
> **Confidence vocabulary:** `VERIFIED` (loaded, quoted) · `REPORTED` (credible
> secondary) · `INFERRED` (reasoning shown) · `ASSUMED` (prototype fiction, must be
> visibly labelled). This ledger contains **0 VERIFIED, 0 REPORTED, 0 INFERRED,
> 26 ASSUMED**.
>
> **Review by: 1 October 2026.** Every row must be re-sourced against
> `rtionline.gov.in`, `cic.gov.in` and the text of the Act before any of it is used
> for anything other than a design conversation.

---

| ID | Claim | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|---|---|---|---|---|---|---|---|
| E-01 | The Central RTI online portal serves Central Government ministries, departments and public authorities only. | not fetched | — | — | ASSUMED | The Jurisdiction Gate is screen one; nothing else can be reached before it. | 01/10/2026 |
| E-02 | Applications for State public authorities filed on the Central portal are returned, and the fee is not refunded. | not fetched | — | — | ASSUMED | The verdict block says "returned unrefunded" in those words, and the failure screen `wrong-jurisdiction` says no law gets the fee back. | 01/10/2026 |
| E-03 | The Government of NCT of Delhi is a **State** public authority despite being in the capital, and has its own portal. | not fetched | — | — | ASSUMED | The "Delhi is two governments in one city" panel; five sample GNCTD rows all classified State. | 01/10/2026 |
| E-04 | Delhi Police is administered through the Union Ministry of Home Affairs and is treated as a **Central** authority. | not fetched | — | — | ASSUMED | The Central twin in the Delhi pair — the contrast that makes E-03 memorable. | 01/10/2026 |
| E-05 | The application fee is ₹10. | not fetched | — | — | ASSUMED | Shown as sample everywhere it appears; the redirect screen warns the figure does not travel to State portals. | 01/10/2026 |
| E-06 | Applicants below the poverty line are exempt from the fee. | not fetched | — | — | ASSUMED | `<FeeAndWaiver>`: the waiver is a first-class equal card, stamped "2 steps", asserted by a step-count suite. | 01/10/2026 |
| E-07 | A request is to be disposed of within 30 days of receipt. | not fetched | — | — | ASSUMED | The 30-day clock, the dial's 30 ticks under the label `OF 30 DAYS`, the deemed-refusal state. | 01/10/2026 |
| E-08 | Where the information concerns the life or liberty of a person, the period is 48 hours. | not fetched | — | — | ASSUMED | A second clock mode with its own dial (labelled `OF 48 HOURS`), its own copy and its own appeal grounds (`#/requests/R-7`). | 01/10/2026 |
| E-09 | Silence past the period is a **deemed refusal** and is appealable. | not fetched | — | — | ASSUMED | The `deemed-refusal` screen and the red `DEEMED REFUSAL` stamp — the only red in the palette. | 01/10/2026 |
| E-10 | Where the authority misses the time limit, the information is to be supplied free of cost (Section 7(6)). | not fetched | — | — | ASSUMED | Surfaced on the fee screen, on the clock when it passes, and inside the appeal draft. Most applicants are never told. | 01/10/2026 |
| E-11 | A first appeal lies within 30 days, to an officer senior in rank to the PIO (Section 19(1)). | not fetched | — | — | ASSUMED | `<TheClock>` arms the pre-drafted appeal the moment the window opens; the window's dates are shown on the file. | 01/10/2026 |
| E-12 | A second appeal lies within 90 days to the Information Commission (Section 19(3)). | not fetched | — | — | ASSUMED | `#/appeal/second`, and the "window closes" line on a decided file. | 01/10/2026 |
| E-13 | The CIC's second-appeal portal retrieves application and first-appeal details from the First Appeal registration number. | not fetched | — | — | ASSUMED | The whole retrieval screen, plus a manual path of equal standing for when it fails. | 01/10/2026 |
| E-14 | Application registration numbers take the shape `DOPTR/E/YYYY/XXXXX`. | not fetched | — | — | ASSUMED | Every sample reference uses it; it is set in a typewriter mono so it can be read aloud over a phone. | 01/10/2026 |
| E-15 | First-appeal registration numbers take a parallel shape, e.g. `DOPTF/A/YYYY/XXXXX`. | not fetched | — | — | ASSUMED | The second-appeal input validates that shape and explains it in the error message. | 01/10/2026 |
| E-16 | An application not held by the receiving authority must be transferred within five days (Section 6(3)). | not fetched | — | — | ASSUMED | The `transferred` failure screen: what it means, what it does to the clock, and that you need do nothing. | 01/10/2026 |
| E-17 | An applicant may not be required to give a reason for the request (Section 6(2)). | not fetched | — | — | ASSUMED | The `reason` diagnostic, which advises removing a stated purpose from the body. | 01/10/2026 |
| E-18 | "Information" means material already held — records, notes, opinions, orders (Section 2(f)). | not fetched | — | — | ASSUMED | The opinion-vs-record diagnostic, the most consequential rule in the engine. | 01/10/2026 |
| E-19 | Section 8(1) exemptions include commercial confidence (d), fiduciary relationship (e), investigation (h) and third-party personal information (j), each with a public-interest override in 8(2). | not fetched | — | — | ASSUMED | The exemption diagnostics and `<RefusalDecoder>`: state the clause, state what was asked, stop. | 01/10/2026 |
| E-20 | A further fee may be demanded for copies, with the calculations intimated, and the intervening period excluded from the 30 days (Section 7(3)). | not fetched | — | — | ASSUMED | The `additional-fee` screen: check the arithmetic, ask for the electronic form, watch the excluded period. | 01/10/2026 |
| E-21 | The portal's application text field takes roughly 3,000 characters, with longer material going in as an annexure. | not fetched | — | — | ASSUMED | The live character budget, the band-based screen-reader announcements, and the annexure split on the review screen. | 01/10/2026 |
| E-22 | Payment is by internet banking, cards and UPI. | not fetched | — | — | ASSUMED | Listed on the fee card as sample, and never claimed to be exhaustive. | 01/10/2026 |
| E-23 | Section 9 allows a request to be rejected where access would infringe a copyright held by someone other than the State. | not fetched | — | no verbatim text — unverified in this build | ASSUMED | Row `s9` of the provisions table; the copyright diagnostic quotes it as sample text and says so. | 01/10/2026 |
| E-24 | Section 11 is the third-party procedure: where information supplied by a third party has been treated as confidential, that party gets notice and a chance to make a submission. | not fetched | — | no verbatim text — unverified in this build | ASSUMED | Row `s11`; the decoder presents it as added time and a procedure, never as a refusal. | 01/10/2026 |
| E-25 | Section 20 lets the Information Commission impose a penalty on a Public Information Officer who refuses without reasonable cause or knowingly gives incorrect information. | not fetched | — | no verbatim text — unverified in this build | ASSUMED | Row `s20`; carried only because applicants ask, with the copy stating the call is the Commission's alone. | 01/10/2026 |
| E-26 | Photocopying of a record is charged at ₹2 per A4/A3 page under the fee rules made beneath the Act. | not fetched | — | no verbatim text — unverified in this build | ASSUMED | The additional-fee demand on `#/requests/R-6` states the rate and shows the arithmetic; both the page count and the rate carry the sample treatment on screen. | 01/10/2026 |

---

## Sample data invented for this build (not claims about the world)

Everything in this section is fiction and is marked as such on screen. It is
listed here so nothing in the UI can be mistaken for research.

- **32 public authorities** (16 Central, 16 State across 9 States) with invented
  PIO designations, invented subject-matter summaries and a hand-assigned
  Central/State call. The reference table's caption says the call is our reading of
  the row, not a verified register.
- **79 plain-language aliases** mapping Roman-Hindi, Devanagari and colloquial
  terms onto authority tags — *bijli*, *बिजली*, *pani*, *gadi ka chalan*,
  *PF nikaalna*, *nagar nigam*, *khatauni*, *daakhila*.
- **7 sample requests** with invented registration numbers, subjects, question
  text, dates, trails, one refusal citing 8(1)(j), one transferred under 6(3), one
  deemed refusal, one additional-fee demand, one decided first appeal and one
  life-and-liberty case.
- **The applicant** — a name, an address in a landmark-relative Indian format, and
  a BPL card number, all invented, all masked by the redaction routine.
- **18 provisions** quoted as sample text from memory. These are the highest-risk
  rows in the whole build: they *look* like law. They render inside a bordered
  citation block, dotted-underlined, tagged `sample text`, with a note that they
  must be checked against the Act.
- **State portal descriptions** — deliberately *names and search phrases*, never
  URLs. Printing an unverified address would be the same fabrication as inventing
  a fee, and the redirect screen says so on its face.
- **Adversarial probe strings** fed to the tripwire self-tests on `#/judge`: an
  invented rupee figure (₹9,999), an invented deadline (5 days), a section that does
  not exist in the Act (Section 42(z), which also appears in the deliberately bad
  draft example on `#/write`) and an impossible date (31/13/2026). These are fiction
  on purpose: the tests assert that none of them can travel out of the applicant's
  own words into a cited provision or a drafted letter. The product never restates
  any of them as its own claim.
- **Step counts** on `#/judge` (9→1, 14→7, 11→3) — hand-counted by us on this
  prototype against a hand-counted walk of the official journey. Both counts are
  ours; the panel says so and marks them sample.

## Conflicts logged

None. A conflict requires two sources, and this build has none. That is itself the
finding: **the entire ledger is a to-do list.**

## What the first day of real research must do

1. Load the portal's guidelines page and the jurisdiction warning, and quote both
   **verbatim** — E-01 and E-02 carry the most weight of anything here and are
   currently the least sourced.
2. Read the Act for E-07 through E-20 and replace the sample quotations with real
   ones, section by section, each with a retrieval date.
3. Resolve the character limit (E-21) against the live form, including what the
   form actually does on overflow.
4. Verify the Central/State classification of each authority individually. There
   is no shortcut and no rule of thumb; the Delhi pair (E-03, E-04) is the proof
   that intuition fails.
5. Confirm the second-appeal retrieval (E-13) on the Commission's portal, and note
   what it does when the number is not found — the manual path in this prototype
   is a guess about that behaviour.
