# 08 — EK · UMANG
### एक — one

> **Run:** `00-FOUNDATION.md` as `CLAUDE.md`, then this file. Autonomous, silent mode. Folder `08-ek-umang/`.
>
> **BUILD THIS LAST.** It needs the other nine to hand off to.

---

## 0. IDENTITY

**Thesis.** The biggest information-architecture experiment of the ten. **Government by intent, not by ministry.** One box. The user should never need to know which department owns what.

**The scale you're reimagining.** UMANG (MeitY / NeGD) aggregates on the order of two thousand services from two hundred-plus central and state departments, in roughly thirteen languages, with web, SMS and IVR channels alongside the app. **Published service counts vary widely across sources — log the conflict, resolve against the official site, and do not put a number in the UI unless it's cited.**

**The object.** *A thing I need done. Not a department.*

**Fingerprint.** **A product with almost no home page.** One input, three recent tasks, and nothing else — the anti-portal. The restraint is the entire statement, and it is exactly the opposite of what every government super-app does.

---

## 1. RESEARCH FIRST

**Load and study:** the current service taxonomy and how services are categorised · what a "service" actually is (deep link, embedded flow, or handoff) · the login model and MPIN · the language list and how language selection propagates · the SMS and IVR channels and what they can do · which services are national versus state-activated (this is a major real failure mode — a tile can exist but not be active in your district) · the search behaviour · favourites and recents · the grievance route.

**Then study the pain:** search "UMANG service not working my state", "UMANG login MPIN issue", "UMANG EPFO not loading", "which app for [service]". The dominant complaint is a service tile that exists but does nothing in the user's district — **design for that explicitly.**

---

## 2. JOBS & BASELINE

| # | Job | Beat by |
|---|---|---|
| 1 | Find the right service for a stated need | ≥50% less time |
| 2 | Complete one cross-ministry task | ≥40% fewer steps |
| 3 | Come back and find what I did last month | ≥50% less time |
| 4 | Handle a whole life event, not one task | — |
| 5 | Do something for a family member | — |

---

## 3. ROUTE MAP

```
/                       one input, three recents. Nothing else.
/s/:query               intent results — tasks, not departments
/life                   Life Events
/life/:event            a dependency-ordered checklist across ministries
/handoff/:service       the Handoff Contract screen
/history                what I did, when, and the receipts
/family                 Family Shelf (consent-gated)
/consent                DPDP consent record — itemised, withdrawable
/receipt/:ref
/judge
```

---

## 4. SIGNATURE COMPONENTS

**`<IntentEngine>`** — one input. Typed or spoken. Any of the 22 languages. Native script or Roman. Misspelled. Code-mixed. It returns **tasks**, not departments.

```
"pf paisa"              → check PF balance
"gaadi ka challan"      → challan lookup
"बिजली का बिल"           → electricity bill payment for your state
"licence renew karna hai" → driving licence renewal + eligibility check
"pension kab aayegi"    → pension status
"scholarship last date" → the relevant scholarship deadline
"bacche ka birth certificate" → birth certificate, state-routed
```

**Build the alias table by hand from real search behaviour.** This is unglamorous manual work and it is the entire product. Measure recall on a hand-written 300-query test set covering all three input modes (native script, Roman, code-mixed) plus misspellings, and **publish the number in the README**. Do not hand-wave this with embeddings — embeddings alone will confidently route "pf" to the wrong thing.

**`<LifeEvents>`** — the genuine innovation. Government tasks don't arrive one at a time; they arrive in bundles, triggered by life:

> I turned 18 · I got married · I moved city · I had a baby · I bought a vehicle · I started a business · I lost my wallet · I lost my job · **My father passed away**

Each is a **dependency-ordered checklist across ministries** — you cannot do X until Y is done, and here is Y, and here is roughly how long Y takes.

The bereavement bundle in particular — death certificate → succession → bank → PF nomination claim → insurance → property → Aadhaar and PAN closure — is one of the most humane things anyone could build for Indian citizens, and it does not exist anywhere. Handle it with the gravity it deserves: no progress gamification, no celebration, no "great job!", plain language, and the option to save and walk away.

**`<HandoffContract>`** — EK must never pretend to own services it doesn't own. Every handoff shows four things:

1. **Where you're going** — the actual authority, named.
2. **What you'll need when you get there** — the document list, before you leave.
3. **What to bring back** — the reference number, the receipt, the acknowledgement.
4. **A receipt of the handoff** — so you can find your way back in three weeks.

**Handoffs are where cross-government products die.** Treat the handoff as a designed screen, not a link.

**`<AvailabilityHonesty>`** — the service tile that exists but isn't active in your district. Detect where possible, ask where not, and say plainly: *"This service is listed nationally but isn't active in your district yet. Here's the direct route instead."* Turning a known failure into an honest signpost is worth more than a hundred tiles.

**`<FamilyShelf>`** — with explicit per-person consent: *"I handle my mother's pension and my son's scholarship."* Separate profiles, separate consent, separate data, one navigation. Consent is DPDP-shaped — **purpose-specific, itemised, standalone (not buried in terms), withdrawable in one tap, with a visible record of what was shared and when.**

---

## 5. AGENTS

- **`Rasta`** — this *is* the product. Everything else supports it.
- **`Bolti`** — spoken navigation. For a service-discovery product serving low-literacy users, voice is not an accessibility feature, it's the primary interface for a large fraction of the audience.
- **`Pehredaar`** — across all linked services, ranked and capped.
- **No `Patra`, no `Kagaz`** — EK discovers and hands off; it doesn't process.

---

## 6. SERVICE-SPECIFIC FAILURE STATES

**Service tile exists but isn't active in your district.** The dominant real-world failure. `<AvailabilityHonesty>` is the designed screen.

**Handoff target is down.** Say which one, say what to do, and keep the checklist state.

**Query matched nothing.** Never a dead end. Show the closest three, offer voice input, offer the life-event route, and offer "tell us what you were looking for" — which feeds the alias table.

**Query matched too many.** Disambiguate by asking one question, not by listing forty tiles.

**User returns after months and can't remember what they did.** `/history` with the receipts is the answer, and it must work without login for anything stored locally.

**Consent withdrawn mid-flow.** Honour immediately, explain what stops working, and don't punish.

---

## 7. DESIGN DIRECTION

**Palette:** almost none. This is a search product. Near-monochrome, one accent for the input focus state, and colour used only where a service category genuinely needs distinguishing. **The restraint is the design.**

**Type:** one multi-script variable family, large input type, generous line height. The input field should be the largest element on the page by a wide margin.

**Layout:** the home page is the input, three recents, and the life-event entry. In `path` grammar the input becomes a spoken prompt; in `rail` it becomes a command bar with keyboard-first results and shortcuts.

**Motion:** result appearance only. Nothing decorative.

**Print:** life-event checklists print on A4 — people take them to offices.

---

## 8. COPY EXAMPLES

| Instead of | Write |
|---|---|
| "Browse services by department" | *(delete — that's the problem)* |
| "No results found" | "Nothing matched 'xyz'. Did you mean one of these? Or tell us what you were looking for — it helps." |
| "Redirecting to EPFO..." | "Going to EPFO. You'll need your UAN and the mobile number linked to it. When you're done, bring back the reference number — we'll keep your place here." |
| "Service temporarily unavailable" | "EPFO's site isn't responding. Your checklist is saved. Try again, or do step 3 first — it doesn't depend on this." |
| "2,000+ services" | *(only with a cited source, or don't say a number at all)* |

---

## 9. ACCEPTANCE TESTS

1. **Intent recall on the 300-query hand-written test set, published in the README.** Must cover native script, Roman, code-mixed, and misspelled input.
2. **The home page contains the input, three recents, the life-event entry, and nothing else.** Structural test.
3. **Every handoff renders all four contract elements before navigation.** Automated.
4. **The bereavement bundle contains no gamification, celebration, or progress-congratulation language.** Copy-linted.
5. **Persona E (first-time internet, Devanagari, `path`) completes job 1 by voice.**
6. **Persona K (2G) gets first results in under 3 seconds.**
7. **Consent records are itemised, standalone, and withdrawable in one interaction.** DPDP-shape test.
8. **Family Shelf keeps profiles fully separated — no cross-profile data leakage.** Adversarially tested.
9. **Agent layer stubbed to fail; job 1 still completes via the browse fallback.**
10. **Life-event checklist prints complete on A4.**
11. **`scan:facts` finds zero unsourced service counts, department names or timelines.**

---

## 10. NEVER

- Pretend to own a service you're handing off.
- Show a service as available where it isn't active.
- State a service count without a citation.
- Gamify a bereavement checklist.
- Build one profile that silently mixes family members' data.
- Return a dead end from a search box.
- Add a home page.
