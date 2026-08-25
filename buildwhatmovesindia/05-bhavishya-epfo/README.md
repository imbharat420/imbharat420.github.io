# BHAVISHYA · भविष्य

**An independent UX prototype reimagining the EPFO member journey.** Not affiliated
with, endorsed by, or connected to any government body. No data is submitted to any
official system. Every figure on every screen is invented sample data.

Product 05 of ten in the SETU-10 collection. Hub: [`../index.html`](../index.html).

---

## The thesis

This is the most emotionally loaded money in an Indian household, and the portal treats
it like a database table. **Make it a life story.**

The object the product answers: *where is my money, how did it get there, what is
missing, and what can I actually do with it?*

## Run it

```
open index.html
```

That is the whole instruction. No build, no server, no dependency, no network request
except two Google Fonts files. Works from `file://`, works served from the repo root.
All routes are hash routes, so deep links work with no server: `#/passbook`,
`#/gaps`, `#/claim`, `#/fail/exit-date`, `#/judge`.

**Reviewers: start at [`#/judge`](index.html#/judge).** Ninety seconds, six stops, every
toggle inline. The walkthrough is also written out in
[`docs/demo-script.md`](docs/demo-script.md).

## The five jobs

| # | Job | Where |
|---|---|---|
| 1 | See my balance and how it got there | `#/` (the timeline) and `#/passbook` |
| 2 | Find out why a claim is stuck or rejected | `#/claim` (Claim Weather), `#/claim/CLM-2024-0417` |
| 3 | Update KYC / fix a mismatch | `#/kyc` |
| 4 | Find a missing contribution and know what to do | `#/gaps` (Gap Detective) |
| 5 | Decide whether to withdraw or leave it | `#/decide` |

## The signature components

- **The Timeline** (`#/`) — five employers since 2014, every wage month, every interest
  credit, every gap, as a scrollable life story. 183 rows, built on the device.
- **The Passbook** (`#/passbook`, `#/passbook/megh`) — the fingerprint. Five separate
  books, one per member ID, with real ruling, five money columns, a running balance, an
  interest row that prints its own arithmetic, and **printed absences** where a month
  is missing. Prints on A4 and reads as a proper data table with scoped headers.
- **Gap Detective** (`#/gaps`) — six findings, worst first. The 2019 gap gets four named
  causes, a four-question diagnostic that reaches a stated conclusion, a four-rung
  escalation ladder, and an editable message you can send the employer.
- **Claim Weather** (`#/claim`) — the seven checks that actually get claims returned,
  each with a pass/fail, an owner (You / Employer / Bank / EPFO), a fix path and a
  sample time. Verdict: go, caution, or do-not-file.
- **Withdraw or Keep** (`#/decide`) — a calculator, not an adviser. Year-by-year
  arithmetic to 58, three rate scenarios, and five things it admits it does not know.
  It names no right answer.
- **The claim flow** (`#/claim/file` → `#/receipt/…`) — three-state truth, a reference
  generated before the first attempt, a designed uncertain state, a hash-chained proof
  of attempt, a redacted share, A4 and 58 mm print.
- **Eighteen failure screens** (`#/fail/…`) — indexed from `#/judge`. Each is a whole
  screen with its own address, never a toast.
- **Assist mode** (`#/assist`) — the co-pilot view for doing this on someone else's
  behalf, with a no-personal-data checklist link and the helper boundary stated on screen.

## What does this flow look like with no data connection?

Better than most things. There is no backend, so once the page has loaded there is
nothing to lose: the timeline, the passbook, the Gap Detective, Claim Weather, the
calculator and every failure screen are computed on the device and work fully offline.

- **The fonts** are the only network request. With them blocked the page falls back to
  Iowan Old Style / Palatino / Georgia and Nirmala UI and still looks intentional.
- **With JavaScript disabled**, the provenance banner, the navigation, every static
  screen (Claim Weather, KYC, the transfer, all eighteen failure screens, the judge
  route) and a `<noscript>` table of the whole employment history all render. What you
  lose is the month-by-month arithmetic, which needs a loop.
- **The claim submission** is the only thing that pretends to need a connection, and
  it is the one place where the design work is: `not-submitted` is stated plainly as
  safe, `uncertain` is a designed screen with a widening retry schedule that gives up
  after four attempts, and the reference exists on the device before the first attempt
  so a duplicate is structurally impossible.
- **Drafts** are held on the device with a visible "saved on this phone only" note and
  a one-tap wipe. Nothing is auto-cleared on a shared device without asking.

## Preferences travel

One `localStorage` key, `nagrik.v1`, shared by all ten products:

```json
{ "v":1, "grammar":"rail", "register":"adhikarik", "lang":"hi", "script":"both",
  "textScale":1.25, "contrast":"high", "motion":"reduced", "agents":"on" }
```

Set it here in **Fit** (अनुरूप), open a sibling product, and it arrives reshaped.
Export / import / download / forget are all in the Fit dialog. Nothing is ever sent
anywhere, and there is a one-tap "Forget everything".

Register genuinely swaps strings — the navigation and every page heading change
wording across `saral` / `standard` / `adhikarik`. Legal terms are glossed, never
translated.

## Accessibility

Built to the floor, not certified against it. Skip link, one `<h1>` per view with a
real heading hierarchy, landmarks, 3px `:focus-visible` outlines, native
buttons/links/inputs throughout, the Fit dialog per the ARIA APG (focus trap, Escape,
focus restored to the opener), an `aria-live="polite"` status region for every state
change, error copy that always says what is wrong, where, why, how to fix and gives an
example, no meaning by colour alone (every status is colour + glyph + word), tabular
figures for money, 44px minimum targets, and `prefers-reduced-motion` /
`prefers-contrast` honoured as defaults and overridable.

The one animation — the contributions-and-interest ribbon on the home page — runs once
and never under reduced motion.

There is a designed screen at `#/fail/focus-lost` about what happens to keyboard focus
when a dialog closes after an async failure, because that is a failure state and almost
nobody designs it.

## Budget, honestly

| | |
|---|---|
| `index.html` total | ~267 KB, 3,699 lines (the great majority is authored content and copy) |
| CSS | ~42 KB uncompressed, in one authored `<style>` block |
| JS | ~96 KB uncompressed, ~30 KB gzipped, in one `<script>` block |
| Network requests | 2 (Google Fonts CSS + font files) |
| Images | none — the one chart is inline SVG drawn by the script |
| Frameworks | none |

The contract's target is ≈100 KB uncompressed for critical CSS + JS and ≤100 KB
compressed. Compressed, this is comfortably inside. Uncompressed it is over, and the
reason is that a large share of the JavaScript is user-facing prose — escalation
ladders, error messages, the employer chase templates, the assist-mode checklists —
rather than logic. That is a real cost and it is stated rather than hidden.

## What is real and what is faked

**Real:** the arithmetic (monthly running balance, interest credited at the end of each
financial year, printed so you can check it), the routing, the keyboard model, the
print stylesheets, the focus management, the idempotency key, the register switching,
the redaction, the hash chain, and the honesty of the failure screens.

**Faked:** everything else. Rajesh Kumar does not exist. The five employers, five
member IDs, UAN, masked Aadhaar, bank account, IFSC, mobile number, every rupee, every
declared rate, every timeline, the March 2024 claim rejection and the pending transfer
are all invented for this demonstration. Nothing is submitted anywhere. The full list
is in the footer under **"What this prototype fakes"**, and every claim behind the
design is logged in [`research/evidence.md`](research/evidence.md) — where **every row
is `ASSUMED` tier**, because this build did not fetch a live portal.

## What this does not solve

The long version is at the bottom of [`#/judge`](index.html#/judge). The short version:

1. **An interface cannot deposit money an employer did not deposit.** The hardest part
   of the real problem is a human being at a company who does not answer email. This
   product can only make the wrongness visible earlier and give you a paper trail.
2. **The evidence ledger is `ASSUMED` throughout.** No live portal was loaded.
3. **The 2026 rollout state is unknown to us**, so no UPI or ATM control is shown —
   `#/fail/upi-not-available` explains the refusal instead of faking the feature.
4. **Bolti is browser speech, not Bhashini**, and Hindi needs a Hindi voice installed.
5. **Two languages, one of them partial.** Twenty other scheduled languages are missing.
6. **No NVDA or TalkBack testing in this build.** Built to the standard, not verified
   against it.
7. **Drafts are in `localStorage`, not encrypted IndexedDB** — the right call for a
   `file://` prototype, the wrong one for production. No identifier is ever written to it.
8. **No measured baseline.** The step-count argument is made; the stopwatch number that
   the contract actually respects is not in this build.

## Files

```
05-bhavishya-epfo/
├── index.html              the product — one file, no build
├── README.md               this
├── docs/fingerprint.md     the passbook, and why it prints the absences
├── docs/demo-script.md     the 90-second walkthrough as text
└── research/evidence.md    the evidence ledger (all rows ASSUMED tier)
```
