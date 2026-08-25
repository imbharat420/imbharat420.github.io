# 07 — PEHLA GHANTA · National Cyber Crime Reporting
### पहला घंटा — the first hour

> **Run:** `00-FOUNDATION.md` as `CLAUDE.md`, then this file. Autonomous, silent mode. Folder `07-pehla-ghanta-cybercrime/`.
>
> **BUILD THIS ONE FIRST.** It is the hardest, has the strictest copy discipline, the tightest performance budget, and no agent layer to hide behind. If the protocols survive this, they'll survive the other nine — and they'll stay minimal instead of quietly becoming a component library.

---

## 0. IDENTITY

**Thesis.** **The interface is a stopwatch.** This is a different species of product from the other nine and it should feel like it.

**The mechanics, grounded.** Reporting runs through I4C (Ministry of Home Affairs): the 1930 helpline and cybercrime.gov.in, backed by the CFCFRMS platform and the Samanvay data-sharing tool. Fast reporting triggers holds at receiving banks before the money is layered away — the golden-hour principle. An MHA/I4C SOP from January 2026 provides that banks should restrict **only the disputed amount** rather than freezing an entire account. An FIR at a police station under BNSS is a **separate step** from the portal complaint, and both matter. Recovery odds fall off a cliff with time.

**Verify all of this yourself before building.** Then design around minutes.

**Fingerprint.** A running stopwatch as the primary UI element, and a page with **zero navigation** until the emergency branch resolves. Every other product on the internet would have put a nav bar there.

---

## 1. RESEARCH FIRST

**Load and study:** the current reporting categories and which are financial versus non-financial · the financial-fraud reporting route and what information it requires · the 1930 helpline's role and hours · complaint tracking · the suspect-identifier reporting and search facility where officially supported · the reporting flow for crimes against women and children and its separate handling · the FIR relationship · what happens after a complaint is filed · the official advisories on digital arrest and common fraud types.

**Then study the pain:** search "1930 call not connecting", "cybercrime complaint no action", "bank account frozen mule account", "digital arrest what to do", "UPI fraud money recovery". Read victim accounts, not advice articles. Note where people freeze, what they didn't know, and what they wish someone had told them.

**Resolve before building:** the exact information the financial-fraud report requires · what 1930 does versus what the portal does · the current status of the disputed-amount-only SOP · the separate flows for women/children.

---

## 2. JOBS & BASELINE

| # | Job | Beat by |
|---|---|---|
| 1 | Report money-out fraud | **≥70% less time to first useful action** |
| 2 | Know what to do in the first ten minutes | ≥70% less time |
| 3 | Check the status of a report | ≥50% less time |
| 4 | Preserve evidence before it disappears | — |
| 5 | Get my own frozen account released | — |

**Job 1's metric is different from every other project.** Do not measure time-to-submitted. Measure **time from landing to the user dialling 1930**. That is the number that determines whether money is recovered.

---

## 3. ROUTE MAP

```
/                     Minute Zero — one question, nothing else
/now                  the running clock + the six actions
/vault                Evidence Vault (local only)
/report               structured report, after the urgent path
/report/:type         category-specific
/script               The Script — literal sentences to say
/frozen               Frozen Account Helper
/panic                Digital Arrest Panic Card — shareable, works offline
/status/:ref
/after                what happens next, FIR relationship, timelines
/receipt/:ref
/judge
```

---

## 4. SIGNATURE COMPONENTS

**`<MinuteZero>`** — **there is no homepage.** The landing page is one question in enormous type:

> ## Has money left your account?
> **[ YES — right now ]**  **[ No / not sure ]**  **[ Something else happened ]**

Tap YES and a clock starts. The screen becomes: `1930` as a live `tel:` link, and the six things to do while on hold — hang up on the caller, don't install anything they asked you to, screenshot the transaction, note the UTR, don't pay a "release fee", keep the phone free. Read aloud on request, in the user's language, at ≤22 words per sentence.

**No navigation. No hero. No branding. No cookie banner. Nothing that costs a second.**

Budget for this route specifically: **≤30 KB critical path, LCP ≤ 1.2 s on Slow 4G, fully functional with zero JavaScript.**

**`<EvidenceVault>`** — capture screenshots, SMS, UTRs, caller numbers and app names **locally, with timestamps and hashes**, before panic makes you delete the WhatsApp thread. Never leaves the device unless the user exports. Exports as a single bundle when they're ready to report.

**`<TheScript>`** — literal sentences to say. To the bank: *"I want to report an unauthorised transaction. Please place a lien on the disputed amount only. My complaint reference is ____."* To the helpline. At the police station. **People freeze on the phone. Give them the words.** Copyable, printable, readable aloud.

**`<FrozenAccountHelper>`** — for the enormous and almost entirely unserved population whose own accounts got frozen because fraud money passed through them. What happened, why, which documents to gather, whom to write to, what to ask for **in writing**, and roughly how long it takes. **Nobody builds this.**

**`<PanicCard>`** — one screen, shareable in one tap, designed to be forwarded to a relative who is on a video call with a "CBI officer" right now: *No agency in India arrests anyone over a video call. No agency asks for money to clear your name. Hang up. Call 1930.* Large type, no scrolling, **works with no data connection once loaded**.

---

## 5. COPY DISCIPLINE — THE STRICTEST IN THE PROJECT

- Never *"you should have been more careful."*
- Never *"unfortunately."*
- Never any construction that implies the victim contributed.
- Never a red-alarm aesthetic — this person's heart rate is already at 140.
- Never an exclamation mark.
- Sentences ≤22 words in the urgent path. Enforce in the copy linter.
- Every instruction is an **imperative verb first**: "Hang up." "Screenshot the transaction." "Call 1930."

**The design job is to lower arousal enough that the user can follow six instructions.** Calm, load-bearing typography, one amber accent, generous whitespace.

---

## 6. AGENTS — NONE IN THE EMERGENCY PATH

> **No AI in the first thirty minutes.** Static, verified, pre-written, instantly available. Latency and certainty beat cleverness when the money is moving. A model that takes 900 ms and might hedge is worse than a hardcoded sentence.

After the urgent branch resolves:
- **`Sahayak`** — explains what a UTR is, where to find it, what the bank will ask.
- **`Kagaz`** — reads a screenshot of a transaction and extracts the UTR and amount, **on-device**, redacting before anything moves.
- **`Bolti`** — reads the current step aloud. Available in the urgent path **as pre-recorded/TTS of static text only**, never as generated content.

---

## 7. SERVICE-SPECIFIC FAILURE STATES

**1930 not connecting.** Say so, give the alternatives, and keep the clock running. Do not let a busy helpline become a dead end.

**User doesn't have the UTR.** The most common blocker. Show exactly where to find it in the four most common bank apps, and confirm that reporting without it is still worth doing right now.

**Report submitted, no acknowledgement.** Three-state truth applies hard here. Show the reference immediately, poll, and never claim confirmation you don't have.

**User is still on the phone with the scammer.** Detect the possibility from the entry path and lead with **"Hang up first."**

**Fraud is older than the golden hour.** Do not deflate them. Explain honestly what changes, and what is still worth doing — FIR, bank dispute, portal complaint.

**Crime involves a child or a woman and needs a different route.** Detect early, route correctly, and handle with a distinct, more protective flow.

**User's own account frozen.** Route to `<FrozenAccountHelper>` — a completely different emotional and procedural situation.

---

## 8. DESIGN DIRECTION

**Palette:** the calm of a control room at night — deep blue-grey, warm off-white, **one** amber accent for the active step. **Never blood red.** Red says danger to a person who already knows they're in danger; amber says "here, this one, now."

**Type:** one family, large. The urgent path's base size is at least 20 px and its primary action is at least 56 px tall. Numerals tabular so a UTR can be read aloud accurately.

**Motion:** the clock. Nothing else. Ever. Under `prefers-reduced-motion` the clock becomes a text counter that updates without animation.

**Contrast:** the urgent path meets AAA, not AA. This is read by people whose hands are shaking.

**Offline:** the six actions, the Script and the Panic Card must all work with no connection once loaded. Service worker, precached, tested.

---

## 9. COPY EXAMPLES

| Instead of | Write |
|---|---|
| "Report a cybercrime" | "Has money left your account?" |
| "Please note your complaint has been registered" | "Registered. Reference: XYZ-4471. Write it down or screenshot it now. Next: call your bank." |
| "Unfortunately, we cannot recover funds after 24 hours" | "It's been more than a day. Recovery is harder now, but not impossible — and three things are still worth doing today." |
| "Ensure you do not share your OTP" | "Never give anyone the OTP. Not the bank, not the police, not anyone." |
| "Submit" | "Send this report" |
| "An error occurred" | "This didn't send. Nothing is lost — it's saved on this phone. Your reference is XYZ-4471. Try again, or call 1930 now." |

---

## 10. ACCEPTANCE TESTS

1. **Time from landing to a dialled 1930 link, persona K (2G, Moto G): under 12 seconds.** This is the headline number.
2. **`/` and `/now` are fully functional with JavaScript disabled and with no network after first load.**
3. **`/` critical path ≤ 30 KB; LCP ≤ 1.2 s on Slow 4G.**
4. **Copy linter: zero sentences over 22 words in the urgent path, zero blame constructions, zero exclamation marks.** Add a blame-phrase blocklist and test it adversarially.
5. **No agent is invoked on any urgent-path route.** Automated — assert zero agent calls.
6. **Urgent path meets WCAG AAA contrast.**
7. **Persona F (screen reader) reaches the 1930 link from `/` in ≤3 interactions.**
8. **Persona D (60, low confidence, Hindi, `path`) completes job 2 unaided.**
9. **Panic Card renders and is shareable with no network.**
10. **Evidence Vault never transmits. Assert zero network calls containing vault content.**
11. **`scan:facts` finds zero unsourced timelines, helpline numbers, legal provisions or recovery claims.**
12. **The Script prints on A4 and on 58 mm thermal.**

---

## 11. NEVER

- Blame, or imply blame, in any construction.
- Promise recovery, or state odds of recovery, as fact.
- Use AI in the first thirty minutes.
- Transmit evidence content anywhere.
- Store an Aadhaar number.
- Add navigation, branding, or a cookie banner to the urgent path.
- Use red as the primary alert colour.
- Collect one field more than the report actually requires — and show the user that you're not, because that is why a frightened person will trust you.
