# SARATHI · सारथी — Evidence ledger

**Read this first.** This build did **not** fetch, load or read any live official
portal. No page of Parivahan Sewa, no state transport department, no e-challan
system, no RTO notice board was retrieved. Therefore:

> **Every row below is `ASSUMED` tier — prototype fiction.**
> Nothing here is `VERIFIED`, `REPORTED` or `INFERRED`, because all three of
> those confidence words require a source that was actually loaded.

That is why **every figure in the running interface carries the sample-data
treatment** — a dotted underline, a `sample` tag, and a legend line under the
header saying so. The provenance banner and the footer repeat it. The state
fragmentation page and the `Not known here` scope chips exist precisely because
this ledger has no verified rows to lean on.

**Terminology is deliberate, not assumed.** *licence*, *RC*, *challan*, *NOC*,
*hypothecation*, *PUC*, *fitness*, *permit*, *learner's licence*, *badge*,
*fancy number* are the words used in India, on the paper and at the counter.
The prototype never translates a legal term away; it glosses it. American
vehicle terminology ("driver's license", "vehicle title", "registration
renewal") appears nowhere.

**Review by: 1 October 2026** for every row. These services change constantly
and research rots; a build that intends to ship must replace this entire table
with rows carrying real URLs, real retrieval dates and real quotes.

---

## Ledger

| ID | Claim as it appears in the UI | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|---|---|---|---|---|---|---|---|
| E-001 | A vehicle transfer of ownership involves **Form 29** (notice of transfer) and **Form 30** (report of transfer) | — not fetched | — | — | ASSUMED | The transfer tracker names the two forms and marks the seller's signature as the blocking step | 01/10/2026 |
| E-002 | A licence renewal above a threshold age needs a medical certificate on **Form 1A** | — not fetched | — | — | ASSUMED | Surfaced at the very top of the licence path, before any slot is bookable | 01/10/2026 |
| E-003 | The licence application/renewal form is **Form 9** | — not fetched | — | — | ASSUMED | Named on the printable carry list, with "filled and signed in ink" | 01/10/2026 |
| E-004 | Vehicle registration under the CMVR uses **Form 2** among others | — not fetched | — | — | ASSUMED | Used once, as the thing nobody wants: the product's opening sentence | 01/10/2026 |
| E-005 | The medical certificate threshold is **40 years and above** at renewal | — not fetched | — | — | ASSUMED | Shown as a sample threshold with an explicit "not verified in this build" line | 01/10/2026 |
| E-006 | Renewal cycles shorten with age, sampled here as every **5 years** after 60 | — not fetched | — | — | ASSUMED | The last node on the licence timeline, marked sample | 01/10/2026 |
| E-007 | A transfer should be completed within a window, sampled here as **30 days** from handover | — not fetched | — | — | ASSUMED | The countdown states the sample window **and** states that the real state figure is unknown | 01/10/2026 |
| E-008 | A retained fee after a turn-away is held for a period, sampled here as **30 days** | — not fetched | — | — | ASSUMED | Named on the turned-away failure screen and the carry list | 01/10/2026 |
| E-009 | A challan for over-speeding is sampled at **₹1,000** | — not fetched | — | — | ASSUMED | Every challan amount is sample-marked and totalled as sample data | 01/10/2026 |
| E-010 | A no-parking challan is sampled at **₹500** | — not fetched | — | — | ASSUMED | Shown as the one already-paid challan, with a sample receipt number | 01/10/2026 |
| E-011 | The penalty for being caught without a valid PUC is sampled at **₹10,000** | — not fetched | — | — | ASSUMED | Used only as the consequence line on the expiry radar, explicitly sampled | 01/10/2026 |
| E-012 | Transfer, NOC, duplicate-licence and renewal fees sampled at ₹600, ₹200, ₹300, ₹400 | — not fetched | — | — | ASSUMED | Fees appear on the appointment screen and carry list, sample-marked | 01/10/2026 |
| E-013 | A challan record can lag a payment by **two to seven days** | — not fetched | — | — | ASSUMED | The paid-still-showing failure screen tells the user to wait it out before chasing | 01/10/2026 |
| E-014 | An offence dated **58 days** after a handover is defensible on the sale date | — not fetched | — | — | ASSUMED | The sold-vehicle challan carries the interval as a sample-marked sentence | 01/10/2026 |
| E-015 | Appointment slots are typically released early morning, sampled as **6 a.m.** | — not fetched | — | — | ASSUMED | The no-slots screen gives the release hour instead of an empty calendar | 01/10/2026 |
| E-016 | A counter visit takes **40 to 90 minutes** for a licence renewal | — not fetched | — | — | ASSUMED | Answers "how long will I be there", which the official flow never does | 01/10/2026 |
| E-017 | An active hypothecation blocks a transfer and usually an NOC | — not fetched | — | — | ASSUMED | Check 3 of the pre-purchase detector is a hard "Stop" | 01/10/2026 |
| E-018 | An NOC is issued by the RTO where the vehicle is registered, not the destination | — not fetched | — | — | ASSUMED | The whole ordering screen for moving state depends on this claim | 01/10/2026 |
| E-019 | An uncancelled NOC on a record can block a local transfer | — not fetched | — | — | ASSUMED | Check 8 of the pre-purchase detector, flagged Stop on the sample vehicle | 01/10/2026 |
| E-020 | Challans, third-party liability and insurance obligations follow the RC, not the holder | — not fetched | — | — | ASSUMED | The liability gate that must be acknowledged before the purchase-side flow proceeds | 01/10/2026 |
| E-021 | Intimation of transfer by the seller is a separate act from the buyer's transfer application | — not fetched | — | — | ASSUMED | The seller-side mirror's first step, and the hinge of the sold-challan dispute | 01/10/2026 |
| E-022 | A court-marked challan generally cannot be settled online | — not fetched | — | — | ASSUMED | Online payment is withheld on the court-marked sample challan, with the reason stated | 01/10/2026 |
| E-023 | Paying a challan is generally treated as accepting it | — not fetched | — | — | ASSUMED | Said before the pay button on every challan that has a wrongness flag | 01/10/2026 |
| E-024 | Automatic plate reading confuses 0/O, 1/I, 8/B, 2/Z, 5/S, 6/G | — not fetched | — | — | ASSUMED | Drives the camera-misread dispute path and the choice of a condensed grotesque for the plate | 01/10/2026 |
| E-025 | Plate format is state code, district number, series letters, four digits | — not fetched | — | — | ASSUMED | The format-as-you-type grouping rule inside the plate control | 01/10/2026 |
| E-026 | BH-series plates read as two digits, BH, four digits, two letters | — not fetched | — | — | ASSUMED | A separate grouping branch and a separate plate-type swatch | 01/10/2026 |
| E-027 | Two-letter state and UT codes map to states as listed in the control's table | — not fetched | — | — | ASSUMED | The mapping is announced to screen readers **and** labelled a sample mapping | 01/10/2026 |
| E-028 | A licence number is the state and RTO code, then the year, then a serial | — not fetched | — | — | ASSUMED | The licence-number search box explains the shape rather than rejecting input | 01/10/2026 |
| E-029 | Commercial vehicles need a fitness certificate and a permit; private ones largely do not | — not fetched | — | — | ASSUMED | The plate-type swatch changes which of the nine checks matter | 01/10/2026 |
| E-030 | Cancelling a registration after scrapping is what stops liability on the number | — not fetched | — | — | ASSUMED | The scrapped-vehicle situation path, and the cloned-plate warning attached to it | 01/10/2026 |
| E-031 | Vehicle services follow the RTO named on the RC; licence services follow the licence record | — not fetched | — | — | ASSUMED | The wrong-jurisdiction failure screen | 01/10/2026 |
| E-032 | Road tax may be owed in a new state and refundable in the old one | — not fetched | — | — | ASSUMED | Listed as a step people never take, and marked "not known here" | 01/10/2026 |
| E-033 | RTO names used in the prototype (Janakpuri, Mayur Vihar, Rohini, Pune, Jaipur, Bengaluru East) | — not fetched | — | — | ASSUMED | Used only as sample names; distances and slot counts are also sample | 01/10/2026 |
| E-034 | A dispute is decided by the authority or the court, and most are refused | — not fetched | — | — | ASSUMED | Every dispute path carries an honest "how this usually ends" line. Never presented as likely to succeed | 01/10/2026 |
| E-035 | Duplicate challan entries for one event occur, and are the most correctable ground | — not fetched | — | — | ASSUMED | The duplicate wrongness path, plus its own failure screen about paying twice | 01/10/2026 |
| E-036 | Plate cloning happens and needs a police complaint in addition to a challan dispute | — not fetched | — | — | ASSUMED | The cloned-plate failure screen, and the strongest-evidence framing on the mismatched challan | 01/10/2026 |

## Pain sources (also not fetched)

The situation grid, and especially the tenth tile — *"someone else's challan is
showing on my vehicle"* — is built on the shape of complaints that the brief
describes: *"ownership transfer seller not signing"*, *"challan not mine wrong
vehicle"*, *"RTO appointment slot not available"*, *"DL renewal medical
certificate"*, *"NOC pending vehicle other state"*, *"sold car challan coming to
me"*. **No forum thread, complaint board, practitioner blog or video was
retrieved in this build.** The pain is therefore modelled from the brief, not
evidenced. A shipping build must reverse that: official pages are authoritative
for rules, user reports are authoritative for pain, and neither substitutes for
the other.

## What a real ledger would have to add

1. Which services are genuinely national versus state-implemented, per state,
   with the official page for each — 36 rule sets, dated.
2. The transfer window and who carries liability in the interim, per state.
   This is the single most load-bearing unknown in the product.
3. Challan dispute routes: who hears them, in what form, within what period.
4. Fee schedules per state and per RTO, with review dates.
5. Age thresholds and medical requirements, quoted from the rule, not inferred.
6. Slot mechanics: release times, cancellation rules, walk-in availability.
7. The DigiLocker relationship for DL and RC, and what an issued document
   satisfies at a check.
