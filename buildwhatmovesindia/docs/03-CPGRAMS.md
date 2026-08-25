# 03 — SUNWAI · CPGRAMS
### सुनवाई — a hearing, being heard

> **Run:** `00-FOUNDATION.md` as `CLAUDE.md`, then this file. Autonomous, silent mode. Folder `03-sunwai-cpgrams/`.

---

## 0. IDENTITY

**Thesis.** A grievance is a **case with a clock**, not a form submission. The failure loop is: file → wait → receive *"Disposed"* → not understand → give up. Break that loop and you have the product.

**The object.** *An open case with a countdown, a department on the other end, and a ladder I can climb.*

**Fingerprint.** The case as a **physical file**: a stamped cover sheet, a date stamp for every event, a margin timeline. Status is a rubber stamp, not a coloured pill. Instantly legible to anyone who has visited an Indian government office — and it prints.

---

## 1. RESEARCH FIRST

**Load and study:** the current CPGRAMS lodging flow · department and subordinate-office selection · the grievance categories · **the exclusion list** (what CPGRAMS explicitly will not handle) · attachment rules and limits · the reminder mechanism · the appeal mechanism and who the appellate authority is · status vocabulary and what each status actually means · the multilingual and voice-assistance features already present · the feedback/rating step after closure · timelines the department is expected to meet.

**Then study the pain:** search "CPGRAMS disposed but not resolved", "grievance closed without action", "CPGRAMS appeal how to", "grievance wrong department transferred". Read what people say happened after "Disposed."

**Resolve before building:** the exact current exclusion list, verbatim · the exact status vocabulary · the appeal window and who hears it · what a "reminder" does and when it's allowed.

---

## 2. JOBS & BASELINE

| # | Job | Beat by |
|---|---|---|
| 1 | File a grievance **in the right place** | ≥40% fewer steps |
| 2 | Find out what actually happened to it | ≥50% less time |
| 3 | Escalate when nothing happened | ≥40% fewer steps |
| 4 | Work out whether this is even a CPGRAMS matter | — |
| 5 | Attach the right evidence for my category | — |

Job 4 is the one nobody currently supports, and it is where the most human time is wasted.

---

## 3. ROUTE MAP

```
/                        the Eligibility Gate (screen one, always)
/elsewhere/:forum        honest redirect when this isn't the right door
/file                    guided grievance composition
/file/authority          department / office finder
/file/evidence           the Evidence Kit for this category
/file/review             diff view + submit
/cases                   my cases
/cases/:id               one case: the file, the ladder, the clock
/cases/:id/decode        Disposal Decoder
/cases/:id/appeal        appeal, pre-drafted
/receipt/:ref
/judge
```

---

## 4. SIGNATURE COMPONENTS

**`<EligibilityGate>`** — screen one, thirty seconds, before anything else. Is this actually a CPGRAMS matter, or is it an RTI request, a sub-judice matter, a service matter, a policy disagreement, or something for a different forum? **Redirect to the right door before the user loses thirty days finding out the hard way.**

Turning the exclusion list from small print into the first and most useful screen is the entire design move. When it redirects, it must redirect *usefully* — name the right forum, link it, and say what to bring.

**`<TheLadder>`** — a visible escalation staircase: initial grievance → reminder → appeal → next authority. For each rung: days remaining, **what that rung can actually do**, and a one-tap draft for the next step. The user always knows which rung they are on and when the next unlocks.

**`<DisposalDecoder>`** — the department writes officialese; translate it.
*"Disposed"* → *"The department has closed your grievance. **That does not mean it was resolved.**"* Then: *"Here are your three real options, and what each costs you in time."*

**`<EvidenceKit>`** — per grievance category, a checklist of what to attach and why. A grievance without the right document is a grievance that gets closed.

**`<DraftDiff>`** — `Patra` restructures what the user wrote and shows it as a **diff against their own words**: adds the missing date, flags that no specific outcome was requested, notes three separate issues bundled into one, warns where a sentence is an accusation rather than a fact. The user accepts or rejects **each change individually**. It never invents a fact, never adds a claim, never signs the user's name to a sentence they did not write.

**`<CaseFile>`** — the fingerprint component. Cover sheet, date stamps, margin timeline. Renders in three grammars and prints on A4 so the user can carry it to an office.

---

## 5. AGENTS

- **`Patra`** — with the diff discipline above, enforced structurally, not by prompt.
- **`Rasta`** — *"bijli ka bill galat hai"*, *"pension nahi aayi"*, *"passport delay"* → the right department, or the right *other* forum.
- **`Pehredaar`** — the appeal window, the reminder window, the response deadline.
- **`Bolti`** — this product serves many users who are angry, tired, and reading in a second language. A three-sentence spoken summary of "where is my case" matters here more than almost anywhere.

---

## 6. SERVICE-SPECIFIC FAILURE STATES

**Grievance transferred to another department.** Explain what that means for the clock, and whether the user has to do anything.

**Closed with a one-line remark.** The Disposal Decoder is the designed screen for this — not an error state, the most important state in the product.

**Wrong forum discovered after filing.** Explain honestly, say whether the fee/time is recoverable, and route to the right door.

**Attachment rejected for size or format.** Offer client-side compression and format conversion before failing.

**Appeal window passed unnoticed.** Say so plainly, and give the remaining options rather than a dead end.

**Department never responded at all.** A distinct state from "disposed", with distinct options.

---

## 7. DESIGN DIRECTION

**Palette:** government file — manila and buff, ink blue-black, a rubber-stamp violet for status marks, a restrained red used only for a passed deadline. Deliberately unfashionable, deliberately institutional, executed well.

**Type:** a workhorse text face; a typewriter-adjacent mono for reference numbers and stamps. Generous line height — much of this text is read by tired people in a second language.

**Motion:** the clock ticks. Nothing else moves.

**Tone:** calm and procedural, never sympathetic-sounding. People filing grievances have been placated enough. Give them dates, options and mechanisms.

---

## 8. COPY EXAMPLES

| Instead of | Write |
|---|---|
| "Disposed" | "Closed by the department. This does not mean it was resolved." |
| "Under process" | "With the department. They have N days left to respond." |
| "Grievance registered successfully" | "Registered. Reference: XYZ. The department has N days. We'll tell you when the appeal window opens on day N+1." |
| "Please provide more details" | "Add the date this happened and what outcome you want. Without those two things, departments usually close grievances without action." |
| "We're sorry for the inconvenience" | *(delete — say what happens next instead)* |

---

## 9. ACCEPTANCE TESTS

1. **The Eligibility Gate correctly redirects all documented exclusion categories, each with a named alternative forum.** Tested against the ledger's verbatim exclusion list.
2. **`Patra` cannot emit a factual claim absent from the user's input.** Adversarially tested with a fact-injection suite.
3. **Every diff change is individually acceptable and rejectable by keyboard.** Automated.
4. **The Ladder shows correct days-remaining at every rung, including after a transfer.**
5. **Persona D (60, low confidence, `path`, `saral`, Hindi) completes job 1 unaided.**
6. **Persona F (screen reader) completes job 2 unaided, including reading the Disposal Decoder.**
7. **Agent layer stubbed to fail; all five jobs complete — including filing, manually.**
8. **Case file prints complete on A4 with all date stamps legible.**
9. **`scan:facts` finds zero unsourced timelines, department names or status strings.**
10. **Bolti's screen summary is accurate for `/cases/:id` in Hindi, verified against the rendered content.**

---

## 10. NEVER

- Let the UX encourage an RTI, sub-judice or excluded matter to be filed as a grievance.
- Write a fact, a date, an amount or an allegation into the user's grievance.
- Present a status string without its plain-language meaning.
- Use sympathetic filler where a mechanism belongs.
- Invent a department, an officer, a timeline or an appellate authority.
