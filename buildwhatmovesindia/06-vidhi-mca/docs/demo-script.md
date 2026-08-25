# Demo script — VIDHI · विधि

**Ninety seconds.** Open `index.html` from the file system — no server, no build
step. If a previous session left a remembered door, the page opens straight into
it; the door screen is always at `#/`.

Everything below is also linked, in this order, from **`#/judge`**.

---

### 0:00 — The door (`#/`)

> "The registry serves two people who have nothing in common. A company
> secretary who knows every form number, and a job candidate who doesn't know
> form numbers exist. Today they get the same interface, so the second person
> gives up."

Point at the two panels. **They do not look like each other** — warm paper and
serif on the left, slate and dense sans on the right. That is the argument.

### 0:10 — A dossier with real red flags (`#/lens/U45209MH2011PLC012345`)

> "This is what a company looks like when you actually need to understand it."

Three things, fast:

1. **Fact column, source column.** Every single line names the document it came
   from. Click one source — the dialog says what the document is, and admits
   that obtaining a filed document on the real portal costs a login and a fee.
2. **Where there is no source, it says so.** Scroll to "Contact telephone" and
   "Is it actually trading?" — explicit *Not verified* markers instead of a
   filled gap.
3. **Red flags as observations, never conclusions.** Struck off; two charges
   still open at strike-off; two directors with deactivated identification. Each
   one carries "what this does and does not mean". Nothing says "shell company".

### 0:30 — Print it (Ctrl+P, or the Print button)

> "Due diligence is a paper activity. One A4 page, source column intact,
> readable in greyscale."

Cancel the dialog and move on.

### 0:40 — Switch doors (**Compliance Cockpit** in the header)

The entity travels with you. The palette, the type, the density and the
vocabulary all change. Land on the portfolio (`#/cockpit`), then open the first
entity.

> "No onboarding. A professional filing ninety times a week is never onboarded."

Press **j** and **k**. The consequence panel follows the selection.

### 0:55 — The consequence panel

> "A deadline without a consequence is decoration."

Read the three columns aloud on the overdue DPT-3: **what breaks · what it costs
· who becomes personally liable.** The third column is the one a filer actually
reads, and no portal has it.

Then `#/cockpit/U46909KA2018PTC087654` — an entity that **cannot file at all**,
because a signatory is disqualified. Surfaced on the dashboard, not discovered at
the signing step at eleven at night.

### 1:05 — The fee, before payment (`#/fees?form=AOC-4&cap=5000000&delay=57`)

Drag the delay slider. Watch the warning appear: *"You are 3 days from the next
step — on day 61 this fee becomes …"*

> "The additional fee steps rather than slides. Which means the cost of one more
> week is not one more week's worth — and nobody tells you before you pay."

### 1:15 — File something, and break the network

First open **Prototype controls** (bottom right) and tick **simulate network
failure**. Then `#/cockpit/U17299RJ2016PTC054321/file/AOC-4`.

- The **reference exists before you submit** — it is in the page header from the
  moment the draft opens. "That is what makes a duplicate payment structurally
  impossible rather than merely discouraged."
- Step 4: **Sign now**. Beside it, *Signing not working?* — one interaction to
  DSC Rescue, from every signing point.
- Step 5: **Submit and pay.** It goes to **uncertain** — a designed state with a
  countdown, a backoff schedule, "do not pay again", and something useful to do
  meanwhile.

Untick the toggle, press **Check now** → **confirmed**, and it routes to the
receipt.

### 1:30 — The receipt (`#/receipt/…`)

- What happened.
- **What did NOT happen** — "a reference number means received, not accepted".
- The reference, chunked in fours for reading down a phone.
- What happens next and by when; who to chase.
- **Proof of attempt**: a chained local record, honestly labelled
  non-cryptographic.
- **58 mm thermal** variant on screen, and A4 in print.
- **Share redacted** — identifiers removed by default, with a list of what was
  removed, because people screenshot these into WhatsApp groups.

### 1:40 — DSC Rescue (`#/dsc`)

Answer the first question — *"It says the certificate is not registered to this
login"* — and eleven documented causes re-rank themselves, each with its own fix
steps.

> "Unglamorous, and the single most hated experience in Indian corporate
> compliance. Eleven causes produce the same blank screen; guessing between them
> costs an evening."

### 1:50 — Flip everything (`#/judge`)

From one card: **grammar** (rail / card / path), **register** (saral / standard /
adhikarik — watch the status strings and the consequence headings actually
change), **text size** to 160%, **contrast** high, and **kill the agent layer** —
every agent verb goes struck-through with its manual path beside it, and all five
jobs still complete.

Then **Run the self-checks**: 191 fact rows, none unsourced; every obligation
carrying all three consequence columns including personal liability; twenty-one
register strings that genuinely differ across all three registers; eleven DSC
causes; ten designed failure screens.

Finish on **"What we did not solve"** — the V2/V3 migration conflict logged but
not resolved, no real data, an authored fee model, no screen-reader run.

---

## If you only have twenty seconds

`#/lens/U45209MH2011PLC012345` → print preview → switch to the Cockpit →
`#/cockpit/U17299RJ2016PTC054321` and read the three consequence columns.

## Deep links worth having in a tab

| Route | Why |
|---|---|
| `#/` | the split |
| `#/lens/U45209MH2011PLC012345` | the dossier, four red flags |
| `#/lens/U17299RJ2016PTC054321/related` | shared directors, stated as facts |
| `#/cockpit/U17299RJ2016PTC054321` | obligations and consequences |
| `#/cockpit/srn/X92847561` | an objection with a closing window |
| `#/cockpit/srn/X92831190` | paid, no reference came back |
| `#/fees?form=AOC-4&cap=5000000&delay=57` | the fee step you are about to cross |
| `#/dsc` | eleven causes |
| `#/name` | a check, never a prediction |
| `#/fail/din-blocked` | a designed failure screen |
| `#/judge` | toggles, self-checks, honest limitations |
