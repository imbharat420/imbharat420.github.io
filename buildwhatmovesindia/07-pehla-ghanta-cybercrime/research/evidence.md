# Evidence ledger — 07 PEHLA GHANTA

**Read this first.** This prototype was built without loading the live official
portals. No page was fetched, no help text was read, no fee schedule was
verified. **Every row below is therefore `ASSUMED` tier**, which under
`docs/00-FOUNDATION.md` §2 means *prototype fiction that must be visibly
labelled in the running UI*.

That is why the running product marks **every** figure as sample data —
including the helpline number itself, the day counts, the escalation order and
the baseline step counts on `#/judge`. There is no row in this file that
licenses an unlabelled fact anywhere in the interface.

The claims below are the design assumptions the interface is built on. They are
written down so that the first thing a reviewer with a browser can do is check
them, one row at a time, and either promote them to `VERIFIED` with a quote or
strike them out.

**Review by: 1 October 2026.** After that date treat every row as stale.

| ID | Claim | Source URL | Retrieved | Verbatim (≤15 words) | Confidence | Design implication | Review by |
|---|---|---|---|---|---|---|---|
| A-01 | A national helpline for cyber financial fraud is reachable on a short code, and reporting there fast is what triggers holds at receiving banks. | not fetched in this build | — | — | ASSUMED | The whole product. One `tel:` link is the first interactive element after the landing question. Number rendered inside `<data class="sample">`. | 2026-10-01 |
| A-02 | The short code is `1930`. | not fetched in this build | — | — | ASSUMED | Shown as sample data with an explicit "check the current number" line directly beneath the button. Never presented as verified. | 2026-10-01 |
| A-03 | A national cybercrime reporting portal exists and takes a written complaint that is separate from the helpline call. | not fetched in this build | — | — | ASSUMED | `#/after` models three distinct steps — helpline, written complaint, FIR — and says plainly that doing one does not do the others. | 2026-10-01 |
| A-04 | Reporting is coordinated by a central body under the home ministry, with a back-end platform that routes reports to banks. | not fetched in this build | — | — | ASSUMED | The product never names or implies a backend. `#/receipt` states that nothing was sent to any government system. | 2026-10-01 |
| A-05 | Recovery likelihood falls sharply with elapsed time — the "golden hour" principle. | not fetched in this build | — | — | ASSUMED | The stopwatch, and the sixty-cell minute band. The band's caption refuses to state odds: "This bar counts your minutes. It does not count your chances." | 2026-10-01 |
| A-06 | Since early 2026 the standard instruction is that banks restrict only the **disputed amount**, not the entire account. | not fetched in this build | — | — | ASSUMED | The single most load-bearing sentence in `#/script` and `#/frozen`. Both carry a sample tag telling the reader to confirm it with the bank. | 2026-10-01 |
| A-07 | An FIR at a police station is a separate step from the portal complaint, and banks often ask to see it. | not fetched in this build | — | — | ASSUMED | The third block of `#/script` exists only because of this row. `#/after` puts it in its own table row with its own "what it does not do" column. | 2026-10-01 |
| A-08 | A large population has its **own** accounts frozen because fraud money passed through them, and is served by almost nothing. | not fetched in this build | — | — | ASSUMED | `#/frozen` — a whole route, a chain diagram, a document checklist, an escalation table and a draft letter. | 2026-10-01 |
| A-09 | The escalation order for a frozen account runs branch → bank grievance officer → investigating officer → ombudsman. | not fetched in this build | — | — | ASSUMED | The `#/frozen` escalation table. Marked sample in its caption. | 2026-10-01 |
| A-10 | Reasonable waiting windows before escalating are roughly 7, 15, 15 and 30 days. | not fetched in this build | — | — | ASSUMED | The "wait before escalating" column. Every cell is a `<data class="sample">`. A line under the table says every day count is sample data. | 2026-10-01 |
| A-11 | A complaint acknowledgement can reasonably be expected within about 24 hours. | not fetched in this build | — | — | ASSUMED | The first row of "Who to chase, and when" on `#/after`, and the first row of the receipt's next-steps table. Sample-tagged. | 2026-10-01 |
| A-12 | "Digital arrest" fraud — a video call from a fake officer demanding payment to clear a case — is a common and current pattern. | not fetched in this build | — | — | ASSUMED | `#/panic` exists for this alone: one no-scroll screen, forwardable, holding no personal data. | 2026-10-01 |
| A-13 | No Indian agency arrests anyone over a video call, and none asks for money to clear a name. | not fetched in this build | — | — | ASSUMED | The three sentences on the Panic Card. Stated as flat fact because the whole value of the card is that it does not hedge. **The row that most needs verifying before this text is used anywhere real.** | 2026-10-01 |
| A-14 | Reports involving a woman or a child are handled through a separate, more protective route, and can be filed without a name. | not fetched in this build | — | — | ASSUMED | `#/protected` — no clock, no personal fields, an explicit promise about what is not stored. | 2026-10-01 |
| A-15 | Child, women's and emergency helplines exist on short codes `1098`, `181` and `112`. | not fetched in this build | — | — | ASSUMED | Listed on `#/protected` inside a `data-sample="true"` panel with a "confirm the current numbers" line above them. | 2026-10-01 |
| A-16 | The transaction reference a bank prints is called UTR, and also appears as RRN, UPI Ref, Transaction ID or Order ID depending on the app. | not fetched in this build | — | — | ASSUMED | `#/fail/f-no-utr` and the `Explain this field` panel. The four-row "where to look" table is sample-tagged. | 2026-10-01 |
| A-17 | Not having the UTR is the single most common blocker, and reporting without it is still worth doing immediately. | not fetched in this build | — | — | ASSUMED | The failure screen leads with "This is the most common blocker, and it stops nobody." Step 4 of the urgent path links straight to it. | 2026-10-01 |
| A-18 | "Pay a fee to release or unfreeze your money" is a second fraud aimed at people already defrauded. | not fetched in this build | — | — | ASSUMED | Action 5 of the six: "Do not pay a release fee." Also `#/fail/f-pay-callback`. | 2026-10-01 |
| A-19 | Fraudsters commonly ask victims to install a screen-sharing or remote-help app, or a sideloaded APK. | not fetched in this build | — | — | ASSUMED | Action 2 of the six, phrased to name the three concrete things rather than "be careful online". | 2026-10-01 |
| A-20 | The victim's own phone is often needed for a bank call-back within minutes. | not fetched in this build | — | — | ASSUMED | Action 6: "Keep this phone free." | 2026-10-01 |
| A-21 | Baseline: the official journey takes roughly 6 taps and 3 screens before a helpline number is dialable, and asks around 24 fields before a first save. | not fetched in this build | — | — | ASSUMED | The comparison table on `#/judge`. **Nobody re-walked the live portal for this build**, so the baseline column is an estimate and is labelled as sample in its caption and in the footer's "what this prototype fakes" list. | 2026-10-01 |
| A-22 | People screenshot government pages to WhatsApp, and print them at cyber cafés on 58 mm thermal rolls. | not fetched in this build | — | — | INFERRED from `docs/00-FOUNDATION.md` §9 and §13, which state it as a given | Graded print stylesheet, A4 plus a 58 mm variant, plus "Share redacted" that masks the name, phone and most of the reference before producing shareable text. | 2026-10-01 |
| A-23 | Speech synthesis quality for Indian languages varies so widely by device that read-aloud cannot be the only path to any content. | not fetched in this build | — | — | INFERRED from the reasoning in `docs/00-FOUNDATION.md` §8 on Bolti | Every "Read aloud" button reads text that is already fully visible on screen. No content is audio-only. | 2026-10-01 |

## Conflicts logged

None yet, because nothing was fetched. When two sources are eventually loaded
and disagree — the foundation document warns that several of these services have
three published answers to the same question — log both here, mark the row
`REPORTED — conflicting`, resolve against the official page, and write the
resolution into this section rather than silently picking one.

## What would move a row off ASSUMED

For each row above, in order of how much damage a wrong value does:

1. **A-02 and A-15** (helpline numbers). A wrong number in an emergency is the
   worst possible defect in this product. These need a quote from an official
   page, not a secondary source.
2. **A-13** (the Panic Card's three sentences). Stated without hedging by
   design. If any part of it is not exactly right, the card must be rewritten
   before it is shown to anybody.
3. **A-06** (disputed amount only). The single sentence the Frozen Account
   Helper is built around.
4. **A-07** (FIR is separate). Getting this wrong sends people to the wrong
   building.
5. **A-10, A-11** (day counts). Wrong numbers here cause people to escalate too
   early or wait too long.
6. **A-21** (baseline). Until the official portal is re-walked and hand-counted,
   the headline improvement claim is an estimate and must stay labelled as one.
