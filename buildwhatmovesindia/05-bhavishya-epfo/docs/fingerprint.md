# Fingerprint — BHAVISHYA · भविष्य

## The one unusual decision

**The passbook is rendered as an actual passbook — and it prints the months where
nothing arrived.**

Not a card. Not a chart. Not a dashboard with a big number and a sparkline. A ruled
book with a stitched spine down the left edge, a boxed header block, five money
columns, a running balance carried down the page, and a double rule under the total.
One book per member ID, because that is how the thing actually exists — five
employers, five passbooks, and a person who has been told they have "a PF balance",
singular.

And then the part a template would never do: **a real passbook silently skips a wage
month where nothing was received. This one prints the absence.** March, April and May
2019 appear as hatched rows reading "Nothing received for this wage month", with the
word *Employer* stamped beside them, sitting in the sequence between the month before
and the month after.

## Why

Three reasons, in order of how much they matter.

**1. The absence is the product.** A missing contribution is the single most expensive
thing that can be wrong with a provident fund account, and the current design of the
artefact makes it structurally invisible: you cannot see a row that is not there. You
would have to notice that April follows February. Nobody notices that. People discover
a three-month gap seven years later, when they file a claim, if at all. Printing the
gap is a one-line change to a rendering loop and it is the difference between a
document that records money and a document that finds money.

**2. It is the object people already trust.** A passbook is the one financial artefact
almost every Indian household recognises without instruction — you take it to a
counter, someone stamps it, you keep it in a folder. Borrowing that grammar means the
interface needs no onboarding: the columns are where the columns go, the balance runs
down the right, and the reader already knows how to read it. A dashboard would have had
to teach itself first.

**3. Because it prints, and printing is what people actually want.** People do not want
a dashboard; they want a piece of paper to take to an HR desk or a field office. So the
print stylesheet is treated as a graded deliverable rather than an afterthought: A4
portrait, table headers repeated on every page (`display: table-header-group`), rows
that never break across a page, colour coding converted to italics and dashed rules so
it survives greyscale, navigation and controls gone, the SAMPLE DATA watermark
preserved into the print, and a prototype banner on the first page so a printout can
never be mistaken for a real document. The receipt has a second personality at 58 mm
for the thermal printers in cyber cafés.

## Three more decisions a template would not have made

**Colour is an accounting convention, not a theme.** Exactly five colours carry
meaning, and each one has exactly one job: green is money in and nothing else; red is
money out and nothing else; **gold is interest** — the money the fund earned for you,
which deserved its own accent because it is the part nobody looks at and it is often
larger than people expect; blue is structure and transfers; umber is "needs
attention". Nothing else in the interface is coloured at all. Every one of the five
also carries a glyph (`+ ◆ − ⇄ ☒`) and a word, so the meaning survives greyscale,
monochrome, colour vision deficiency and `forced-colors: active`. The one place this
pays off spectacularly: the Sunrise Textiles book, a first job from 2014, shows
₹27,972 paid in and ₹39,732 of gold interest. The forgotten job earned more than it
was given. That is a fact about the reader's life that a bar chart would have flattened.

**The interest row shows its own arithmetic.** Every interest line prints
`8.50% (sample rate) × ₹1,84,320 of month-end balances ÷ 12`. Not a tooltip, not a
help article — printed in the row, in the print output, in mono, checkable with a
phone calculator. Compound interest is the mechanism by which this money becomes
life-changing and it is also the mechanism nobody trusts, because it is always
asserted and never shown. Showing the working is cheap and it converts a number into
an argument.

**`/decide` refuses to give advice, on purpose, and says why.** The withdraw-or-keep
screen computes year by year to age 58, prints every row, gives three rate scenarios
because a single assumed rate is the weakest part of any projection, and then lists
**five things it does not know** — whether you need the money, the tax treatment,
whether you will contribute again, the future rate, and what else you would do with
it. "Five unknowns is why there is no recommendation here. Anyone who gives you one is
filling those five gaps with a guess." Every other financial calculator on the
internet resolves that tension by guessing. Naming the guess is the more useful
product and the harder thing to ship.

## Radii, deliberately unequal

Paper has no corners: `0`. Controls get `3px` because they are pressed. Status stamps
get `2px` because they are stamped. One border-radius across an entire app is the
tell of a template; here the radius tells you what kind of thing you are looking at.

## Type

*Source Serif 4* for the narrative, because a life story is prose and this money is
serious rather than exciting. System monospace with tabular lining figures for every
identifier, every money column and every reference number, so digits line up down a
column and a reference can be read aloud over a bad phone line. *Tiro Devanagari
Hindi* for Hindi, chosen because it sits at a similar optical weight to the Latin
serif rather than fighting it. With both webfonts blocked, the page falls back to
Iowan Old Style / Palatino / Georgia and Nirmala UI, and still looks intentional.

## What this fingerprint costs

The passbook is expensive: 183 rendered rows across five books, all built on the
device, and the print stylesheet is roughly a fifth of the CSS. A card-based summary
would have been a tenth of the work and would have tested better in a five-second
first impression. It would also have been the fourteenth PF dashboard on the internet
and it could not have shown you the three months in 2019.
