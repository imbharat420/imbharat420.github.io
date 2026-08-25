# Fingerprint — YATRA · यात्रा

## The unusual decision

**Availability is set as a station chart, not as a list of results — and that chart is a real
ARIA grid, not a table of cards.**

Every IRCTC redesign on the internet turns availability into a stack of rounded cards with a
shadow, one train per card, a chevron for "more classes". Yatra sets it as the object Indian
travellers already read fluently: the **reservation chart pasted on a coach door**, in the
typographic idiom of a **station departure board**.

Concretely:

- **Condensed grotesque, uppercase, letterspaced** for every board and chart surface
  (`Archivo Narrow`), and a humanist Devanagari-capable face (`Hind`) for reading text. Two
  families, one job each. Nothing is set in the default UI sans.
- **Rule and column do the work, not the radius.** Chart surfaces have square corners and
  1px rules; only controls get 2px. There is no shadow anywhere in the product and no
  gradient on any surface.
- **Tabular lining figures everywhere a number appears**, so the columns of availability and
  fare line up down the page the way they line up on a printed chart.
- **Status is a glyph, a word, a number and a position** — `▲ AVL 118`, `◆ RAC 6`,
  `▬ WL 18`, `✕ REGRET`, `· not run` — with signal green / amber / red used *functionally*
  and never decoratively. Photocopy it in monochrome and it still reads.
- **The palette is taken from railway signalling and platform enamel**: board-black
  `#151b1b`, chalk `#f1f4ef`, chart paper `#e7eae3`, platform-sign ochre `#9a6a12`, signal
  green `#13612f`, caution amber `#7d5202`, danger `#94200f`. No saffron-white-green.

## Why a grid rather than cards

Because the question in the user's head is two-dimensional. *"Me and three others, Delhi to
Patna, around the 14th, we can flex a day, two of us are over 60."* That question is
**trains × classes**, and a card list forces the reader to hold one axis in memory while
scrolling the other. A chart answers it in one glance: scan down for a train, across for a
class, and the empty cells (`· not run`) are information too — they tell you this train has no
chair car, which a card list simply omits and leaves you wondering about.

The hard part is that a two-dimensional widget is normally an accessibility disaster. So it is
built as an actual grid to the ARIA APG pattern rather than as a div soup:

- a real `<table role="grid">`, so row and column headers come free and correct;
- **one tab stop** for the whole chart (roving `tabindex`), arrow keys to move, `Home`/`End`
  for row ends, `Ctrl+Home`/`Ctrl+End` for the corners, `PageUp`/`PageDown` for three rows,
  `Enter` or `Space` to choose a class;
- every cell carries an `aria-label` that reads as a sentence: *"S1001 Ganga Setu Exp, AC
  3-tier, waitlist, position 18, sample data. Fare 1,385 rupees, sample. Press Enter to
  choose this class."*
- a visually hidden summary the grid is labelled by: *"6 trains down, 5 classes across. Move
  with the arrow keys…"*
- and the same component, same data, re-flows into a stacked comparison in `card` and `path`
  grammar **through CSS alone** — `thead` moves off-screen, each row becomes a block, and each
  cell prints its class name from `data-cls` via `::before`. One component, three grammars, no
  second implementation to keep in sync.

The judge route runs a live check on this: role, header count, and exactly one cell in the tab
order.

## The second unusual decision

**The contingency plan is written at booking time, not after the panic.**

When you book a waitlisted ticket, Yatra generates and stores a plan — what the refund will be
if it does not clear, which two trains on the same date still have room, the date the final
list is prepared, and who to call with which reference. It is printed on the receipt, shown on
the journey card, and it **surfaces by itself** on the "waitlist did not clear" screen.

A template would never produce this, because it is not a screen anybody asks for. It exists
because the actual failure is not informational — it is that the decision has to be made at
8 p.m. the night before, in a hurry, by someone who has no idea what their options are. Moving
that thinking to the calm moment is the whole idea, and it costs one generated object.

## What was deliberately refused

- **No countdown anywhere except the real Tatkal window.** Urgency timers are a dark pattern;
  a Tatkal window is a genuine deadline. So exactly one countdown exists, and one more (the
  chart-preparation clock) which counts toward a fact rather than a purchase.
- **No success state inferred from a redirect.** `confirmed` requires a verification step;
  everything else is `uncertain`, which is a designed screen with its own copy.
- **No probability without its inputs.** The Confirmation Outlook cannot render without the
  six inputs, the arithmetic, and the `Draft — verify` chip. That is enforced in one function
  and tested on the judge route.
- **No hero.** The first thing on the page is the provenance line, then a board, then the
  chart. A service is not a landing page.
