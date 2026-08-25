# Fingerprint — the case as a physical object

> One deliberate, defensible, slightly unusual decision a template would never produce.

## The decision

**The grievance is drawn as a paper file, not as a record in a web app.** A stamped cover
sheet at the top of the case. A date stamp — a bordered monospace box — on every single
event. The event list running down the left margin as a timeline with a ruled spine. And
**status rendered as a rubber stamp**: a rotated, double-ruled, letter-spaced violet
block reading `Disposed`, not a coloured pill reading *Disposed*.

The sheet itself carries two punch-holes drawn in CSS down its left edge (`.sheet--file`
`::before` / `::after`), so the page reads as a leaf in a folder rather than a card in a
feed.

## Why

Three reasons, in order of how much they mattered.

**1. The mental model already exists, and it is not a web model.** Anyone who has stood
at an Indian government counter has watched a clerk take a file out of a stack, look at
the stamps, and know the state of the matter in two seconds. That literacy is already
paid for. A coloured pill teaches nothing; a stamp reading `Disposed` at a violent angle
over a cover sheet says *this file has been closed by somebody with a stamp*, which is
exactly what happened, and exactly the thing the citizen needs to feel is contestable.

**2. It survives printing, and printing is the real UI.** Indians print government pages
constantly, and the printed page is what gets carried to an office, handed across a
counter, and kept in a folder for two years. A design whose meaning lives in hue
(`#e11d48` = bad) dies in a monochrome laser printer at a cyber café. A stamp survives.
Date stamps survive. A margin timeline survives. So the `@media print` block is not a
courtesy at the end of the stylesheet — the on-screen design is the print design with a
screen background behind it, and the case file is meant to be printed and carried. That
is why the print styles set every stamp border to `#000` rather than hiding the stamp.

**3. It refuses the ambient cheerfulness of status UI.** A grievance product is used by
people who are angry, tired, and often reading in a second language. Modern status
design — soft pill, gentle amber, rounded everything — is *reassuring*, and reassurance
is exactly the thing these users have had too much of. An institutional object is
neutral. It does not sympathise. It gives you the date and the stamp and lets you decide
what to do, which is what the tone brief asks for: *calm and procedural, never
sympathetic-sounding.*

## What it cost

- **Rotation is a real accessibility risk.** `transform: rotate(-2.5deg)` on a text
  element is fine for a short uppercase word and would be indefensible on a sentence, so
  the rotated variant is capped at stamp-length strings, and `.stamp--flat` (no rotation,
  smaller) is used everywhere the stamp appears inline in dense layouts and tables.
- **Colour cannot carry it.** Because a stamp is a shape, it needs a glyph and a word as
  well: every status is violet-or-red **plus** a mark (`⊘`, `⚠`, `↷`, `◷`) **plus** the
  word. Which is the rule anyway; the fingerprint just forced it early.
- **Buff paper limits the palette.** On a `#ece2c8` ground you cannot use light greys for
  secondary text, so the whole type hierarchy had to be built from two ink weights and
  the monospace face instead of from four tints of grey. This is why the product has
  almost no grey in it.

## The second authored decision: typography as two jobs

`Spectral` for prose and `Courier Prime` for anything a clerk would type — references,
dates, stamps, rung names, column headers, the character counter, the checksum chain.
The rule is mechanical and easy to police: **if a human wrote it, it is serif; if a
machine or a register wrote it, it is typewriter.** A reference number in a serif face
reads as prose and gets misread over a phone; in a typewriter face, chunked
(`SUNWAI / E / 2 0 2 6 / 0 0 4 1 8`), it reads as a thing to dictate.

## The third: motion is a single clock

> *The clock ticks. Nothing else moves.*

There is exactly one animation in the product — a one-second `steps(1, end)` blink on a
single dot beside the countdown on a case file, and a live `d hh:mm:ss` counter under it.
No transitions on buttons, no fades between routes, no skeletons. A grievance is a case
with a clock, so the clock is the only thing that is allowed to be alive. Under
`prefers-reduced-motion` or `Fit → Motion: reduced`, the dot stops and the seconds
counter is removed entirely rather than frozen — a frozen clock is worse than no clock.

## What a template would have produced instead

A card grid. A status pill with a dot. A stepper with a violet gradient. A timeline
component with rounded avatars. `Disposed` in amber, `Resolved` in green, with no
explanation of why those two words are not opposites — which is the entire problem this
product exists to solve.
