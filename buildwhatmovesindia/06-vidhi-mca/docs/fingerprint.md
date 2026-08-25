# Fingerprint — VIDHI · विधि

## The decision

**The Company Lens dossier is typeset as a printed annual report, with a fact
column and a permanent source column beside it — and the source column survives
into print.**

Not a card grid. Not tabs with a "view details" panel. A serif, two-column,
ruled document on warm paper stock, sized and spaced so that one company's
dossier fills one A4 page and can be printed and handed across a table.

Concretely:

- **Type.** A text serif (Source Serif 4) for every fact and every heading on
  the Lens side; a compact sans (IBM Plex Sans) only for the small-caps field
  labels and the source column; the system mono stack for CIN, DIN, SRN and
  charge identifiers. Two loaded families, not three, because the foundation caps
  it at two — so the mono comes from the system rather than the network.
- **Layout.** Every fact is a three-part row: `FIELD · fact · source document`.
  The source column is 13rem wide on screen and 11rem in print, and it is never
  collapsed away on a wide screen. On narrow screens it stacks under the fact
  rather than disappearing.
- **Colour.** Paper `#f7f3e9`, ink `#1b1611`, rules in a dry `#cdc0a5`, and
  exactly one archival red `#8c1c13` used for two things only: red flags, and
  the dotted underline that marks sample data. No second accent exists.
- **Print.** `@media print` is a graded stylesheet, not an afterthought: 9.5pt
  body, the fact grid re-proportioned, the related-entity diagram dropped in
  favour of its table, section spacing in millimetres, and a printed provenance
  footnote that only exists on paper.

## Why

Due diligence is a paper activity. When somebody checks a company — a landlord
checking a tenant, an investor checking a target, a candidate checking an
employer, a journalist checking a claim — the artefact they actually want is a
page they can print, mark up, staple to a file and hand to someone else. Every
registry front-end in existence instead produces a screen: tabbed, paginated,
un-printable, and silent about where each number came from.

The source column is the part a template would never produce. It costs real
layout width on every single row, it makes the page look denser and less
"modern", and its only purpose is to answer the question that decides whether a
dossier is worth anything: **how do you know?** A company fact without its
document is gossip. So the document travels beside the fact, on screen and on
paper, and where the prototype cannot name a document it prints an explicit
*"Not verified"* marker in the same column rather than leaving the row looking
sourced. There are 191 fact rows across the five sample entities and not one of
them is naked — a self-check on `#/judge` counts them.

## The second authored decision: the two doors do not look alike

The brief's thesis is that the registry serves two populations through one maze.
Answering that with one interface in two colour schemes would have been a
failure disguised as a solution, so the two doors are built as different
products:

| | Company Lens | Compliance Cockpit |
|---|---|---|
| Ground | warm paper `#f7f3e9` | instrument slate `#101418` |
| Type | serif, 1rem, generous leading | sans, 0.9rem, tight |
| Structure | document — sections, rules, margins | rail — fixed grid, six columns |
| Accent | one archival red, for flags only | one amber, for deadlines only |
| Motion | minimal | none, except the uncertain-state countdown |
| Onboarding | none | none, deliberately (a filer is never onboarded) |
| Reading posture | printed and handed over | eight hours a day in filing season |

The cost of this is real: several components (the Fee Explainer, Name Check, DSC
Rescue) open in whichever door you arrived from, so panels, status pills,
consequence columns and tables each need a paper variant and a slate variant.
That is a whole CSS block written out by hand — `PART THREE` in the stylesheet —
rather than solved by dropping opacity over everything. It is worth it, because
the moment a reviewer switches doors and the page changes character is the moment
the argument lands without being explained.

## What a template would have produced instead

A single blue-grey dashboard. Company search returning cards. Compliance items
as a to-do list with coloured dots. Fees revealed at the payment step. A DSC
error as a red toast. Both populations served identically and badly — which is,
precisely, the thing being redesigned.
