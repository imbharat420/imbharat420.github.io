# Fingerprint — the number plate is an input control

## The decision

Everywhere this product asks for a vehicle registration, it draws an **Indian
number plate** and puts the caret inside it.

Not a text box labelled "Enter vehicle number". Not the four-box arrangement the
official flows use (state · district · series · number). One field, with plate
proportions, plate letterforms, the blue **IND** band and its hologram dot drawn
in CSS, a real plate border with its inner line, and a colour that changes with
the class of vehicle: white for private, yellow for commercial, green for
electric, and the BH-series variant for a Bharat-series plate.

It formats as you type. Type `dl8cab1234`, in any case, with or without spaces,
and it becomes `DL 8C AB 1234` while the caret stays where your finger left it.
Type `24bh5501aa` and the grouping rule changes branch, because a BH plate reads
two digits, BH, four digits, two letters. As soon as two letters exist it names
the state under the plate, and announces it politely to a screen reader.

## Why a template would never produce it

A template produces a labelled rectangle, or — worse, and this is what the real
portals do — four small boxes, because four boxes make the validation code
easier to write.

Four boxes are a disaster:

1. **They fragment the screen-reader announcement.** "Edit, blank. Edit, blank.
   Edit, blank. Edit, blank." A blind user hears four unlabelled fields where
   the physical world has one object.
2. **They fight the actual variety of Indian plates.** Two-letter code, one or
   two district digits, zero to three series letters, up to four numerals — plus
   BH-series, plus older plates that break the pattern. Four fixed boxes turn a
   legitimate plate into a validation error.
3. **They ask the user to parse their own plate.** Which part is the "series"?
   Nobody who owns a vehicle thinks in those words. They think in *the number on
   the back of my car*.

So the control is one field, and the parsing is our job. It is announced as
**one labelled field with a format description**, which is the accessibility
requirement stated in the spec's first acceptance test, and it is also just how
a human being thinks about a plate.

## Why this specific object

Because in this service, **the plate is the identity**. Not your name, not your
Aadhaar, not a customer number: challans, liabilities, insurance obligations and
the transfer of ownership all attach to the registration number. The seller's
name on the RC is what a camera writes when it photographs a plate. The whole
Used-Vehicle Trap Detector exists because that identity moves slower than the
vehicle does.

An input control that *looks like the thing it identifies* means a user who has
never used the product recognises what is wanted without reading a label. That
is the entire usability payoff, and it costs about ninety lines of CSS.

## The typographic half of the decision

Half the pain in this service is a **misread plate**: a camera reads `0` as `O`,
a clerk types `1` for `I`, and a challan lands on a stranger. So the plate — and
every piece of data in the product — is set in **Archivo Narrow**, a condensed
grotesque with an unambiguous `0/O` and `1/I` at small sizes, and the camera
misread pairs (`0/O`, `1/I`, `8/B`, `2/Z`, `5/S`, `6/G`) are shown as a grid in
the dispute path, because naming the confusion is how a citizen argues about it.

Body text is **Mukta** (Ek Type), a humanist sans that covers Devanagari and
Latin at matching weight and x-height, so a Hindi gloss beside an English legal
term does not look like a different document. Two families, both with full
system fallback stacks, and the page looks intentional with fonts blocked.

## What it refuses to do

It never rejects. An unrecognised state code, a three-digit tail, a pattern
nobody has seen: the control says what it expected, gives an example, and lets
the search run — because the plate bolted to the vehicle is the truth, and our
table is only a table. The screen that follows an unmatched search then does
something the official portals never do: it distinguishes *no record*, *state
not covered*, *not uploaded yet* and *typed wrong*, instead of showing an empty
result as though it were a clean one.

## The second authored decision

**Colour comes from Indian road furniture, and nothing else.** Highway-sign
green carries the structure (header, nav, the left edge of every situation
tile). Plate white-on-black and plate yellow carry the fingerprint. One
functional amber means *expiring*; one stop-sign red means *you owe money or you
carry liability*. No saffron, no tricolour, no emblem, and no gradient anywhere.

Radii are deliberately **not** uniform: 5px on the plate because a plate has
rounded corners, 2px on panels, 1px on inputs, and a pill only on scope chips.
One radius everywhere is the template smell, and the plate is the one object on
the page allowed to look like an object.

## The third, quieter one

**The countdowns do not tick.** The transfer countdown, the expiry radar and the
licence lapse all compute on page load and then sit still. A number that moves
while you are reading it is a stress machine, and the people on these screens
are already having a bad week. `prefers-reduced-motion` therefore has nothing to
switch off — which is the correct amount of motion for a service product about
liability and deadlines.
