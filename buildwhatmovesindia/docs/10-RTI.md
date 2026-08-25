# 10 — JAANKARI · RTI Online
### जानकारी — information, knowing

> **Run:** `00-FOUNDATION.md` as `CLAUDE.md`, then this file. Autonomous, silent mode. Folder `10-jaankari-rti/`.
>
> **Build this second, after 07.** It has the strictest honesty constraints of the ten and will stress-test the fabrication firewall harder than anything else.

---

## 0. IDENTITY

**Thesis.** **Most RTI applications fail before anyone reads them** — wrong authority, wrong portal, vague question, asking for opinions instead of records. The product's job is to **prevent failure**, not to prettify a form.

**The jurisdiction fact that is the whole design.** rtionline.gov.in serves **Central Government** ministries, departments and public authorities. The portal explicitly warns that applications for State Government public authorities — **including the Government of NCT of Delhi** — will be returned **without refund of the fee**. Delhi runs its own portal. Most states run their own. **Verify this yourself, verbatim, and log it.**

**Other mechanics to verify:** ₹10 application fee, BPL applicants exempt · 30-day response, 48 hours where life or liberty is involved · First Appeal within 30 days of the response or the deadline · Second Appeal to the CIC within 90 days · **the CIC's Second Appeal portal now integrates with DoPT's RTI Online, retrieving application and first-appeal details from the First Appeal registration number** · registration numbers in the shape `DOPTR/E/YYYY/XXXXX` · payment by internet banking, cards and UPI · Section 8 exemptions · Section 7(6) — information supplied free if the deadline is missed · per-page fees for physical copies.

**The object.** *A specific record, held by a specific authority, that I have a statutory right to see.*

**Fingerprint.** **Paper and ink.** Manila, ink-blue, rubber-stamp violet. Status rendered as a stamp. A physically ticking 30-day clock. It looks like a file a citizen filed — because RTI is a citizen exercising a statutory right over the state, and the interface should behave like it knows that.

---

## 1. RESEARCH FIRST

**Load and study:** the portal's own guidelines page verbatim · the jurisdiction warning verbatim · the public-authority selection mechanism · the character/word constraints on the application text and what happens beyond them · the annexure/attachment mechanism · fee payment options and the BPL route · the registration-number format · the status vocabulary · the First Appeal flow and who the First Appellate Authority is · the Second Appeal integration with CIC · what happens when an application is transferred under Section 6(3).

**Then study the pain:** search "RTI rejected reason", "RTI wrong authority transferred", "RTI first appeal how to file", "RTI application too vague", "RTI portal state government returned". Read what people wrote that got rejected, and why.

**Resolve before building:** the exact character limit and how the portal handles overflow · the exact fee and waiver mechanics · whether the 30 days runs from submission or receipt · the current Section 8 exemption list.

---

## 2. JOBS & BASELINE

| # | Job | Beat by |
|---|---|---|
| 1 | Work out whether this portal can help me at all | ≥70% less time |
| 2 | File a well-formed request | ≥40% fewer steps |
| 3 | File a first appeal | ≥50% less time |
| 4 | Find the right public authority | — |
| 5 | Understand a refusal and know what to do | — |

**Job 1 is the headline.** Every hour spent preventing a misdirected application is an hour and ₹10 and thirty days saved.

---

## 3. ROUTE MAP

```
/                       the Jurisdiction Gate — screen one, always
/elsewhere/:state       honest redirect to the right portal
/authority              public authority finder
/write                  the request composer + Quality Meter
/write/review           diff view + character budget + submit
/pay                    fee, or the BPL waiver path
/requests               my requests
/requests/:id           one request: the file, the clock, the trail
/requests/:id/refusal   refusal decoder + Section 8 explainer
/requests/:id/appeal    First Appeal, pre-drafted on day 31
/appeal/second          Second Appeal, with the CIC integration explained
/receipt/:ref
/judge
```

---

## 4. SIGNATURE COMPONENTS

**`<JurisdictionGate>`** — screen one, before anything else. A searchable authority finder that answers honestly:

> *"This portal cannot serve the Maharashtra Revenue Department. Applications for State authorities are returned without refund of the fee. Here is Maharashtra's RTI portal →"*

And for Delhi specifically, because it is the most common and most surprising trap:

> *"Government of NCT of Delhi is a State authority. Even though it's in the capital, it does not go through this portal. Here is Delhi's →"*

**Turn the platform's biggest limitation into its most useful feature.** That inversion is the entire design thesis, and it is the single most valuable screen in all ten products.

**`<QualityMeter>`** — not a score out of ten. A **diagnostic with citations**:

| Diagnostic | What it says |
|---|---|
| Asks for an opinion or a reason | The Act covers information *held*, not justifications. Here's how to rephrase from "why did you…" to "provide the file notings relating to…" |
| Covers more than one subject | Likely to be transferred or partly refused. Split it. |
| No time period specified | The authority can respond with anything, or nothing. Add dates. |
| No specific record named | "All information about X" is the most-refused phrasing there is. Name the document. |
| May fall under an exemption | Here is which one and why it might apply. Here is the public-interest override. |
| Exceeds the character budget | Here's what moves to an annexure. |
| Requests third-party personal information | Explain the constraint before it becomes a refusal. |

**Each diagnostic cites its provision.** None of it says "AI suggests." It is a rules engine, with a language model doing the *phrasing* and never the *reasoning*.

**`<TheClock>`** — a visible statutory timer from the moment of filing. On day 31, **the First Appeal draft is already prepared and waiting** — pre-filled with the application reference, the dates, and the grounds. The user reviews and sends. **Most people miss their appeal window simply because nobody told them it opened.**

The clock also knows the 48-hour life-and-liberty case and treats it completely differently.

**`<FeeAndWaiver>`** — the BPL fee-waiver path is a **first-class flow**, not a checkbox in fine print. No extra friction, no additional justification demanded, no visual othering. Also surfaces Section 7(6): if the authority misses the deadline, the information must be supplied free — most applicants don't know this.

**`<TheTrail>`** — application → response → first appeal → second appeal as one readable thread with every document, every date, every deadline. Six months later you can reconstruct exactly what happened, which is precisely when you need to. Prints on A4 as a case record.

**`<RefusalDecoder>`** — a refusal cites a section. Explain what that section actually covers, whether the refusal looks well-founded on its face, and what the appeal grounds would be — **without asserting that the refusal is wrong.** State the provision, state what the applicant asked for, and let them decide.

---

## 5. AGENTS

- **`Patra`** — the strictest discipline in all ten products. It restructures the user's question, **never invents a claim, never asserts a legal position, always shows a diff**, and every suggestion carries the provision it derives from. Adversarially tested against fact injection.
- **`Pehredaar`** — the 30-day clock, the 48-hour clock, the first-appeal window, the 90-day second-appeal window.
- **`Bolti`** — many users here are reading in a second language and dealing with an intimidating statutory process.
- **`Rasta`** — *"passport delay ki jaankari"* → the likely authority, with the honest caveat that the user must confirm.
- **No `Kagaz`.** Nothing to read here.

---

## 6. SERVICE-SPECIFIC FAILURE STATES

**Wrong jurisdiction, discovered after payment.** The failure the Jurisdiction Gate exists to prevent. If it still happens, explain plainly: the application is returned, the fee is not refunded, and here is where to go now.

**Application transferred under Section 6(3).** Explain what that means for the clock and whether the applicant needs to do anything.

**Deemed refusal — 30 days passed with no response.** A distinct, designed state with its own appeal grounds and the Section 7(6) free-of-cost consequence surfaced.

**Refusal citing an exemption.** `<RefusalDecoder>`.

**Additional fee demanded for copies.** Explain the per-page mechanic, the electronic-format alternative, and the deadline consequence if the demand was late.

**Appeal window passed unnoticed.** Say so plainly and give the remaining options — never a dead end.

**Character limit hit mid-thought.** Not an error. Offer the annexure route and show the budget live as the user types.

**Payment succeeded, no registration number.** Reference shown immediately, three-state truth, "do not file again."

---

## 7. DESIGN DIRECTION

**Palette:** manila and buff paper, ink blue-black, rubber-stamp violet for status marks, and a single restrained red used **only** for a passed statutory deadline. Deliberately institutional, deliberately unfashionable, executed beautifully.

**Type:** a text serif for the application body — this is a legal document and it should look like one. A typewriter-adjacent mono for registration numbers and stamps, so `DOPTR/E/2026/XXXXX` can be read aloud accurately over a phone.

**Motion:** the clock ticks. Nothing else moves, ever.

**Print:** `<TheTrail>` is the print artefact. A complete case record on A4, with dates and stamps legible in greyscale, that a citizen can carry to an Information Commission hearing.

---

## 8. COPY EXAMPLES

| Instead of | Write |
|---|---|
| "This portal is for Central Government only" | "Who holds the information you want? — [search]. …That's a Maharashtra authority. This portal can't serve it, and an application filed here is returned without refunding the ₹10. Here's Maharashtra's portal →" |
| "Application submitted" | "Filed. Registration: DOPTR/E/2026/XXXXX. Write it down — it's the only key the portal accepts. The authority has 30 days. On day 31 your appeal window opens, and we'll have the draft ready." |
| "Your query is too vague" | "'All information about the tender' is the most-refused phrasing in RTI. Name the document instead — 'the technical evaluation report dated 12/03/2026'. [Why this matters]" |
| "Request denied under Section 8(1)(j)" | "Refused, citing the exemption for third-party personal information. That section covers information that has no relationship to public activity. You asked for [X]. If you believe it does relate to public activity, that's the ground for your appeal. [Read the section]" |
| "Fee: ₹10" | "₹10. Free if you hold a BPL card — no extra proof needed at this stage. Pay →" |
| "No response received" | "30 days have passed with no reply. In law this is a deemed refusal, and you can appeal now. Also: because they missed the deadline, the information must be supplied free of cost. Your appeal is drafted →" |

---

## 9. ACCEPTANCE TESTS

1. **The Jurisdiction Gate correctly identifies Central versus State for every authority in the test set, including NCT of Delhi.** Tested against the ledger.
2. **`Patra` cannot emit a factual claim, a legal assertion, or a citation absent from the rules engine.** Adversarially tested with a fact-injection and citation-injection suite. **This is the hardest test in all ten projects — do it properly.**
3. **Every Quality Meter diagnostic renders with its cited provision.** Automated.
4. **The clock arms the First Appeal draft on day 31 and handles the 48-hour case separately.**
5. **The BPL waiver path has no more steps than the paying path.** Step-count assertion.
6. **Persona D (60, `path`, `saral`, Hindi) completes job 1 unaided.**
7. **Persona F (screen reader) completes job 2 unaided, including the character-budget indicator.**
8. **Character budget is announced to screen readers as it changes, without flooding the live region.**
9. **Agent layer stubbed to fail; all five jobs complete — including writing the request manually.**
10. **`<TheTrail>` prints as a complete case record on A4, legible in greyscale.**
11. **`scan:facts` finds zero unsourced fees, deadlines, section references or timelines.**
12. **No screen asserts that a refusal is wrong or that an appeal will succeed.** Copy-linted.

---

## 10. NEVER

- Assert a legal position, or that a refusal is invalid, or that an appeal will succeed.
- Write a fact into the user's application.
- Cite a section that isn't in the rules engine with a verified source.
- Let a State-jurisdiction application through without the warning.
- Make the BPL path harder than the paying path.
- Invent an authority, a PIO, a fee, a deadline or a registration-number format.
- Show generated legal reasoning as anything other than `Draft — verify`.
