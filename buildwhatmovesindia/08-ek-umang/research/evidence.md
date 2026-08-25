# EK · एक — Evidence ledger

**Read this first.** This build fetched **no live government portal**. Nothing here was
verified against umang.gov.in, epfindia.gov.in, parivahan.gov.in, incometax.gov.in, a state
municipal registrar, or any other authority. Every row below is therefore **`ASSUMED`** —
prototype fiction, written to be plausible in shape rather than correct in detail.

Because every row is `ASSUMED`, the running interface marks **every** figure as sample data:
a dotted underline plus a `sample` tag on first use in each view, a legend line under the
provenance banner, and a repeat of the same sentence in the footer. Two numbers in the UI are
*not* sample data and are labelled `computed` instead — match confidence and the recall score —
because those are produced by code running in the reader's own browser and describe this
prototype, not the world.

Confidence words are used exactly as the foundation contract defines them:
`VERIFIED` · `REPORTED` · `INFERRED` · `ASSUMED`. Only the last one appears here.

**Review by: 1 October 2026.** After that date treat every row as stale even as fiction —
several of these services are mid-transition and the shape of the task itself may have changed.

---

## 1. Service and authority rows

| ID | Claim | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|---|---|---|---|---|---|---|---|
| E-001 | UMANG aggregates services from many central and state departments across many languages | not fetched | not retrieved | "on the order of two thousand services" — from the spec brief, not from the portal | ASSUMED | **No service count appears anywhere in the UI.** Published totals conflict across sources, so the product states none. The judge page says so out loud. | 2026-10-01 |
| E-002 | A listed service can exist nationally and be inactive in a given district | not fetched | not retrieved | "tile exists but does nothing in the user's district" — restated from the brief | ASSUMED | Drives `<AvailabilityHonesty>` and its three states: active / not active / **unknown**. Unknown asks the citizen afterwards rather than guessing. | 2026-10-01 |
| E-003 | EPFO owns PF balance, claim, death claim and pension-status journeys | not fetched | not retrieved | authority naming only | ASSUMED | Authority named in full on every handoff. EK never implies it owns the service. | 2026-10-01 |
| E-004 | The RTO owns licence, learner and vehicle-registration journeys; challans sit with state traffic police | not fetched | not retrieved | authority naming only | ASSUMED | Four vehicle tasks are `state` scoped and carry a district availability map. | 2026-10-01 |
| E-005 | Births, deaths and marriages are registered with a municipal or panchayat registrar | not fetched | not retrieved | authority naming only | ASSUMED | These are the spine of the bereavement and baby bundles, and all are `state` scoped. | 2026-10-01 |
| E-006 | A legal heir certificate (tehsil) and a succession certificate (district court) are different documents | not fetched | not retrieved | "banks and courts ask for different ones" — our own phrasing | ASSUMED | Surfaced as a note on the task, because the confusion between the two is itself the failure. | 2026-10-01 |
| E-007 | There is no public route to "close" an Aadhaar number after a death | not fetched | not retrieved | "no public service that closes an Aadhaar number" — our own phrasing | ASSUMED | Bereavement step 10 is a **designed no-action step**: it exists so nobody searches for a door that is not there. If this is wrong, the fix is a real route, not a deletion. | 2026-10-01 |
| E-008 | A bank nominee claim is not a government step but the checklist breaks without it | not fetched | not retrieved | authority naming only | ASSUMED | `scope:'private'` tasks are labelled "Not a government step" with a chip, in the same list. | 2026-10-01 |
| E-009 | Cybercrime reporting is time-critical in a way the other tasks are not | not fetched | not retrieved | "minutes are the product" — foundation §4 | ASSUMED | The only task carrying an urgency note; hands off to the 07 prototype in this repository. | 2026-10-01 |
| E-010 | The central RTI route serves central authorities; state subjects go elsewhere | not fetched | not retrieved | foundation §4, restated | ASSUMED | Kept as a one-line note on the RTI task and handed to the 10 prototype, which owns that screen properly. | 2026-10-01 |

## 2. Timeline rows — every one of these is invented

Each string below appears verbatim in the interface, always inside sample-data treatment.

| ID | Claim | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|---|---|---|---|---|---|---|---|
| E-020 | A PF claim settles in roughly one to three weeks | not fetched | not retrieved | "Sample: 7 to 20 days" | ASSUMED | Shown as an indicative window, never as a promise, and never used to compute a deadline. | 2026-10-01 |
| E-021 | A PF death claim takes longer than an ordinary claim | not fetched | not retrieved | "Sample: 20 days to 60 days" | ASSUMED | The bereavement bundle deliberately shows no total elapsed time; long windows must not read as a countdown. | 2026-10-01 |
| E-022 | A driving-licence renewal takes two to four weeks | not fetched | not retrieved | "Sample: 15 days to 30 days" | ASSUMED | Used only in the "what happens next" block of the receipt. | 2026-10-01 |
| E-023 | A vehicle transfer takes about six weeks | not fetched | not retrieved | "Sample: 30 days to 45 days" | ASSUMED | Same treatment. Also the figure a "bring back the reference" nudge is timed against. | 2026-10-01 |
| E-024 | A birth registration is routine inside about three weeks of the birth | not fetched | not retrieved | "Sample: 7 to 21 days" and a late-entry order after | ASSUMED | The baby bundle's first step carries the window; the 21 days figure is fiction and marked sample. | 2026-10-01 |
| E-025 | A death certificate is issued within one to three weeks | not fetched | not retrieved | "Sample: 7 to 21 days" | ASSUMED | Blocks ten downstream steps in the bereavement bundle, so its window is the one people plan around. | 2026-10-01 |
| E-026 | A PAN is issued in one to two weeks | not fetched | not retrieved | "Sample: 7 to 15 days" | ASSUMED | Same treatment. | 2026-10-01 |
| E-027 | A ration-card amendment takes two to six weeks | not fetched | not retrieved | "Sample: 15 to 45 days" | ASSUMED | Same treatment. | 2026-10-01 |
| E-028 | A voter-roll addition or correction takes two weeks to two months | not fetched | not retrieved | "Sample: 15 to 60 days" | ASSUMED | Same treatment. | 2026-10-01 |
| E-029 | A marriage registration takes two weeks to two months | not fetched | not retrieved | "Sample: 15 to 60 days" | ASSUMED | Same treatment. | 2026-10-01 |
| E-030 | A succession or legal-heir certificate can take one to six months | not fetched | not retrieved | "Sample: 1 to 6 months" | ASSUMED | Drives the ordering of the bereavement bundle: the slow step is started early, not last. | 2026-10-01 |
| E-031 | A property mutation can take one to six months | not fetched | not retrieved | "Sample: 1 to 6 months" | ASSUMED | Depends on two earlier steps, so its window compounds. Stated, not hidden. | 2026-10-01 |
| E-032 | A family pension takes one to three months to start | not fetched | not retrieved | "Sample: 1 to 3 months" | ASSUMED | Same treatment. | 2026-10-01 |
| E-033 | A GST registration takes one to three weeks | not fetched | not retrieved | "Sample: 7 to 21 days" | ASSUMED | Same treatment. | 2026-10-01 |
| E-034 | An unemployment-relief claim takes two to six weeks | not fetched | not retrieved | "Sample: 15 to 45 days" | ASSUMED | Same treatment, plus a warning that such schemes are time-barred. | 2026-10-01 |
| E-035 | An Aadhaar update can take up to a month to reflect | not fetched | not retrieved | "Sample: up to 30 days to reflect" | ASSUMED | This is why Aadhaar is step one in the moved, married and turned-18 bundles. | 2026-10-01 |

## 3. Form and scheme references — invented, and marked sample in the UI

| ID | Claim | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|---|---|---|---|---|---|---|---|
| E-040 | An employer-issued salary statement is needed to file a return | not fetched | not retrieved | "Form 16 from each employer" | ASSUMED | Referenced by name because the office, the helpline and the accountant all say "Form 16". Never translated, only glossed. | 2026-10-01 |
| E-041 | A learner-licence application includes a self-declaration of physical fitness | not fetched | not retrieved | "Form 1 self-declaration of physical fitness (sample reference)" | ASSUMED | Carries the word "sample" inside the string itself, because a wrong form number sends somebody to the wrong counter. | 2026-10-01 |
| E-042 | An electoral-roll addition uses a numbered application form | not fetched | not retrieved | "form 6" appears only as a **search alias**, never as instruction | ASSUMED | Present in the alias table so the query lands; absent from the instruction text. | 2026-10-01 |
| E-043 | Director KYC runs on a cycle whose lapse deactivates the identifier | not fetched | not retrieved | "Missing the cycle deactivates the director identification number" | ASSUMED | Handed to the 06 prototype, which owns MCA properly. | 2026-10-01 |
| E-044 | Company incorporation is filed with the Registrar of Companies | not fetched | not retrieved | authority naming only | ASSUMED | Same handoff. | 2026-10-01 |

## 4. Availability map — hand-written fiction, and the only honest datum in it

| ID | Claim | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|---|---|---|---|---|---|---|---|
| E-050 | Eleven state-scoped tasks × six sample districts = a 66-cell availability map | not fetched | not retrieved | hand-written: of those 66 cells, 45 active, 9 not active, 12 unknown | ASSUMED | Every cell is sample data. The reader's own answer to "did it work?" is stored separately and shown on the judge page as the one real availability signal in the build. | 2026-10-01 |
| E-051 | Six sample districts across six states | not fetched | not retrieved | Jaipur, Bhopal, Kanpur Nagar, Dakshina Kannada, Purba Bardhaman, Kamrup Metropolitan | ASSUMED | Chosen to span north, central, south, east and north-east so the "not active here" screen is not always the same region. | 2026-10-01 |

## 5. Baseline comparison — hand-estimated, never measured

| ID | Claim | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|---|---|---|---|---|---|---|---|
| E-060 | Finding the right service on the official journey takes about nine screens | not walked | not retrieved | hand-estimate, method stated on the judge page | ASSUMED | Shown in a table that is entirely sample-marked, with the counting method written beside it. Nobody re-walked the live portal for this build, and the judge page says that in the same panel. | 2026-10-01 |
| E-061 | Completing one cross-ministry task on the official journey takes about fourteen screens | not walked | not retrieved | hand-estimate | ASSUMED | Same. | 2026-10-01 |
| E-062 | Finding what you did last month takes about seven screens | not walked | not retrieved | hand-estimate | ASSUMED | Same. | 2026-10-01 |

---

## 6. Measured in this build — not claims about the world

These numbers are produced by running this repository's own code and describe the prototype
only. They are reported in the UI with a `computed` tag rather than a `sample` tag, and they are
reproducible: the judge page runs the same functions in the reader's browser.

| ID | Measurement | Method | Result |
|---|---|---|---|
| M-001 | Intent recall, whole test set | 306 hand-written queries × the shipped matcher, run in Node against the same source block the page uses | top-1 **93.5%**, top-3 **99.7%** |
| M-002 | Intent recall, held-out subset | the 209 queries whose normalised token string appears nowhere in the alias table | top-1 **90.4%**, top-3 **99.5%** |
| M-003 | Intent recall, in-table subset | the 97 queries that do appear verbatim in the table | top-1 **100%**, top-3 **100%** |
| M-004 | Alias table size | counted from the source | 359 hand-written aliases across 35 tasks, 66 of them in Devanagari, plus 35 English and 35 Hindi task titles used as additional match phrases |
| M-005 | Life-event graph | counted from the source | 9 bundles, 63 steps, dependency edges validated (no forward references, no orphan dependencies, no unknown task ids) |
| M-006 | Spec routing examples | the seven example queries printed in `docs/08-UMANG.md` §4 | 7 of 7 land on the intended task at score 100 |
| M-007 | Known miss | the one query in the test set that fails | `laid off government help` → routed to the grievance task instead of unemployment relief. Left unfixed on purpose: tuning the table to the test set would destroy the test set |

**Why the miss is left in.** The alias table is meant to be maintained from real query logs. Fixing
a failing test query by adding it as an alias converts a measurement into a tautology. The honest
move is to leave it visible, and to ship the "tell us what you were looking for" queue that a real
team would read every week.
