# Fingerprint — JAANKARI · जानकारी

> The one deliberate, defensible, slightly unusual decision a template would never
> produce.

## The decision

**Screen one is a rejection engine, and it is the best screen in the product.**

The first thing this RTI prototype does is try to send you away. Before a name,
before a form field, before a fee, before any of the things a portal normally
demands, there is one question — *who holds the information you want?* — and one
honest answer, which for a large share of real users is:

> **This portal cannot serve Delhi Jal Board.** It is a public authority of the
> Government of NCT of Delhi. An application for a State authority filed here is
> returned, and the ₹10 fee is not refunded — you also lose the 30 days you spent
> waiting.

And then, because being sent away with nothing is its own kind of failure, the
screen keeps going: which government actually holds it, what to search for, what
changes about the fee there, and the fact that the *wording* of the request
travels unchanged because the Act is the same Act in every State.

## Why

`rtionline.gov.in` serves **Central** public authorities. The portal itself warns
that applications for State authorities — *including the Government of NCT of
Delhi* — are returned without refund of the fee. That warning exists. It is simply
placed where warnings are usually placed: after the decision it should have
prevented.

So the most valuable thing this product can do is not a nicer form. It is a
ten-second answer to a question the citizen did not know to ask, delivered before
the ₹10 and the thirty days are spent. Turning the platform's biggest limitation
into its front door inverts the usual incentive of a redesign — normally you hide
what the system cannot do. Here, publishing it *is* the feature.

The Delhi pair is the proof, and it is on screen one for exactly that reason:

| Authority | In the same city | Jurisdiction |
|---|---|---|
| **Delhi Police** | Yes | **Central** (administered through the Union Ministry of Home Affairs) |
| **Delhi Jal Board, MCD, GNCTD schools and hospitals** | Yes | **State** — returned unrefunded |

Two governments, one city, one surprising line. No portal explains it on the way
in. A template would have built a nice authority dropdown and let the returned
applications happen.

*(Both classifications are labelled sample data in the UI: this build fetched
nothing, and a jurisdiction call is exactly the kind of claim that must not be
made on a prototype's authority.)*

## The second half of the fingerprint: paper and ink

The visual identity is one physical object — **a citizen's file on a desk** — and
it is executed with three rules that a design system would have talked us out of.

**1. Status is a rubber stamp.** Not a pill, not a badge, not a coloured dot in a
row of coloured dots. A monospace uppercase mark in rubber-stamp violet, drawn
with `mix-blend-mode: multiply` so it sits *in* the paper rather than on top of
it, and rotated two or three degrees off-square, because a hand stamps crooked.
`DEEMED REFUSAL` reads as something a person did to your file, which is what it
is.

**2. There is no green in this product.** The palette is manila, buff, ink
blue-black, rubber-stamp violet, and exactly **one** red — spent only on a
statutory deadline that has already passed. So a *passed* quality check cannot be
green: it is drawn in ink, with a tick in a circle, sitting under the heading
"Clear". This is harder than adding a green and it is the single most disciplining
constraint in the build, because it forces every status to carry a shape and a
word rather than leaning on hue. It also means the whole product survives
`forced-colors` and monochrome printing with its meaning intact.

**3. The clock ticks, and nothing else moves, ever.** One animation in the entire
product: the seconds on the 30-day clock, and a colon that dims on the beat. No
transitions, no reveals, no hover lifts. The statutory clock is the only thing in
an RTI application that genuinely changes while you watch, so it is the only thing
allowed to. Under `prefers-reduced-motion` even that stops, and the number simply
updates.

Supporting details, all cheap and all deliberate: a ruled left margin and two
punch holes drawn on the sheet with a `box-shadow` trick; the header is a manila
folder tab strip with a typed index card glued to it; registration numbers are set
in Courier Prime so `DOPTR/E/2026/00417` can be read aloud over a phone without
ambiguity; body text is Martel, a Devanagari-first serif, because the application
is a legal document and should look like one in either script.

## What it costs

A serif-and-manila interface will read as "old" to some reviewers, and the dark
desk behind the sheet is unfashionable. Both were chosen anyway: RTI is a citizen
exercising a statutory right over the state, and the interface should behave like
it knows that. The dignity of the thing is the point.

## Where to look

| What | Where |
|---|---|
| The rejection engine | `#/` — search **Delhi water supply**, then **Delhi Police** |
| The honest redirect | `#/elsewhere/dl` |
| Status as a stamp | `#/requests` — six files, five different stamps |
| The one red | `#/requests/R-4` — the only place the palette spends it |
| No-green positives | `#/write` → *Load a well-formed example* → "Clear" |
| The only animation | the clock on any open file |
