# 05 — BHAVISHYA · EPFO
### भविष्य — the future

> **Run:** `00-FOUNDATION.md` as `CLAUDE.md`, then this file. Autonomous, silent mode. Folder `05-bhavishya-epfo/`.

---

## 0. IDENTITY

**Thesis.** This is the most emotionally loaded money in an Indian household, and the portal treats it like a database table. **Make it a life story.**

**The 2026 gift.** EPFO 3.0 rules took effect 29 June 2026 under the Centralised IT Enabled Services platform — UPI- and ATM-based withdrawal, higher auto-settlement limits, member self-correction of personal details, reduced employer dependence. Rollout is phased and availability varies by region. **The mental model is shifting from "apply and wait three months" to "money I can reach," and no interface has caught up.** Verify the current rollout state before building around any specific feature.

**The object.** *Where is my money, how did it get there, what's missing, and what can I actually do with it?*

**Fingerprint.** The **passbook** — rendered as an actual passbook, with the ruling conventions, column structure and running balance of the real thing. Not a card, not a chart, not a dashboard. And it prints perfectly on A4, which is what people actually want.

---

## 1. RESEARCH FIRST

**Load and study:** the current member portal and its consolidated state · UAN activation and its failure modes · passbook access and what it shows · claim types (Form 19, 10C, 31 and their successors) and eligibility · auto-settlement limits and criteria · transfer (Form 13) mechanics · KYC requirements and seeding · nomination · exit-date marking and who controls it · pension-related information and the PPO · service history · the current UPI/ATM withdrawal state and its conditions · grievance route (EPFiGMS).

**Then study the pain:** search "PF claim rejected reason", "EPF transfer stuck", "UAN not activated", "PF contribution not showing employer", "exit date not marked", "PF withdrawal rejected name mismatch". This is where the real product is — claim rejection after a two-month wait is the single most demoralising experience in Indian social security.

**Resolve before building:** the current claim-rejection reason taxonomy · exact auto-settlement conditions · what a member can self-correct versus what still needs the employer · which UPI/ATM features are live where.

---

## 2. JOBS & BASELINE

| # | Job | Beat by |
|---|---|---|
| 1 | See my balance and how it got there | ≥50% less time |
| 2 | Find out why a claim is stuck or rejected | ≥50% less time |
| 3 | Update KYC / fix a mismatch | ≥40% fewer steps |
| 4 | Find a missing contribution and know what to do | — |
| 5 | Decide whether to withdraw or leave it | — |

---

## 3. ROUTE MAP

```
/                     the Timeline (this IS the home page)
/passbook             the passbook, printable
/passbook/:employer   one employer's period
/gaps                 Gap Detective
/claim                Claim Weather → pre-flight → file
/claim/:id            claim timeline and diagnosis
/kyc                  KYC state and fixes
/nomination
/transfer
/decide               Withdraw vs Keep (calculator, not adviser)
/receipt/:ref
/judge
```

---

## 4. SIGNATURE COMPONENTS

**`<TheTimeline>`** — the home page. Every employer, every month, every contribution, every **gap**, as a scrollable life story with interest compounding visible as it accrues. You can see the three months in 2019 when the employer stopped depositing. You can see the job you forgot you had. **This is the feature people screenshot and send to their family.**

In `rail` it becomes a dense contribution table; in `path` it becomes "let's walk through your work history year by year." Same data.

**`<GapDetective>`** — *"March 2019 shows no contribution from [employer]. This usually means one of four things. Here's how to check which, and here's the exact escalation if it's the employer's fault."* Concrete, named, actionable, sourced.

**`<ClaimWeather>`** — the highest-value component in the project. Before you file, a pre-flight check of the things that actually cause rejection: KYC unverified · name mismatch against Aadhaar · date-of-birth mismatch · bank account not seeded · Aadhaar not linked to UAN · exit date not marked by the employer · a previous transfer still pending. Each with a fix path and an honest "this one needs your employer, and here's how to chase them."

**`<Passbook>`** — the fingerprint. Real passbook ruling, columns for employee share, employer share, pension share, and a running balance. Prints on A4 and reads correctly in a screen reader as a data table with proper headers.

**`<WithdrawOrKeep>`** — a calculator, not an adviser. *"₹1,00,000 withdrawn today. At the current declared rate, that amount would have become approximately ₹X by age 58. Here is the arithmetic."* Shows every step. **Names no right answer.** Rate must be sourced and dated.

---

## 5. AGENTS

- **`Bolti`** matters more here than anywhere. A large share of EPF members are not comfortable readers. A spoken three-sentence answer to *"where is my money"* in their own language is transformative.
- **`Jasoos`** — claim-status opacity. Reconstruct what happened and give a decision.
- **`Pehredaar`** — KYC gaps, missing nomination, pending transfer, exit date unmarked.
- **`Sahayak`** — *"what is EPS?"*, *"why is there a pension column?"*, *"what does 'seeded' mean?"*
- **No `Patra`** except for the employer-chase message, which is a template the user edits, not a generated claim.

---

## 6. SERVICE-SPECIFIC FAILURE STATES

**Claim rejected after weeks.** The defining failure. A designed screen: the exact reason in plain language, whether it's fixable, what to fix, and how long the refile takes. Never a code.

**Employer hasn't marked the exit date.** Blocks withdrawal entirely and the member cannot fix it. Explain, give the chase template, and give the escalation route.

**Name mismatch across UAN / Aadhaar / bank.** Explain which of the three is treated as authoritative and what the correction sequence is.

**Contribution missing for a period.** Distinguish "employer didn't deposit" from "not yet reflected" from "you weren't enrolled" — three very different situations with three different actions.

**Two UANs.** More common than anyone admits. Detect and give the merge path.

**Transfer pending, blocking a claim.** Explain the dependency plainly.

**UPI/ATM withdrawal not available in this region yet.** Say so honestly rather than showing a dead control.

---

## 7. DESIGN DIRECTION

**Palette:** a savings passbook — cream stock, a deep institutional blue, a single accounting green used **only** for money going in, red **only** for money going out. The compounding interest gets its own quiet accent. Nothing celebratory; this is serious money.

**Type:** a warm text serif for the timeline narrative, tabular lining figures for the passbook columns, mono for UAN and reference numbers.

**Motion:** the compounding visualisation may animate on first view **only**, and never under `prefers-reduced-motion`. Nothing else moves.

**Print:** the passbook is the print artefact. It must be pixel-correct on A4 and readable in greyscale.

---

## 8. COPY EXAMPLES

| Instead of | Write |
|---|---|
| "Claim rejected" | "Your claim was returned. The reason given is a name mismatch — your UAN says 'Rajesh Kumar', your bank says 'Rajesh Kumar Singh'. Fix the bank KYC and refile. It usually takes 3–5 days to reprocess." |
| "Exit date not marked" | "Your last employer hasn't recorded your leaving date. Until they do, you can't withdraw. Only they can fix this — here's a message you can send them, and here's what to do if they don't reply." |
| "KYC pending" | "Your Aadhaar isn't linked to your UAN yet. Almost every claim rejection starts here. Fix it now →" |
| "Balance: ₹4,52,310" | "₹4,52,310 — built from 94 monthly contributions across 3 employers since 2014, plus ₹78,220 of interest." |
| "Service unavailable" | "EPFO's system isn't responding right now. Nothing you've entered is lost — it's saved on this phone. Try again in a few minutes." |

---

## 9. ACCEPTANCE TESTS

1. **Every balance, contribution and interest figure is unmistakably `sample-data` — visible even in a cropped screenshot.** Automated visual check.
2. **`<Passbook>` reads correctly as a data table in NVDA and TalkBack with proper row/column headers.**
3. **Claim Weather correctly flags all documented rejection causes.** Tested against the ledger's taxonomy.
4. **Withdraw-or-Keep shows its arithmetic and makes no recommendation.** Copy-linted for recommendation language.
5. **Persona E (first-time internet, `path`, `saral`, Devanagari) completes job 1 unaided.**
6. **Persona L (helping a parent, assist mode) completes job 2 with the co-pilot view and the no-PII checklist link.**
7. **`Bolti` gives an accurate spoken summary of `/` in Hindi, verified against rendered content.**
8. **Agent layer stubbed to fail; all five jobs complete.**
9. **Passbook prints pixel-correct on A4 and is legible in greyscale.**
10. **`scan:facts` finds zero unsourced rates, limits, timelines or eligibility rules.**

---

## 10. NEVER

- Fabricate a balance, a contribution, an interest rate, or a claim status.
- Recommend withdrawing or not withdrawing.
- Present a rejection as final without the fix path.
- Show a real-looking UAN or Aadhaar. Aadhaar is masked always and **never logged**.
- Imply a feature is available in a region where the rollout hasn't reached.
