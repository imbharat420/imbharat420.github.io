# SETU-10 — Build Kit
### Claude Code skills, subagents, CI gates, and the templates that enforce everything in the master prompt

A rule that lives only in a prompt gets forgotten by turn forty. A rule that fails a build does not. Everything below turns intent into mechanism.

---

## 1. WORKSPACE SETUP

```
setu-10/
├── CLAUDE.md                    ← §2 below; the always-loaded contract
├── 01-MASTER-PROMPT.md
├── 02-PROJECT-BRIEFS.md
├── 03-BUILD-KIT.md
├── .claude/
│   ├── skills/                  ← §3
│   │   ├── evidence-ledger/SKILL.md
│   │   ├── a11y-gate/SKILL.md
│   │   ├── indian-format/SKILL.md
│   │   ├── failure-matrix/SKILL.md
│   │   ├── grammar-switch/SKILL.md
│   │   ├── anti-slop/SKILL.md
│   │   └── persona-run/SKILL.md
│   ├── agents/                  ← §4
│   │   ├── researcher.md
│   │   ├── a11y-auditor.md
│   │   ├── red-team.md
│   │   └── perf-hawk.md
│   └── commands/                ← §5
│       ├── new-project.md
│       ├── baseline.md
│       ├── audit.md
│       └── ship.md
├── protocols/
├── tools/
│   ├── anti-slop-lint/
│   ├── fabrication-scan/
│   └── persona-harness/
└── 01-yatra-irctc/ … 10-jaankari-rti/
```

---

## 2. `CLAUDE.md` — the always-loaded contract

Keep this **short**. It is loaded on every turn; long files get skimmed. Detail lives in the skills.

```markdown
# SETU-10

Ten independent Indian citizen-service products on six shared protocols.
Full brief: 01-MASTER-PROMPT.md · 02-PROJECT-BRIEFS.md · 03-BUILD-KIT.md

## Non-negotiable

1. SILENT MODE. No narration, no planning essays, no permission-asking for
   reversible decisions. Ask only about decisions, never about information.
2. FABRICATION FIREWALL. No number, fee, deadline, statutory section, status
   string or eligibility rule ships unless it traces to research/evidence.md
   or is rendered with the `sample-data` treatment. `npm run scan:facts` gates it.
3. NO OFFICIAL AFFILIATION. Persistent provenance banner on every project.
   No government emblems or verification marks. Ever.
4. THREE GRAMMARS ARE STRUCTURAL. `rail` / `card` / `path` from the first
   component. Never retrofitted. A grammar switch never loses place or draft.
5. AGENTS PREPARE, HUMANS COMMIT. No agent submits, pays, or transmits
   personal data. Every agent output carries a provenance chip.
   Every agent path degrades to a working manual path.
6. THREE-STATE TRUTH. not-submitted / uncertain / confirmed. Never binary.
   Idempotency key generated client-side and shown to the user as the reference.
7. ACCESSIBILITY IS STRUCTURAL. WCAG 2.2 AA floor, ARIA APG for custom widgets,
   GIGW 3.0 checkpoints. The Fit panel is personalisation, not the strategy.
8. ANTI-SLOP. See .claude/skills/anti-slop. Zero violations to ship.
9. EVERY PROJECT NEEDS A FINGERPRINT — one deliberate, unusual, documented
   design decision a template would never make.

## Before writing UI code for any project

- [ ] research/evidence.md populated, confidence-tiered, review-dated
- [ ] research/baseline.md — steps + seconds for top 3 tasks on the official portal
- [ ] research/jobs.md — top 5, high-stress, high-risk, power-user, a11y-critical
- [ ] docs/fingerprint.md — the decision and its reasoning

## Definition of done

`npm run audit` green on all 15 gates (01-MASTER-PROMPT.md §14),
plus the Red Team section of audit-report.md written and answered.

## Stack

Default: ship almost no JS (Astro islands / Next RSC). Two of the ten MUST
use a different stack to prove protocol portability. Never ship a default
shadcn/Inter/violet theme as a project's identity.
```

---

## 3. SKILLS

Each is a folder with a `SKILL.md`. Descriptions must be trigger-shaped — Claude decides to load a skill from its description alone.

### `evidence-ledger`
> **Description:** Use whenever researching an official Indian government service, or before writing any UI copy containing a number, fee, deadline, statutory section, form number, or status string. Enforces the evidence ledger schema, confidence tiers, and review-by dates.

Contents: the ledger schema · the four confidence tiers with worked examples · the rule that `ASSUMED` must be visibly labelled in the running UI · a source-priority list (official page → ministry PDF → practitioner publication → user report) · guidance that user reports establish *pain*, never *rules* · a reminder that Indian rules change fast, so every row is dated and every research file carries a review-by date.

### `a11y-gate`
> **Description:** Use before building any interactive component, and whenever running an accessibility check. Covers WCAG 2.2 AA, WAI-ARIA APG patterns, GIGW 3.0 checkpoints, IS 17802, and the ten-instrument manual audit that automated scanning cannot replace.

Contents: the ten-instrument audit list · APG keyboard models for combobox, dialog, tabs, accordion, disclosure, menu, grid · the "native element before ARIA" rule · live-region patterns for status and errors · focus-restore rules after async failure (the most commonly broken case) · `forced-colors` testing · the explicit statement that an axe-clean page can be completely unusable.

### `indian-format`
> **Description:** Use when handling any Indian identifier, money value, date, name, address, or phone number in code or copy. Covers PAN, Aadhaar, GSTIN, UAN, CIN, DIN, vehicle registration, IFSC, UPI VPA, PIN code, plus Indian number grouping and name/address realities.

Contents: regex + human-readable format + example + error copy for each identifier · Aadhaar masked by default and **never logged** · `Intl.NumberFormat('en-IN')` and tabular lining figures for money · DD/MM/YYYY with tolerant parsing · financial year vs calendar year vs Tax Year (2025 Act) · names: single-name users, initials-first, no forced surname, no title-casing, 60+ chars · addresses: `12-3-45/A`, landmark-relative, no forced state dropdown ordering.

### `failure-matrix`
> **Description:** Use when designing or reviewing any workflow that submits, pays, uploads, or authenticates. Enforces designed screens — not toasts — for all 26 failure states, plus the three-state truth model and idempotency rules.

Contents: the 26-state matrix · the three-state model with copy templates for each · client-side idempotency key generation shown to the user as the reference · payment verification never from a redirect · error-copy standard with before/after examples · the "say less when existence would leak" exception.

### `grammar-switch`
> **Description:** Use when building any view or component. Ensures rail / card / path grammars are structural rather than retrofitted, and that grammar and register are independent axes.

Contents: the three grammars with layout rules · the register axis (`saral` / `standard` / `adhikarik`) and the rule that the legal term is glossed, never replaced · script toggle (deva/roman/both) · the invariant that switching grammar preserves scroll position, focus, and draft state · a component checklist requiring all three grammars before merge.

### `anti-slop`
> **Description:** Use before writing any CSS, any UI copy, or any marketing-adjacent text. Enforces the banned visual, iconographic and copy patterns, and the Fingerprint Rule.

Contents: the ban lists from §11 of the master prompt · the Fingerprint Rule with examples · the "at least two of {type, colour, layout} deliberately authored" requirement · a colour-derivation prompt (*what physical object or place does this service live in?*) · the reminder that no meaning may be carried by colour alone.

### `persona-run`
> **Description:** Use when auditing a project or measuring task completion. Runs the twelve-persona harness against the top-five tasks and produces the before/after step-and-time table.

Contents: the twelve personas as executable configs · the measurement protocol · the baseline comparison format · the rule that the agent layer must be stubbed to fail on one full pass.

---

## 4. SUBAGENTS

### `researcher`
Read-only tools. Browses official portals and secondary sources, writes `research/evidence.md` and `research/baseline.md`, never touches `src/`. Returns a summary, not a transcript. **Runs silently.**

### `a11y-auditor`
Runs axe across every route × 3 grammars × 3 registers, executes keyboard-only task scripts, checks focus order and restore, verifies zoom and reflow, tests `forced-colors`. Writes findings with a route, a WCAG criterion, a severity and a fix — never a generic recommendation.

### `red-team`
Takes a finished project and writes the five hostile reviews from §15 of the master prompt in their own voices, at their most uncharitable. **Instructed explicitly not to be constructive** — its job is to find what is embarrassing, not to encourage. Output goes verbatim into `audit-report.md`.

### `perf-hawk`
Measures bundle composition, LCP/CLS/INP under 4× CPU throttle and Slow 4G, font payload per script, and whether the top task completes with JavaScript disabled. Fails loudly. Suggests specific deletions rather than generic optimisations.

---

## 5. SLASH COMMANDS

| Command | Does |
|---|---|
| `/new-project <n>` | Scaffolds the folder, runs `researcher`, writes evidence + baseline + jobs, proposes the thesis and fingerprint, stops for one decision |
| `/baseline` | Walks the official portal for the top 3 tasks, counts steps, times them, writes `research/baseline.md` |
| `/audit` | Runs all 15 gates, writes `audit-report.md`, names the three weakest categories |
| `/ship` | Blocks unless every gate is green and the Red Team section is written and answered |

---

## 6. THE TOOLS THAT ACTUALLY ENFORCE THINGS

### 6.1 `tools/fabrication-scan`

Scans copy and content files for facts that do not trace to the evidence ledger. Fails the build.

**Flags:** rupee amounts · percentages · day/month counts (`30 days`, `within 7 working days`) · statutory references (`Section 8`, `Rule 4`, `u/s 139`) · form numbers (`ITR-3`, `GSTR-3B`, `Form 16`, `MGT-7`) · anything that looks like an official status string.

**Passes if** the string appears in `research/evidence.md`, or the node carries `data-sample="true"`, or the line has an explicit `// evidence:E-023` annotation.

```js
// tools/fabrication-scan/patterns.js
export const FACT_PATTERNS = [
  { name: 'money',      re: /₹\s?[\d,]+/g },
  { name: 'percent',    re: /\b\d{1,3}(\.\d+)?\s?%/g },
  { name: 'duration',   re: /\b\d{1,3}\s?(days?|working days?|months?|hours?)\b/gi },
  { name: 'statute',    re: /\b(Section|Sec\.|u\/s|Rule|Clause)\s?\d+[A-Z]{0,2}\b/g },
  { name: 'formNumber', re: /\b(ITR|GSTR|MGT|AOC|DIR|SPICe|Form)[-\s]?\d+[A-Z]?\b/g },
];
```

### 6.2 `tools/anti-slop-lint`

Two halves.

**Stylelint** — bans `backdrop-filter: blur()` on non-decorative surfaces; bans `linear-gradient` with 3+ stops on elements above a size threshold; flags a single `border-radius` value used across >80% of components; caps `box-shadow` layering; requires at least one authored font family and one authored colour scale per project.

**Copy lint** — fails on the banned vocabulary, emoji in headings, exclamation marks in system messages, sentences over 28 words in `saral` register, and any use of "AI" outside the two permitted locations.

```js
// tools/anti-slop-lint/copy.js
export const BANNED = [
  'seamless','revolutioniz','empower','unlock','elevate',
  'at your fingertips',"we've got you covered",'dive in',
  'fast-paced world','game-chang','cutting-edge','effortless',
  'delightful experience','best-in-class','next-generation',
];
export const BANNED_HEADING = /[\u{1F300}-\u{1FAFF}]/u;
export const SYSTEM_MSG_EXCLAIM = /!/;
```

### 6.3 `tools/persona-harness`

Twelve Playwright personas × the top five tasks. Each persona is a device profile + network profile + Nagrik Profile + an input strategy.

```js
// tools/persona-harness/personas.js
export const PERSONAS = [
  { id:'A', label:'Confident, 24',        device:'Pixel 7',     net:'4g',      profile:{grammar:'card', register:'standard', lang:'en'},              input:'touch' },
  { id:'B', label:'Working professional', device:'Desktop',     net:'wifi',    profile:{grammar:'rail', register:'standard', lang:'en'},              input:'keyboard' },
  { id:'C', label:'Small business owner', device:'Redmi 9A',    net:'slow-4g', profile:{grammar:'card', register:'saral',    lang:'hi', script:'both'}, input:'touch' },
  { id:'D', label:'Low confidence, 60',   device:'Redmi 9A',    net:'slow-4g', profile:{grammar:'path', register:'saral',    lang:'hi', textScale:1.5}, input:'touch' },
  { id:'E', label:'First-time internet',  device:'Moto G Power',net:'slow-4g', profile:{grammar:'path', register:'saral',    lang:'hi', script:'deva'}, input:'touch' },
  { id:'F', label:'Screen reader',        device:'Desktop',     net:'wifi',    profile:{grammar:'card', register:'standard'},                          input:'sr' },
  { id:'G', label:'Low vision',           device:'Desktop',     net:'wifi',    profile:{textScale:2.0, contrast:'high'},                               input:'keyboard' },
  { id:'H', label:'Colour vision defic.', device:'Pixel 7',     net:'4g',      profile:{},                                                            input:'touch', filter:'deuteranopia' },
  { id:'I', label:'Motor impairment',     device:'Desktop',     net:'wifi',    profile:{targetSize:'large', motion:'reduced'},                         input:'keyboard-slow' },
  { id:'J', label:'Professional/power',   device:'Desktop',     net:'wifi',    profile:{grammar:'rail', register:'adhikarik'},                         input:'keyboard' },
  { id:'K', label:'Low bandwidth',        device:'Moto G Power',net:'2g',      profile:{grammar:'card', register:'saral'},                             input:'touch' },
  { id:'L', label:'Helping a parent',     device:'Pixel 7',     net:'4g',      profile:{assistMode:true, textScale:1.5},                               input:'touch' },
];
```

Output: a table of steps and seconds per persona per task, versus `research/baseline.md`.

**One full pass runs with the agent layer stubbed to throw.** If any top-five task becomes uncompletable, gate 11 fails.

### 6.4 CI

```yaml
# .github/workflows/gates.yml (per project)
jobs:
  gates:
    steps:
      - run: npm run scan:facts        # gate 10 — fabrication
      - run: npm run lint:slop         # gate 9  — anti-slop
      - run: npm run test:a11y         # gate 2  — axe × routes × grammars × registers
      - run: npm run test:keyboard     # gate 3
      - run: npm run test:zoom         # gate 5  — 200% + 320px
      - run: npm run test:failures     # gate 8  — matrix coverage
      - run: npm run test:pseudo       # gate 12 — pseudo-locale visual diff
      - run: npm run test:print        # gate 13 — A4 + 58mm receipt
      - run: npm run test:profile      # gate 14 — Nagrik Profile round-trip
      - run: npm run perf:budget       # gates 6,7
      - run: npm run personas          # gate 1  — TCT vs baseline
      - run: npm run personas:no-ai    # gate 11 — agent layer stubbed to fail
```

---

## 7. `audit-report.md` TEMPLATE

```markdown
# <Project> — Audit Report
Generated: <date> · Commit: <sha>

## 1. Headline number
Top-3 task completion vs official portal baseline:
| Task | Official (steps/sec) | This (steps/sec) | Δ steps | Δ time |
Method: <how measured, who, what device, what network>
Where we did NOT improve: <be honest>

## 2. Gates
| # | Gate | Threshold | Result | Pass |
(all 15 from 01-MASTER-PROMPT.md §14)

## 3. Scores 0–10
usability · clarity · accessibility · mobile · performance · trust ·
error recovery · IA · visual quality · Indian contextual fit ·
maintainability · SEO · security posture · first-time UX · expert efficiency

Three weakest: … → what changed → re-score

## 4. Red Team
### Skeptical principal engineer
> <their objection, in their voice, uncharitable>
**Answered / Accepted as limitation:** …
### IAAP accessibility auditor
### Son of a 62-year-old first-time user
### Practising CA in filing season
### Bored product reviewer
(same structure)

## 5. Persona results
12 personas × top-5 tasks. Failures and where they occurred.

## 6. Evidence health
Rows: N · VERIFIED: N · REPORTED: N · INFERRED: N · ASSUMED: N
Rows past review-by date: N
ASSUMED rows visibly labelled in UI: yes/no

## 7. Fingerprint
What it is, why, why a template wouldn't produce it.

## 8. What we didn't solve
The honest list. Constraints, fakes, unanswered research questions,
what we'd build next.
```

---

## 8. `README.md` TEMPLATE

```markdown
# <Product Name> — <Service>
**Independent UX prototype. Not affiliated with or endorsed by any government body.
No data is submitted to any official system.**

## The thesis
One paragraph. What is the object? What is the real pain?

## The headline number
X% fewer steps / Y% less time on the top 3 tasks vs the official portal.
Method: <link to audit-report.md §1>

## The fingerprint
The one deliberate, unusual design decision — and why.

## What was researched
Sources, dates, confidence distribution → research/evidence.md
Review-by: <date>. Rules change; this will rot.

## What is prototype-only
Explicit list of everything simulated, and how it is visually marked.

## Architecture
Stack + why. Which protocols are consumed vs forked, and why.

## The three grammars
How rail / card / path differ here, with screenshots.

## Accessibility
Standards met · manual test evidence · known gaps · assistive tech tested.

## Performance
Budget, measured numbers, device and network profile.

## Offline / low connectivity
What this flow looks like with no data connection.

## Language
Languages supported · what is glossed vs translated · script handling.

## Privacy
What is stored, where, for how long. What is never stored.
DPDP posture: notice, purpose, withdrawal.

## Setup & commands

## Known limitations
The honest list.
```

---

## 9. FIRST SESSION — exact opening move

Paste this into Claude Code:

```
Read 01-MASTER-PROMPT.md, 02-PROJECT-BRIEFS.md and 03-BUILD-KIT.md in full.

Then, in silent autonomous mode:

1. Set up the workspace per Build Kit §1, including CLAUDE.md, all seven
   skills, all four subagents, and the three tools with working
   implementations (fabrication-scan, anti-slop-lint, persona-harness).
2. Write the six protocol SPEC.md files with reference implementations.
   Keep them small. If a protocol starts forcing visual decisions, shrink it.
3. Begin Project 07 — PEHLA GHANTA (cybercrime). Start there deliberately:
   it is the hardest, the most emotionally demanding, and the least like a
   template. If the protocols survive it, they will survive the other nine.
   Full sequence per master prompt §16, including the baseline measurement.
4. Report only when Project 07 passes all 15 gates. Give me the audit
   summary, the headline number, and the Red Team's worst objection.

Ask me only about decisions, never about information.
```

**Why start with 07 and not 01:** the emergency product has the least in common with a generic dashboard, the strictest copy discipline, the tightest performance budget, and no agent layer to hide behind. Building it first forces the protocols to be genuinely minimal instead of quietly becoming a component library. Then do 10 (RTI — the strictest honesty constraints), then 01 (IRCTC — the most complex state), then the rest.

---

## 10. THE THREE THINGS THAT WILL GO WRONG

**Convergence.** By project four, the ten will start looking like each other. The protocols will have quietly become a design system. Counter: build projects 3 and 8 on a different stack, run the anti-slop lint's radius-uniformity check across projects, and re-read each `fingerprint.md` before starting the next one.

**Research rot.** Something you verified in week one will be wrong by week six — these services are actively changing. Counter: review-by dates on every ledger row, and a `/audit` step that lists expired rows as a gate warning.

**Slow, quiet fabrication.** The model will want to fill a gap with a plausible number. It always does. Counter: the fabrication scan is the single most important tool in this kit. Run it on every commit, not before release.
