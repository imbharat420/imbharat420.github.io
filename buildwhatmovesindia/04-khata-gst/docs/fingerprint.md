# Fingerprint — KHATA · खाता

## The decision

**A wall calendar is the primary navigation object, and a red thread is pinned
across the day a tax period closes forever. The same component, in rail grammar,
redraws itself as the compliance matrix.**

Not a dashboard. Not a card list of "pending returns". A month grid in the idiom
of the paper wall planner that hangs behind the counter of every kirana shop and
in every CA's office in India — punch holes at the top, ledger rules across the
page, deadlines written into the day boxes, and a length of red thread pinned
between two dates, which is how people actually mark "after this, it is over".

## Why

GST is not a portal of forms. It is a calendar with money attached to specific
days, and in 2026 the most consequential fact about that calendar is that some
days are **doors that close permanently**. Three years after a due date, the
return can no longer be furnished at all — not late, not with a fee. The credit
attached to that period is simply gone.

That fact has two properties that decided the design:

1. **It is spatial and temporal, not tabular.** "You have 3 days left" means
   nothing next to "you have 12 days left" in a list. On a month grid, with a
   thread across the 11th and today marked on the 8th, it means everything. The
   distance between two marks on a wall is the fastest unit of comprehension a
   human has for deadlines, which is why the wall planner exists as an object in
   the physical world.
2. **Nobody is told.** There is no reminder on the day it happens. A citizen
   discovers it when they try to file, or when a notice arrives. So the alarm has
   to live in the navigation itself, not behind a menu item — which is why the
   thread appears on the primary screen, and a persistent chip in the header
   carries the days remaining on every route.

A template would have produced a status dashboard with four stat tiles and a
table. That would have been legible and forgettable, and it would have buried
the one irreversible thing under twelve reversible ones.

## Why it also becomes a matrix

A practising CA does not want a wall planner for forty clients. They want rows
and columns and their hands on the keyboard. So the planner takes a `mode`:

- `planner` — the month grid with day boxes, deadline marks, an SVG thread drawn
  between measured coordinates, and two punch holes. Default in `card` and
  `path`.
- `matrix` — the same obligations as rows, the days of the month as columns, and
  the thread rendered as a vertical red rule in the column where a period closes.
  Default in `rail`. On `#/wall` the same table builder produces the full
  `GSTIN × return × period` grid.

One data layer, one component, one thread — two grammars. That is the claim the
whole SETU-10 protocol set makes, and this product is where it is easiest to
check: switch grammar on `#/calendar` and watch a calendar turn into a matrix
without a single number changing.

## The second authored decision: status carried four ways

Colour is the *last* channel here, never the only one. Every status in KHATA is
carried by:

1. a **glyph** (`✓`, `✓!`, `◷`, `◔`, `▲`, `✖`, `■`),
2. **words** (which change with the register dial — "Shut forever" in `saral`,
   "Time-barred — furnishing no longer permitted" in `adhikarik`),
3. a **position track** — a six-slot strip where a marker sits at the severity
   rank, so severity is readable as a *place* even in monochrome, and
4. colour, and only then.

The spec forbids a red/green traffic light as the primary status carrier, and it
is right to: green means "filed" to an accountant and "go" to everybody else.
So there is no green in this product at all. Filed is plain ink on cream — the
absence of alarm. Amber means a clock. One accounting red is reserved for money
owed and for the thread. Blocked periods get a deep hatch you can feel on a
photocopy.

## The palette and type, and what they came from

- **Newsprint cream `#f7f2e6`** and **printer's blue-black `#16202b`**: the
  cheap paper and the ink of a bound ledger and a wall planner. Not white, not
  slate-900.
- **One alert amber `#8f5b04`** on `#f8e7bf`: the rubber-stamp yellow of an
  office marker.
- **One accounting red `#93211d`**, and a brighter **thread red `#b3241f`** used
  only for the thread and its pin.
- **Archivo Narrow** for grid headers, planner heads and every figure — a
  condensed grotesque, because a compliance matrix lives and dies by how many
  columns fit before it scrolls. **Mukta** for body text, which carries
  Devanagari at a matching x-height for the glosses. Both with full system
  fallbacks; the page is intentional with fonts blocked.
- Tabular lining figures everywhere, GSTINs in mono so they can be read aloud
  down a phone line.

No gradient washes, no blur, no shadow stacks, no violet. Three different corner
radii by role, because one radius everywhere is the signature of a template.

## What it costs

The thread is drawn with `getBoundingClientRect` after render and redrawn on
resize, so it needs JavaScript and a reflow. It degrades to a labelled note and
red day-marks without it, and the matrix mode needs no measurement at all. The
day boxes are also the tallest thing in the layout at 320 px, so the calendar
scrolls vertically on a small phone where a list would not — a real cost, paid
deliberately, because the grid is what makes the closing door visible.
