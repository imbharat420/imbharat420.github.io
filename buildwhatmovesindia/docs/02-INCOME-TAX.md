# 02 — HISAAB · Income Tax e-Filing
### हिसाब — the reckoning, the account

> **Run:** `00-FOUNDATION.md` as `CLAUDE.md`, then this file. Autonomous, silent mode. Folder `02-hisaab-income-tax/`.

---

## 0. IDENTITY

**Thesis.** Filing is one day; tax is 365 days. And in 2026 India is running **two legal vocabularies at once** — that gap is the product.

**The 2026 gift.** The Income-tax Act, 2025 took effect 1 April 2026, repealing the 1961 Act. **"Tax Year" replaces the Assessment Year / Previous Year pair.** Forms were renumbered and reorganised; the e-filing portal carries separate tabs for forms under the 2025 Act, the 1961 Act, and other Acts. Income earned before 1 April 2026 still follows the old structure, so both regimes run in parallel for years. **Millions of people and a great many professionals are about to be confused about which vocabulary applies to which year.** Nobody has built the bridge.

**The object.** *My tax situation this year: what's done, what's pending, what's waiting on someone else, and what it costs me if I ignore it.*

**Fingerprint.** Money renders in a **ledger idiom** — ruled lines, tabular lining figures, right-aligned columns, a running balance. That is the visual language of Indian accounting, and it reads as competence to exactly the people who need to trust it.

---

## 1. RESEARCH FIRST

**Load and study:** the current e-filing portal structure and its three form tabs · the Tax Year definition and transitional provisions · ITR form selection logic and which form suits which taxpayer · AIS and TIS · Form 26AS · e-verification methods · refund status states and what each means · outstanding demand · notice types and response flows · filing history and downloads · the old-regime/new-regime comparison tooling · pre-validation of bank accounts · updated-return utilities.

**Then study the pain:** search "refund not received income tax", "AIS mismatch", "which ITR form should I file", "e-verification failed", "income tax notice 143(1) meaning", "portal not loading filing deadline". Read practitioner forums and CA blogs — they document the real failure modes.

**Resolve before building:** the exact old-term ⇄ new-term mapping table (this is your core dataset — build it carefully and cite every row) · which deadlines apply to which regime in the transition · current refund-processing stages and their names.

---

## 2. JOBS & BASELINE

| # | Job | Beat by |
|---|---|---|
| 1 | Find out what I owe or am owed, and by when | ≥50% less time |
| 2 | Understand a notice I received | ≥40% fewer steps |
| 3 | Check refund status and know what to do about it | ≥50% less time |
| 4 | Work out which return applies to me | — |
| 5 | Gather the documents I need before starting | — |

**Personas that genuinely differ:** salaried single-employer · salaried who switched jobs mid-year · freelancer under presumptive taxation · small business · investor with capital gains · senior citizen with pension and interest income · first-time filer · **the professional filing for ninety others**.

---

## 3. ROUTE MAP

```
/                       Tax Home
/attention              what needs action, ranked by rupee consequence
/year/:taxYear          one year's full picture
/documents              the Document Shelf
/ais                    AIS Explainer
/refund                 refund tracker + diagnosis
/notices                notices, decoded
/notices/:id            one notice, explained + response path
/rosetta                the old-Act ⇄ new-Act translator (also a panel everywhere)
/filing/:step           guided filing (path grammar)
/pro                    professional workspace (rail grammar, bulk)
/receipt/:ref
/judge
```

---

## 4. SIGNATURE COMPONENTS

**`<RosettaPanel>`** — the headline feature. A persistent toggle on **every** screen: old-Act ⇄ new-Act terminology, with the mapping shown inline. *"Assessment Year 2026-27"* ⇄ *"Tax Year 2025-26"*. Old section number ⇄ its 2025-Act equivalent. Old form number ⇄ new form number. Searchable in both directions, so a user who only knows "80C" finds the new provision, and a user reading the new Act finds what their CA called it. **Every mapping row cites its source.** This product does not exist and a lot of people need it.

**`<TaxHome>`** — not a dashboard. Five questions answered above the fold, each with a rupee figure attached to inaction:
*What needs my attention? · What is already done? · What is pending on someone else (employer, bank, deductor)? · What changed since I last looked? · What deadline actually costs me money?*

**`<AISExplainer>`** — the Annual Information Statement is a firehose. Reduce it to three sentences: *"Three entries don't match what you'd expect. A bank has reported interest you may not have declared. One entry looks like a duplicate."* Every claim links to the exact AIS row. `Kagaz` reads it; the user decides.

**`<RefundDiagnosis>`** — not a status string, a diagnosis. *"Your refund is held. The most common cause at this stage is a bank account that failed pre-validation. Here's how to check yours."* Each stage names its likely blockers.

**`<DocumentShelf>`** — tells you what you still need **before** you start, not on page four. Form 16, interest certificates, capital-gains statements, home-loan certificate, 26AS, AIS — each with a "who do I ask for this" line and a "what if they won't give it" line.

**`<ProvenanceNumber>`** — every computed figure carries a chip and a "how this was calculated" expander showing the inputs and the rule. Non-optional.

---

## 5. AGENTS

- **`Kagaz`** — reads Form 16, salary slips and interest certificates **on-device**, extracts, and **explains**. Redaction happens client-side. Never auto-fills a return.
- **`Sahayak`** — per-field: what is this, where on your Form 16 is it, why is it asked.
- **`Pehredaar`** — advance-tax instalments, filing deadlines, e-verification window, response deadlines on notices. Ranked in rupees of penalty.
- **`Rasta`** — *"refund kab aayega"*, *"which itr for freelancer"* → the right screen.
- **No `Patra`.** Nothing with legal consequence gets drafted here.

---

## 6. THE HARD LINE ON ADVICE

> **Explain the rule. Show the user's data. Never recommend a choice.**

- ✗ *"You should choose the new regime."*
- ✓ *"Under the new regime this figure is ₹X. Under the old, ₹Y. The difference comes mainly from these three deductions. Here is the calculation for each."*

Never state a filing obligation as certain for an individual. Never interpret a notice as "you're fine" or "you're in trouble." Explain what the notice *type* generally means, cite the source, and route to the response path.

Every screen touching a legal position carries the register toggle so a professional can read `adhikarik` and a first-timer can read `saral` — **the same facts, different language, never different substance.**

---

## 7. SERVICE-SPECIFIC FAILURE STATES

**Portal unavailable near a deadline.** The defining seasonal failure. Save everything locally, show exactly what is saved and what isn't, and tell the user what their position is if the deadline passes during an outage.

**E-verification fails after successful filing.** A return filed but unverified is effectively not filed. This must be impossible to miss — persistent, loud, with the countdown and every alternative verification route.

**Bank account not pre-validated.** Silently blocks refunds for months. Detect and surface before filing.

**AIS updates after you've filed.** Explain what it means and what the options are.

**Notice deadline approaching with no response drafted.** Escalating, but capped — never manufactured urgency.

**Two-regime confusion.** A user applies a 1961-Act form or term to a 2025-Act year, or vice versa. The Rosetta layer should catch this at input and explain, not reject.

---

## 8. DESIGN DIRECTION

**Palette:** ledger paper — warm off-white, ink blue-black, a single accounting red used **only** for amounts owed, a muted green **only** for amounts due back. Never both as generic status colours.

**Type:** a text serif or a sturdy humanist sans for reading, tabular lining figures for every number, a monospace for reference numbers and PANs so they can be read aloud over a phone.

**Density:** `rail` is the professional's default and it should be genuinely dense — sortable tables, keyboard shortcuts, bulk actions, no onboarding. `path` is the first-timer's default. Neither should feel like the other one degraded.

**Print:** a computation summary and the receipt must print correctly on A4. People take these to their CA.

---

## 9. COPY EXAMPLES

| Instead of | Write |
|---|---|
| "Assessment Year 2026-27" | "Tax Year 2025-26 *(this used to be called Assessment Year 2026-27)*" |
| "Refund status: Processed" | "Your return has been processed. The refund has not necessarily reached your bank yet. Here's how to check that." |
| "Outstanding demand" | "The department says you owe ₹X. You can pay it, or you can disagree — here's how to do each." |
| "Invalid PAN" | "PAN should be 10 characters — five letters, four digits, one letter. Example: ABCDE1234F." |
| "Return filed successfully" | "Filed. **Not yet verified.** A return that isn't verified within the window is treated as never filed. Verify now →" |

---

## 10. ACCEPTANCE TESTS

1. **Rosetta translates in both directions with a cited source for every mapping row.** Unit-tested against the ledger.
2. **No screen states a personal tax obligation as certain.** Copy-linted.
3. **Every computed number renders with a provenance chip and an inputs expander.** Automated.
4. **Persona J (professional, `rail`, `adhikarik`) completes job 1 in under half the baseline steps with zero onboarding shown.**
5. **Persona E (first-time internet, `path`, `saral`) completes job 4 unaided.**
6. **Unverified-return state is unmissable in all three grammars and both screen readers.**
7. **Agent layer stubbed to fail; all five jobs complete.**
8. **`scan:facts` finds zero unsourced rates, limits, deadlines or section references.**
9. **Computation summary prints complete on A4.**
10. **Pseudo-locale build shows no layout break in the ledger tables.**

---

## 11. NEVER

- Give tax advice, recommend a regime, or predict an assessment outcome.
- Show a real-looking PAN, refund amount, or demand notice as anything but `sample-data`.
- Fabricate a rate, slab, limit, deadline or section reference.
- Let a filed-but-unverified return look complete.
- Bury the two-regime distinction to keep a screen tidy.
