# Fingerprint — EK · एक

## The one unusual decision

**The home page contains three blocks, and a test in the product fails if a fourth
one ever appears.**

Not "a minimal home page". Not "a clean hero". Three blocks, enumerated, enforced:

1. the input,
2. the last three things you did,
3. one door to life events.

That is all. No tiles. No categories. No "popular services". No counters. No
announcement strip. No app-store badges. No department logos. No hero image. No
statistics. The provenance banner and the footer are there because the SETU-10
contract requires them, and they are the only other things on the page.

`#/judge` → **Run the structural tests** walks `#v-home > .wrap` and asserts the
count is exactly three, in that order, by class name. If a future contributor adds
a fourth section — a promo, a chart, a "did you know" — the test goes red and names
the intruder. The restraint is not a style choice that a redesign can quietly
undo; it is an assertion in the code.

### Why

Every government super-app in the world converges on the same shape: a grid of
tiles, because a grid is what you build when a hundred departments each need to see
their name on the front page. The grid is not a design decision. It is an
organisational chart that leaked into the interface, and it pushes the entire cost
of navigation onto the citizen — who has to translate *"my father died and I don't
know what to do"* into *"which of these two hundred departments owns the fourth of
the eleven things I need"*.

The anti-portal inverts that. A person arrives with a sentence, not a department.
So the product accepts a sentence and returns tasks. The only way to make that
believable is to have nothing else on the page — because the moment a tile grid
sits underneath the input, the input becomes decoration and the grid becomes the
product again. You can feel this happen on real portals: the search box is present,
and nobody trusts it.

The three recents earn their place for a different reason. The single most common
state of an Indian government user is *returning after months, unsure what they did
last time*. On a portal, that history is behind a login, an e-mail archive, or a
WhatsApp scroll. Here it is the second thing on a page with nothing else on it to
bury it — three rows, no more, with the date and the authority.

And the one door to life events exists because the honest answer to most arrivals
is *"this is not one task"*.

### What it costs

Discoverability of the long tail. A user who does not know what to type and does not
have a life event has to either speak, tap an example, or find `#/browse`. That is a
real cost, paid deliberately, and mitigated three ways: six tappable example queries
under the input, a search box that never returns a dead end, and a plain index one
click away that is also the fallback when the assist layer is switched off.

The other cost is that the home page looks, on first glance, unfinished. A judge
scrolling fast may see emptiness rather than restraint. That risk is the statement.

---

## Two more decisions a template would not make

**A checklist step whose action is "there is nothing to file."** In the bereavement
bundle, step 10 is Aadhaar. There is no public route to close an Aadhaar number
after a death. Every other product would omit the step. Omitting it leaves a
grieving person searching a portal for a door that does not exist, concluding they
are too stupid to find it. So the step is listed, marked *no service exists for
this*, and explained in two sentences. A checklist that only lists things you can do
is lying about the shape of the problem.

**The `Official rule` provenance chip is defined, styled, and never attached to anything.** The
sahaay protocol gives three chips: `Official rule`, `From your data`,
`Draft — verify before use`. This build uses two. The third would mean *this text is
quoted from the authority's own page, with a citation* — and since no portal was
fetched, nothing here qualifies. Rather than downgrade the chip's meaning to make
the interface look better sourced than it is, the chip is never put on a piece of
content, and `#/judge` carries a panel that shows it once as a specimen and explains
why it is absent everywhere else. An unused component with a written reason is
worth more than a used one that lies.

---

## Authored identity — colour, type, layout

Per the contract, at least two of {type, colour, layout} are deliberately authored.
All three are.

**Colour: near-monochrome, one accent, derived from the object.** The object here is
*a thing I need done* — a written request, not a machine. So: unbleached paper
(`#f1f0ec`) and ink (`#16150f`), with exactly one accent, a burnt oxide `#8c2f14`,
reserved for four things and nothing else — the input's focus rule, the text
caret, the dotted underline that marks sample data, and the rule under the wordmark.
Contrast measured at 7.3:1 on paper for the accent and 15.9:1 for ink.

Status colour is rationed to three hues beyond ink — an ochre for *not active here*,
a slate for *waiting or not a government step*, a dark green for *done* — and every
one of them also carries a glyph, a word and a position, so the whole product
survives `forced-colors: active` and a monochrome print. This is a search product.
The restraint is the design, exactly as the brief asks.

Explicitly avoided: saffron-white-green, any tricolour reference, any emblem, and
the violet-to-blue gradient that marks a template.

**Type: one multi-script system, and an input larger than any heading.** Anek Latin
and Anek Devanagari — the same superfamily, so Hindi and English match in weight,
x-height and optical size instead of looking like two products stapled together —
with a full system fallback that keeps the page intentional when the fonts are
blocked. The type scale is inverted from the portal norm: the `<h1>` on the home
page is 1.02 rem and set in the secondary ink, while the input beside it runs to
2.85 rem. The largest thing on the page is the thing you type into. On a portal the
largest thing is always the organisation's name.

**Layout: no uniform radius, and shapes that mean something.** Radii are
deliberately not uniform — 0 on surfaces, 1 px on controls, 2 px on chips, and
nothing is a pill — because a single border-radius applied everywhere is the
signature of a template. Category marks vary by *shape* rather than colour: money is
a square with a heavy bottom rule, vehicles are circles, documents carry a heavy
left rule, welfare is a leaf of two opposite rounded corners. Elevation is one
hairline rule; there are no shadows anywhere in the stylesheet, and no gradients,
no blur, no glass.

Three layout grammars share every route and every component: `rail` turns the input
into a monospace command bar with number-key result selection, `card` is the
default, and `path` turns the results into one question at a time. Switching never
loses the query, the scroll or a tick — the query is written back into the input on
every re-render precisely so that switching grammar mid-search is safe.
