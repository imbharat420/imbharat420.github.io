# CONCEPT-REDTEAM

**Reviewer:** a skeptical Indian tech founder / YouTuber who has been sent five hundred
"I redesigned a government website" portfolio projects and has stopped opening them.

**Method:** I read the hub, the foundation, four of the ten products, and every
fingerprint doc. Then I stopped reading and started running things — the gate scripts,
the test set, `grep` across all ten shipped files. Every code claim below is a fact I
checked, with the file and the number. The rhetoric is mine; the findings are yours.

**Date of review:** 23 August 2026.

---

# PART ONE — THE OBJECTIONS

Uncharitable, verbatim, unsoftened. Read them in one sitting.

## 1. The concept: this is a redesign portfolio with a Sanskrit API on top

Let me say the thing everyone will think and nobody will type in the feedback form.

You built ten government redesigns. That is the whole project. Then, because ten
redesigns is a Behance page and not an entry, you wrote a constitution that renames six
ordinary engineering conventions in Sanskrit and calls them **protocols** — a word that
means "load-bearing interoperability contract" and here mostly means "we agreed to do it
the same way."

Let us audit the six against what a protocol actually is: a thing two independent
implementations can conform to, and be tested against.

| Named "protocol" | What it actually is in the code | Is it a protocol? |
|---|---|---|
| `nagrik-profile` | A shared `localStorage` key with a fixed field vocabulary and identical clamp bounds in ten independently-written files | **Yes. This one is real.** |
| `bhasha` | A three-column i18n string table, hand-authored per product. Zero shared code, zero shared strings. | No. A **convention**. |
| `sahaay` | A rule that says "do not build a chatbot" | No. A **taste memo**. |
| `pramaan` | A receipt with five headings, reimplemented from scratch ten times | No. A **component pattern**. |
| `dhairya` | A three-value status enum plus an idempotency habit — and the habit is in **6 of 10 products** | No. See §5. |
| `darpan` | Three node scripts. Two **fail on your own build right now.** The third asserts nothing. | **Not shipped at all.** |

One out of six. `nagrik-profile` is a genuine wire format and I will defend it below. The
other five are a style guide with a glossary. Calling a style guide a protocol is the
oldest move in the portfolio playbook, and I have seen it a hundred times with the words
"design system" instead. You picked better words. Same move.

And here is the part that stings: **the foundation document is better than the build.**
`00-FOUNDATION.md` is a genuinely excellent 435-line engineering constitution — the most
impressive artifact in this repository. It is also a document, and documents are cheap,
and a judge cannot tell whether it was written before the code as a constraint or after
the code as a justification. Right now the evidence points the wrong way, because the
constitution's own gates fail on the code it supposedly governed.

**What is genuinely new versus a Dribbble shot?** Honestly: four things, and they are all
fingerprints, not architecture. The RTI rejection-first screen (10). The passbook that
prints the months where nothing arrived (05). The number plate as a single input control
with a branching format rule (09). The homepage with a structural test that fails if a
fourth block appears (08). Those four are real design thinking that a template would not
produce, and I believe a human made those decisions.

The other six fingerprints are **skins with excellent reasoning attached** — "the
grievance is a manila file," "GST is a wall planner." Beautiful. Also: a texture, a
typeface and a metaphor. Dribbble does that on a Tuesday. The difference between your
version and Dribbble's is that yours has a paragraph explaining why, and a paragraph is
not a moat.

## 2. Distribution: nobody has answered this, and the silence is the loudest thing here

I searched all eleven pages, both READMEs, the conventions file and the constitution for
*adopt*, *procure*, *licence*, *open source*, *GIGW*, *STQC*. What came back was
incidental prose. There is no LICENSE file in this repository. There is no distribution
sentence anywhere. Not a bad one — **none**.

So let me ask the only question that matters and watch you not have an answer.

**IRCTC will not adopt this.** Not because it is bad — because that is not how
government software is procured in India. IRCTC's booking flow is a contract with a
system integrator, a tender, a stakeholder map, an ops team of thousands, and a legacy
backend whose behaviour *is* the specification. You cannot send them an `index.html`.
There is no inbox. There is no "design lead at IRCTC" permitted to accept an unsolicited
redesign from a stranger, and if there were, accepting it would be a procurement
violation.

Multiply that by ten. You have built ten unsolicited redesigns for ten organisations that
each have zero mechanism to receive one. **The government adoption path is not narrow. It
is closed.** Everyone building these projects knows this and nobody says it out loud, and
the not-saying-it is what makes the project read as a portfolio.

So: **what is it FOR? Who opens this on Monday morning at 10am?**

Candidates, and why each currently fails:

- **A citizen with an actual RTI to file.** Cannot. Nothing submits. Every fee, deadline
  and reference is fiction. Sending a real citizen here is *worse* than sending them to
  the real portal, because they would fill in a form that goes nowhere.
- **A government design team looking for prior art.** Plausible, and closest to real. But
  there is no licence, no citation path, no component, no package, no `npm i`. Ten 250KB
  single-file HTML documents are the least liftable artifact you could have produced. You
  optimised for zero-build demo and paid for it in zero reuse.
- **A vendor bidding on a GIGW 3.0-compliant tender.** This is the actual market, and the
  one you never address. GIGW appears once, in the constitution, as a standard to clear.
  You never position against it. A vendor needs a compliance artefact, not a metaphor.
- **A designer's portfolio.** Yes. This is the honest answer, and it is fine — but then
  the project competes on craft, and "six protocols" is the wrong pitch for craft.
- **Competition judges.** Which is why the hub reads like it was written for judges.
  Judges are not a market. A project whose only user is the person evaluating it is a
  demo — and your own §19 asks *would I trust this with real money* and answers no by
  construction.

**The realistic path from ten prototypes to something that moves India**, if there is
one, is not "ten products." It is: pick the one thing here that works standalone, ship it
as a real service on a real domain with real data, get real usage, and let the government
copy you. Government does not adopt designs. It copies things citizens already use. That
is the entire history of consumer-facing digital public infrastructure in this country.
Ten prototypes cannot be copied. One live service can.

You have not done that. And **ten is the reason you have not done that.**

## 3. The wedge: nine of these are dilution and the tenth is buried

I would fund exactly one, and it is **08 · EK (UMANG)** — and I would delete the other
nine from the pitch, not from the repository.

Why EK:

- **It is the only product here whose value is not a redesign.** Nine take a service and
  re-draw it. EK takes a service and **deletes** it: one input, three recent tasks, one
  door. There is nothing to redesign because the answer is a text box.
- **It is the only product here with a real number.** See §4. A 306-query hand-written
  test set with a 209-query held-out split, and a matcher scoring 90.4% top-1 on the
  held-out half. That is not sample data. That is an evaluation.
- **The router is a component, not a screen.** Every other fingerprint is welded to its
  subject — the passbook only means something for EPFO, the plate only for Parivahan.
  EK's contribution is portable: an intent router over 35 Indian government tasks with a
  hand-built alias table covering Roman, Devanagari, code-mixed and misspelled input.
  That could sit in a WhatsApp bot, a 1930 IVR, a state portal search box, or on top of
  the other nine. It is the only piece here with an integration story.
- **It attacks a structural problem, not a visual one.** Your own fingerprint doc nails
  it: the tile grid is an org chart that leaked into the interface. That is a systems
  insight. "The passbook metaphor" is a craft insight. Systems insights are fundable.
- **Government genuinely cannot build it**, because building it means one department
  agreeing not to have its name on the front page.

Why the other nine are dilution — of *your pitch*, specifically:

1. **They divide the only scarce resource: the judge's attention.** Ten tiles means the
   judge picks one at random, spends ninety seconds, and forms an opinion of the whole
   project from a coin flip. You have built a lottery.
2. **They make the strongest claim unfalsifiable.** "Ten products, six protocols" cannot
   be verified in the time available, so it gets discounted to zero. "One router, 306
   queries, 90.4% held-out top-1" can be verified in twenty seconds, so it counts.
3. **They forced the protocols to be thin.** You wrote the rule yourself — if two
   products look alike the protocol was too big — then shrank the protocols until five of
   six stopped being code. Ten products is *why* `bhasha` is ten independent string
   tables instead of one shared library. Breadth ate depth.
4. **They multiplied the fiction surface by ten.** 341 evidence rows, every one ASSUMED.
   One product would have needed maybe thirty rows, verifiable against live portals in an
   afternoon. Ten products made real research impossible, so you shipped honest fiction
   instead. The honesty is admirable. The fiction is still fiction.
5. **They cost you the gates.** Two of your three gate scripts fail on your own build
   right now (§5). That is not carelessness — that is what ten products does to a quality
   bar. You would have passed every gate on one.

Runner-up, for the record: **09 · SARATHI's number-plate input.** The single best
individual UI control in the repository, and if you were shipping a component library it
is item one. It is not a product, so it is not the wedge.

## 4. Credibility: every figure is sample data, and you have exactly one real number

Here is the count. 341 evidence rows across the ten ledgers. `VERIFIED`: **zero**.
`REPORTED`: **zero**. `INFERRED`: **zero**. `ASSUMED`: **341**. One hundred percent
prototype fiction, by your own confidence vocabulary, self-reported.

And your own constitution, §1, says:

> The only success metric that counts: measured reduction in steps and seconds […]
> **No number, no ship.**

You shipped. With no number. Ten times.

I want to be precise about how bad this is, because it is worse than "the data is fake."
Fake data in a UI prototype is normal and everyone forgives it. What is not forgivable is
that **the metric your own document calls the only one that counts does not exist
anywhere in the build.** No `baseline.md` in any of the ten `research/` folders, though
§17 mandates one. No `audit-report.md` in any of the ten, though §16 mandates one. No
`audit` script in `package.json`, though §15 says `npm run audit`, no manual override.
The step-count tables that do appear — 03's `#/judge` sheet, for instance — are honestly
labelled `data-sample="true"` and captioned *"a hand-estimated step count from documented
flows, not a measurement."* You marked your own headline metric as fiction. That is
integrity, and it is also a project with no evidence it is better than the thing it
replaces.

**So why is this not a toy?** On the evidence currently on screen: it is a toy. A
beautifully argued, unusually honest, extremely well-typeset toy. I say that as the
uncharitable reading and I stand behind it, because a judge with ninety seconds has no
way to reach a different conclusion.

But there are exactly two things in this repository that are not toys, and you have
buried both.

### The real number — verified by me, not by you

`08-ek-umang/index.html` contains a 306-query hand-written test set (`ENGINE:TESTS`, line
1486) against a 35-task router. 209 of those 306 are **held out** — the exact string
appears nowhere in the alias table, checked programmatically by `inAliasTable()`. I
extracted lines 1019–1605 and 3535–3557 from the shipped file, ran them in node, and got:

```
TASKS=35   TESTSET=306
ALL    n=306   top-1 = 93.5%   top-3 = 99.7%
HELD   n=209   top-1 = 90.4%   top-3 = 99.5%
top-3 misses = 1   ("laid off government help" → wanted esic-relief, got grievance)
```

That is a real, reproducible, adversarially-split evaluation of a real component, and it
reproduces outside your page, from your shipped source, in fifteen seconds. **It is the
single most impressive verifiable fact in this entire project.**

It is mentioned **zero times on the hub page.** Zero — I checked; the hub does not contain
the string "306." To find it a judge must open the eighth of ten tiles, navigate to
`#/judge`, scroll, and click a button labelled "Run the 306-query recall set." Nobody
will ever do that. You buried your only real number four clicks deep behind a tile with a
Sanskrit name.

### The second thing that is not a toy

`04-khata-gst`'s late-fee engine. There is a named parameter table (`RP`, line 977) where
every constant carries an evidence ID — `lateFeeNilPerDay: {v:20, id:"GST-06"}`,
`interestPctYear: {v:18, id:"GST-07"}`, `timeBarYears: {v:3, id:"GST-03"}` — feeding real
arithmetic: `days × perDay`, capped, plus `tax × 18% × days/365`. That is the correct
architecture for a compliance product: **a rules engine whose every constant is a
swappable, citable parameter.** Replace the table with verified values and the engine is
correct. That is a genuine engineering answer to the fabrication problem, and it is
completely invisible from the outside.

### What would make a judge believe a number

Four things, in order of power:

1. **A number they can re-run in front of you.** The 306-query set already is this. Put
   the button on the hub. Show the count ticking. Show the one miss *by name* — a stated
   failure is the strongest possible proof that the other 305 are not curated.
2. **A held-out split, stated as a number.** "209 of 306 appear nowhere in the alias
   table" is the sentence that separates evaluation from demo. Put it in the headline.
3. **A parameter table with citation IDs, on screen.** Not "our numbers are fake" —
   *"here are the eleven constants this engine runs on, each with its source slot, nine
   currently empty."* That converts a weakness into an architecture.
4. **One honest hand-timed baseline, with the stopwatch video.** One task. One real
   portal. Two runs. A judge believes n=1 with a video far more than n=∞ with an
   asterisk. You have ten unmeasured products; one measured task would outweigh all of
   them.

## 5. The six-protocol claim: I checked the code. One is real. One is missing. One is broken.

This is where I stop reviewing prose and start reviewing behaviour.

### `nagrik-profile` — real, and better than I expected

Credit where due. This is **not** ten copies of a localStorage key with a Sanskrit name.
I checked expecting exactly that, and I was wrong.

The literal key `nagrik.v1` appears in all ten products and the hub. More importantly,
the *implementations agree without sharing code.* `04-khata-gst` (line 875) and
`07-pehla-ghanta` (line 2271) were written independently and both define the same field
vocabulary — `v, grammar, register, lang, script, textScale, contrast, motion, agents` —
both merge stored values over defaults key-by-key, both apply the identical clamp
`Math.min(1.6, Math.max(0.85, Number(...) || 1))`, and both run the same platform
detection (`prefers-reduced-motion`, `prefers-contrast`). Independent implementations
converging on the same wire format and the same bounds **is what conformance to a protocol
looks like.** That is the real thing in this project. Say it louder than you currently do.

### …and it has a lossy-merge bug that proves the spec is under-written

`04-khata-gst` writes a **product-specific field into the shared key**: `door: "biz"` is
in its `DEFAULTS` and gets persisted to `nagrik.v1` (line 900).

`07-pehla-ghanta`'s `loadProfile()` copies only keys present in its own `DEF` — so it
never sees `door` — and `saveProfile()` writes that object straight back.

Consequence: set your door preference in KHATA, then touch the Fit panel in PEHLA GHANTA,
and **KHATA's preference is silently destroyed.** Same origin, same key, same session.
The demo you tell judges to run is the demo that breaks it.

This is not a small bug. It is the diagnostic. A real protocol specifies unknown-field
preservation on page one, because that is the entire reason versioned wire formats exist.
Yours does not — because it was written as a design agreement rather than an interop
contract, and the moment two implementations disagreed about a field, data was lost. Fix
it in six lines and you can honestly say "forward-compatible." Leave it, and any engineer
on the panel who greps for it, as I did, finds it in two minutes.

### `dhairya` — absent from 40% of the products, including the one that needs it most

Your foundation §10 makes the strongest single claim in the whole document:

> Generate the idempotency key client-side, before the request, and show it to the user as
> their reference immediately. […] **This single decision eliminates the largest category
> of Indian e-government trauma: the duplicate payment.**

I grepped `/idem/i` across all ten shipped files. Present in **six**: 01, 03, 04, 05, 07,
08. Zero occurrences in **02 (Income Tax), 06 (MCA), 09 (Parivahan), 10 (RTI)**.

**10-JAANKARI is an RTI filing product with a ₹10 fee and a submit action, and it has zero
idempotency implementation in 263KB.** That is precisely the scenario the protocol exists
for. The one product whose fingerprint doc you are proudest of is missing the one
behaviour your constitution calls the most valuable decision in the project.

Also §10: *"Drafts encrypted in IndexedDB, never `localStorage`."* Occurrences of
`indexedDB` across all ten products: **zero.** The rule is stated in the constitution and
implemented nowhere.

### `darpan` — not implemented, and it fails on your own build

The README calls `tools/` placeholders. It is being modest in the wrong direction: two of
the three scripts are real, they run, and **they fail your build right now.**

```
$ node tools/fabrication-scan/scan.js
fabrication-scan: 156 unsourced fact(s) across 10 file(s). FAIL.

$ node tools/anti-slop-lint/lint.js
anti-slop-lint: 8 violation(s) across 10 file(s). FAIL.
```

The lint failures include your own banned words, shipped in your own copy: `"empower"` at
`03-sunwai-cpgrams/index.html:1206`; `"unlock"` at
`07-pehla-ghanta-cybercrime/index.html:809` and `:3608` — in the product you built
*first*, deliberately, because it was the strictest. Plus five exclamation marks inside
`aria-live` regions, which §10's own copy standard forbids.

Gate 10 says "fabrication scan: 0 unsourced facts." You are at 156. Gate 9 says
"anti-slop lint: 0 violations." You are at 8. Your own §3 calls the fabrication firewall
"not negotiable" and says the scan "fails the build." The build did not fail. It shipped.

And the third tool is worse than broken. `tools/persona-harness/personas.js` is 101 lines
that **print a table of twelve persona names and then a sentence describing what a harness
would do.** No assertions. No exit code. No product loaded. No task run. Gates 1, 3, 4 and
11 — task completion, keyboard-only, screen reader, agent-stubbed re-run — all depend on
it. It tests nobody.

That is a test-shaped object. Shipping a test-shaped object next to a document that says
"no manual override" is the single most damaging thing in this repository, because it
converts every other honest disclosure into a question about whether you knew.

### The anti-convergence mechanism never ran

§17: *"Build at least two of the ten on a different stack. This proves protocol
portability and structurally prevents the ten from converging into a template."* §18 names
convergence as failure mode number one.

All ten are single-file vanilla HTML with hash routing. The one structural safeguard your
own document specified against your own predicted number-one failure was not implemented.
The products did not converge visually — the palettes really are different, I looked — but
the proof mechanism you designed for it is missing, so "no shared pixels" remains an
assertion rather than a test.

### And a small credibility leak

Every one of the eleven pages loads `fonts.googleapis.com`. The README says *"No build
step, no server, no network needed."* It needs the network, or it silently degrades to a
fallback stack — which means the typography carrying most of the design argument is the
first thing to disappear on the 200kbps 4G your foundation §13 says to design for. Fine
engineering trade-off. Wrong sentence in the README.

### One thing I went looking to fail and could not

`07-pehla-ghanta` genuinely works with JavaScript off: `html:not(.js) .view[data-nojs="show"]`
(line 565), the 1930 helpline number and all six urgent steps present in static HTML, with
an honest note naming exactly which features need JS. That is the progressive-enhancement
claim actually delivered on the product where it matters most. It is also invisible from
the hub, like everything else good here.

## 6. The demo: 90 seconds, and almost nothing survives

I ran the clock.

A judge opens `index.html`. First screen: a provenance disclaimer, a wordmark, a
three-sentence thesis containing the phrase "six behavioural contracts," and then **ten
tiles**, each with a colour-swatch row and a sentence of design rationale.

**Seconds 0–20** — reading the thesis. It is a good paragraph. It is also 76 words with a
colon, two em-dashes and a six-item list. Nobody reads that in a competition hall. They
skim and take away "government redesigns, ten of them, some kind of design system."

**Seconds 20–60** — picking a tile. Random. This is the whole ballgame, decided by a coin
flip. Hit 10, 08 or 05 and you see something genuinely surprising. Hit 02 or 06 and you
see a very well-typeset government form and think "nice, but I have seen this."

**Seconds 60–90** — inside one product, in a hash-routed interface they do not know,
hunting for what makes it different. The diligent find `#/judge`. Most will not.

**Verdict: the ninety seconds are spent on navigation, not on evidence.** What survives is
"someone with real taste made ten government redesigns and wrote a lot of documentation" —
precisely the sentence you needed to avoid.

The single most impressive verifiable fact — **306 hand-written queries, 209 held out,
90.4% top-1 held-out accuracy on an intent router over 35 Indian government tasks,
recomputed live in the judge's own browser** — is behind a tile, behind a route, behind a
scroll, behind a button.

The second most impressive — that `nagrik.v1` is a real wire format with
independently-converging implementations across ten products — is *described* in prose
("set once in any product and honoured by all ten") rather than *demonstrated*. The Fit
section tells the judge to open a product in a new tab and compare. That is homework. A
judge does not do homework.

You have built the evidence and hidden it behind the portfolio.

---

# PART TWO — WHAT SURVIVES

Hat switched, exactly once. Everything above stands. Here is the strongest honest version
of what you have actually built.

## The wedge

> **One hand-written intent router turns any sentence an Indian actually types — Roman,
> Devanagari, code-mixed or misspelled — into the right government task, and it scores
> 90.4% top-1 on 209 queries held out of its own alias table, recomputed in your browser
> in three seconds. The other nine products exist to prove the router's output has
> somewhere good to land.**

That is the sentence that makes me say "ok, that is actually interesting," and every part
of it is checkable from your shipped source in under a minute — I checked it.

Note what the sentence does. It leads with a **measured capability**, not a redesign. It
makes the ten products the *evidence* rather than the *claim* — they stop being ten
portfolio pieces and become the proof that a router is worth having, which is the only
framing under which "ten" is a strength instead of a dilution. And it hands you the
distribution answer you currently do not have: a router with a published held-out score is
something a state portal, a 1930 IVR or a WhatsApp helpline can embed on Monday morning. A
redesign is not.

A second sentence, and only if the first has landed:

> The preference a citizen sets once — layout, language register, text size, contrast,
> motion — is a fifty-byte JSON wire format that ten independently-written products
> already conform to, without sharing a line of code.

## What the hub page MUST prove on screen

Five to eight items. The test for each: a judge who has been in the hall for four hours,
standing, with a phone, can confirm it in about ten seconds — without reading a paragraph
or opening a second tab.

**1. The number, above the fold, with a button that re-runs it.**
`306 queries · 209 held out · 90.4% top-1 · 99.5% top-3` in large tabular figures, and a
button that recomputes it live with a visible counter and names the one query that fails.
*Ten-second check: press it, watch it count to 306, read the miss.* This is the single
highest-leverage change available to this project. Move it from the eighth tile to the
first screen.

**2. The protocol as a live wire format, not a claim.**
The actual `nagrik.v1` JSON rendered on the hub, mutating character-by-character as the
judge drags the text-size slider, captioned *"ten products read this object; none of them
share a line of code."*
*Ten-second check: drag the slider, watch the JSON change.*

**3. The portability demo with zero homework.**
Two live iframes of two different products, side by side, under that same slider, both
reshaping as it moves. Do not ask the judge to open a new tab and compare from memory.
*Ten-second check: one slider, two products change at once.*

**4. The honest protocol scoreboard — with the zeros on screen.**
Five rows: `nagrik-profile 10/10 · bhasha 10/10 · pramaan 8/10 · dhairya 6/10 · darpan
0/10`, with the missing products named. Publishing `darpan 0/10` and `dhairya: absent in
02, 06, 09, 10` is the most credible thing you can possibly do, because it is what a
hostile reviewer gets from `grep` in two minutes anyway. Beat them to it and the whole
page becomes trustworthy. Hide it and everything else on the page becomes suspect.
*Ten-second check: read five rows, notice two are not 10/10.*

**5. One reproducible command, printed as text a judge can retype.**
`node tools/fabrication-scan/scan.js → 156 unsourced facts. FAIL. This is our current
state, not our target.` Own the failing gate in public, on the hub, with the command.
Right now the gate fails and the hub does not mention it, which means the judge
*discovers* it rather than being *told*. Those are completely different projects.
*Ten-second check: read one line of monospace.*

**6. The parameter table, as the answer to "all your data is fake."**
Eleven rows from `04-khata-gst`'s `RP` table on screen: constant, value, evidence ID,
source status. Caption: *"the engine is real arithmetic over eleven citable constants;
nine source slots are empty and marked empty. Fill them and the engine is correct."* This
is how 341 ASSUMED rows stop being an admission and become an architecture.
*Ten-second check: scan a table, see nine empty source cells.*

**7. One front door, not ten — a named best-30-seconds deep link.**
Replace the ten-tile lottery with one primary call to action into the strongest screen in
the project: deep-link straight into EK's router with a pre-filled code-mixed query
(`pf ka paisa kitna hua`), or into JAANKARI's rejection screen. Demote the other nine to a
compact index below the fold. Ten equal tiles is a coin flip. One door plus an index is a
demo.
*Ten-second check: there is exactly one obvious thing to press.*

**8. The distribution sentence, one line, above the footer.**
Who uses this on Monday, and what the ask is. *"The router is the product; the nine are
the proof. It embeds in a state portal search box, a 1930 IVR, or a WhatsApp helpline. The
ask is one pilot."* Any specific answer beats the current silence, and the silence is what
makes a judge file this under portfolio.
*Ten-second check: read one sentence, know what you want.*

---

## The single fatal thing, if you fix only one

`tools/persona-harness/personas.js` prints a table of twelve persona names and asserts
nothing, while `docs/00-FOUNDATION.md` §15 says `npm run audit`, no manual override, and
four of the fifteen gates depend on it. Either make it run one persona through one task
and exit non-zero on failure, or delete it and say in plain words that the persona suite
was executed by hand.

A test-shaped object that tests nothing, sitting beside a constitution that forbids manual
overrides, is the one finding that makes a reviewer re-read every honest disclosure in
this project as marketing — and this project's single real asset is that its disclosures
are unusually honest.

Second, and nearly as cheap: the `nagrik.v1` unknown-field bug (§5) is six lines. A
protocol that loses data when two implementations disagree about a field is not yet a
protocol, and it is the first thing an engineer on the panel will grep for.
