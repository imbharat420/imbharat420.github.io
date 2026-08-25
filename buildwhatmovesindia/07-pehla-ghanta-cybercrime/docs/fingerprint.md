# Fingerprint — 07 PEHLA GHANTA

> The one deliberate, defensible, slightly unusual decision a template would
> never produce, and why it is here.

## The decision

**There is no homepage, and there is no navigation until the emergency
resolves. The primary interface element is a running stopwatch.**

Route `#/` contains exactly six things: a provenance line, a wordmark, one
question in 3.9 rem type, three answer buttons, one line offering the Panic
Card, and a three-button utility strip at the bottom. No header. No nav. No
logo. No hero. No search. No sign-in. No cookie banner. No footer links above
the fold. Nothing that costs a second.

Tap **YES — right now** and a stopwatch starts. It is not a progress bar and it
is not a countdown to a deadline. It is elapsed time since the user said money
had gone, and it persists through refresh, back-navigation and route changes.
It appears in the page header on every non-urgent route once it is running. Six
steps stamp themselves with the clock reading when they are ticked. The receipt
carries the clock reading. The exported evidence bundle carries the clock
reading against every entry.

## Why

Because the metric for this service is not "did the form validate". It is
**time from landing to a dialled helpline number**, and every element on a
screen that is not that number is competing with it.

A navigation bar on this landing page would be a decision the user has to
decline. A hero section would be four seconds of scrolling. A cookie banner
would be a modal between a frightened person and a phone number. Each of those
is individually defensible and collectively fatal, which is exactly why every
other reimagining of this service on the internet has all three.

The stopwatch does a second job that the brief does not ask for. A person in
this state has no sense of elapsed time — five minutes and forty minutes feel
identical. Putting the number on the screen converts panic into a legible
quantity. And because the clock is running visibly, the interface earns the
right to be terse: it does not have to explain why it is not showing you a
dashboard.

## The three consequences we accepted

**1. The provenance banner had to be reconciled, not removed.**
`CONVENTIONS.md` §3 requires a non-dismissible provenance banner as the first
element in `<body>`. This spec's §11 forbids adding navigation, branding or a
cookie banner to the urgent path. These are not actually in conflict — a
one-line honesty statement is neither navigation nor branding — but they had to
be resolved on purpose rather than by accident. The resolution: the banner is
present on every route including `/`, styled as a single 0.75 rem line of paper
on ink with an amber underscore, non-interactive, non-dismissible, zero
decisions attached. It reads as part of the frame, not as an alert.

**2. The Fit control is not in a header on the urgent path, because there is no
header on the urgent path.** `CONVENTIONS.md` §4 puts Fit in the header.
On `/`, `/now` and `/panic` there is no header at all, so Fit sits in a quiet
strip *below* the six actions — reachable by keyboard in the normal tab order,
out of the decision path, costing nothing. On all other routes it is in the
header exactly as the convention specifies. Same dialog, same key, same
behaviour; a different position on three routes.

**3. Reduced motion could not be allowed to break the product's thesis.**
The whole identity is a moving clock. Under `prefers-reduced-motion` or the Fit
setting, the sweep hand is removed from the DOM's paint, the blinking colon
stops, the bezel switches to a dashed stroke so it still reads as "a timing
instrument", and the digits keep advancing once a second as plain text. The
stopwatch is still a stopwatch. It has simply stopped animating. That is the
difference between honouring a preference and disabling a feature.

## The second, smaller unusual decision

**The helpline number is marked as sample data.**

`1930` is rendered inside `<data class="sample" value="1930">` with a dotted
amber underline, and the line directly beneath the button says: *"This prototype
shows the helpline number as sample data. Check the current number before you
rely on it."*

This is uncomfortable. It slightly undercuts the most important control on the
most important screen. We did it anyway, because this build did not load a
single official page — every row in `research/evidence.md` is `ASSUMED` tier —
and the fabrication firewall does not have an exception for numbers that are
probably right. A prototype that labels twenty figures as sample and quietly
exempts the one figure a person might actually dial has chosen its own polish
over the reader's safety.

## The palette and the type, and why they are not the fingerprint

Both are deliberately authored, and neither is unusual enough to count.

**Palette — a control room at night.** Deep blue-grey ink (`#111a20`) on warm
off-white paper (`#f6f2ea`), 15:1 contrast, AAA across the urgent path. Exactly
one accent: amber (`#b06805` as a graphic, `#6b3a03` as text at 8.3:1). Amber
marks the active step and nothing else. **Red is never the page-level alarm
colour** — the spec is right that red says *danger* to a person who already
knows they are in danger, whereas amber says *here, this one, now*. A muted
brick appears only inside the receipt's "what did NOT happen" block and inside
field errors, where it is paired with a glyph and a word, never used alone.

**Type — one family, Anek Devanagari,** covering Devanagari and Latin in
matched weights so a Hindi gloss sitting under an English instruction does not
look like a different document. Tabular numerals throughout, because a UTR gets
read aloud over a phone digit by digit and proportional figures make that
harder. Urgent-path base size is 17 px scaled by the user's text scale, the
helpline button is 5.6 rem tall, and the landing question runs to 3.9 rem.

**Layout — the time rail.** Every list of steps in the product is drawn against
a vertical hairline with a numbered node on it, the way a stopwatch bezel is
drawn against its scale. Active steps get an amber block-shadow on the rail
side; done steps fill their node with ink and strike their heading; prohibitions
get a double ring. It is one layout device reused on six screens, and it is the
reason the failure screens and the urgent path read as the same product.
