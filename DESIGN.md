---
name: bansemir.net
description: Freelancer profile of an SAP Software Architect, built as a 5S shadow board (Werkzeugwand) on which the offer and every tool hang labelled in their own painted place.
colors:
  board: "#cbd0cc"
  board-hole: "#a9aea9"
  plate: "#171817"
  plate-ink: "#f2f2ec"
  plate-ink-muted: "#b4b7af"
  plate-seam: "rgba(242,242,236,.14)"
  rivet: "#5c5f5a"
  ink: "#151615"
  ink-muted: "#3f423e"
  ink-quiet: "#4a4e49"
  rule: "rgba(21,22,21,.18)"
  sheet: "#f1f3f1"
  sheet-edge: "#aab0ab"
  field: "#ffffff"
  tape: "#f2b705"
  go: "#17804d"
  go-hover: "#116a3f"
  go-ink: "#ffffff"
  night-board: "#2c3033"
  night-board-hole: "#1a1d1f"
  night-plate: "#111213"
  night-plate-ink: "#ecece6"
  night-plate-ink-muted: "#a8aba4"
  night-plate-seam: "rgba(236,236,230,.12)"
  night-rivet: "#45494c"
  night-ink: "#ecece6"
  night-ink-muted: "#cfd2cb"
  night-ink-quiet: "#a9ada6"
  night-rule: "rgba(236,236,230,.2)"
  night-sheet: "#383d40"
  night-sheet-edge: "#4c5255"
  night-field: "#26292c"
  night-tape: "#e2a904"
  night-go-hover: "#1b9159"
  night-shot-ground: "#1f1f21"
typography:
  name:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 1.5rem + 3.9vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 1.6rem + 3vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 1.45rem + 1.6vw, 2.875rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.005em"
  role:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.05rem + .6vw, 1.625rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.005em"
  lead:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.05rem + .25vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  small:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  plate-label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "0.06em"
  button:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.04em"
rounded:
  item: "0.125rem"
  plate: "0.1875rem"
  slot: "0.25rem"
  lamp: "50%"
spacing:
  page-x: "clamp(1.25rem, 3vw, 2.5rem)"
  gap: "clamp(2rem, 4vw, 4rem)"
  section: "clamp(4.5rem, 8vw, 7.5rem)"
  slot-rim: "0.375rem"
  panel-margin: "1rem"
  max: "90rem"
components:
  button-go:
    backgroundColor: "{colors.go}"
    textColor: "{colors.go-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.plate}"
    padding: "0 1.5rem"
    height: "3.25rem"
  button-go-hover:
    backgroundColor: "{colors.go-hover}"
  button-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.plate-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.plate}"
    padding: "0 1.5rem"
    height: "3.25rem"
  button-line:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.plate}"
    padding: "0 1.5rem"
    height: "3.25rem"
  station-sign:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.plate-ink}"
    rounded: "{rounded.plate}"
    padding: "0.5rem 1.75rem 0.5rem 2rem"
    height: "3.75rem"
  logo:
    textColor: "{colors.plate-ink}"
    width: "10.125rem"
  project-panel:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.plate-ink}"
    rounded: "{rounded.slot}"
    padding: "1.75rem 2rem"
  project-entry:
    textColor: "{colors.plate-ink}"
    padding: "1.125rem 0"
  name-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.plate-ink}"
    typography: "{typography.plate-label}"
    padding: "0.4375rem 0.75rem 0.375rem"
    height: "2.125rem"
  zone-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.plate-ink}"
    rounded: "{rounded.plate}"
    padding: "0.5rem 1rem 0.4375rem"
  hang-tag:
    backgroundColor: "{colors.go}"
    textColor: "{colors.go-ink}"
    padding: "0.5625rem 1.125rem 0.5625rem 2.625rem"
  nameplate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.plate-ink}"
    rounded: "{rounded.slot}"
    padding: "1.75rem 2rem"
  sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    padding: "clamp(1.5rem, 3.2vw, 3rem)"
  evidence-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.plate-ink}"
    rounded: "{rounded.plate}"
    padding: "0.75rem 1rem 0.75rem 1.125rem"
    height: "3.5rem"
  match-input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.item}"
    padding: "0.875rem 1rem"
    height: "10rem"
  step-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.plate-ink}"
    rounded: "{rounded.plate}"
    size: "2rem"
  command-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.item}"
    padding: "0.75rem 1rem"
  footer-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.plate-ink-muted}"
    typography: "{typography.plate-label}"
    rounded: "{rounded.plate}"
    padding: "1rem 1.5rem"
---

# Design System: bansemir.net

## Overview

**Creative North Star: "The Werkzeugwand"**

The site is a 5S shadow board for one consultant's workstation. A light-grey powder-coated perforated board carries everything: the person with name, role and availability, his three AI projects under their own symbols, and the Rulekit for SAP with each of its applications hung on a painted near-black silhouette under its own black label plate. A visitor sees in one look who this is, what he does, which tools he brings and what to take next. On the start page each tool hangs as a use plate (the question it answers, then input → result); taking a tool off the wall is the signature interaction: on hover or focus the item lifts off its silhouette, and on the toolkit page the chosen tool leaves a bare painted place behind while the stage beside the wall shows what it does.

The world is a workshop, not an office. Material honesty rules every surface: the board is perforated, labels are engraved black plates in condensed caps, signal-yellow floor tape marks off the toolkit, Drift Gate and Jack T. Vice zones on the start page, the bench on the toolkit page and the Prüfstand on the demo page, availability hangs as a green tag with a punched hole, reading text sits on smooth board panels or on paper sheets clipped to the wall. It rejects the CV page (portrait hero, stat band, card rows), the SaaS toolkit landing, the corporate SAP look, agency marketing, developer costume (terminal, monospace, syntax colours) and the dark dashboard of the previous Leitstand system.

Scope: the static pages only (start, profile with Profil-Abgleich, toolkit, case study, legal; DE and EN from shared templates in `templates/` and the legal templates). The pages for the Jira app "Drift Gate for ABAP" under `/drift-gate/` (setup guide in EN and DE, sample archives, privacy statement and terms of use in EN and DE) belong to the static pages, and so do the pages for the OpenClaw plugin "Checked Twice" under `/checked-twice/` (guide with video, functional and technical specification, EN and DE). The templates of both are generated from the products' own documents; each product has a zone on the start page and an entry in the station sign. The SAPUI5 app under `/app/` keeps `sap_horizon` and is outside this system. All styling lives in `assets/site.css`; theme switching in `assets/theme-init.js` and `assets/landing.js`.

**Key Characteristics:**
- Light-grey perforated board (day shift) by default, anthracite board (night shift) on system dark or toggle, same roles in both.
- One job per colour: board grey is ground, black plates label and carry secondary actions, yellow is the floor tape around the toolkit, Drift Gate and Jack T. Vice zones on the start page, the bench on the toolkit page and the Prüfstand on the demo page and the one accent inside the logo and the project symbols, green means only "available" and "book".
- One label voice: Barlow Condensed caps on every plate, nav entry, status and section title; Barlow for reading.
- Items sit on painted silhouettes and lift off them; nothing moves on its own.
- Square corners with only slight softening (2 to 4 px); rivets only on the station sign.

## Colors

A workshop palette: a matte grey board, near-black engraved plates, and exactly two signal colours that each mean one thing. A lighter green is the mark's own colour and signals nothing.

### Primary
- **Board Grey** (#cbd0cc, RAL 7035 family): the page ground everywhere, with a 28 px square-hole grid (6 px holes in #a9aea9) as a fixed background. Also the colour of the smooth panels that sit under body copy.
- **Plate Black** (#171817): station sign, name plates, zone plate, stage title, nameplate, evidence plates, footer plate, phone action bar, painted silhouettes behind every slot, and the secondary `btn-plate` action.

### Secondary
- **Signal Green** (#17804d, hover #116a3f, ink #ffffff): only for availability and booking. The hang tag, the "Verfügbarkeit prüfen" button, the sign CTA, the action bar's lamp and button, hit lamps and the 9 % tint behind matched rows in the Profil-Abgleich.
- **Signal Yellow Tape** (#f2b705, night #e2a904): the 12 px (8 px on phones) border around the toolkit, Drift Gate and Jack T. Vice zones on the start page, the bench on the toolkit page and the Prüfstand on the demo page, and the b and the dot of the i in the logo and the squares inside the project symbols (user decision 2026-12-27). Both draw `--tape`, so the marks change with the shift like the tape.

### Tertiary

### Neutral
- **Ink** (#151615): headings and body text on board and sheet; also the focus ring and the outline of `btn-line`.
- **Ink Muted** (#3f423e): leads, role line, secondary reading text.
- **Ink Quiet** (#4a4e49): fact labels, notes, legends, captions, zone meta.
- **Plate Ink** (#f2f2ec) and **Plate Ink Muted** (#b4b7af): text on plates; muted for inactive nav, plate labels in evidence rows and the footer.
- **Plate Seam** (rgba(242,242,236,.14)): hairlines inside plates, the theme toggle outline and the dashed outline of an empty slot.
- **Rivet** (#5c5f5a): the two rivets on the station sign.
- **Rule** (rgba(21,22,21,.18)): hairline dividers on board and sheet.
- **Sheet Paper** (#f1f3f1, edge #aab0ab): paper sheets for Kurzprofil, Profil-Abgleich, Hintergrund essays, case study and legal text.
- **Field** (#ffffff): the Abgleich textarea and the command field on guide pages; also the ground of app screenshots by day. Screenshots taken in a product's dark theme stand on #1f1f21.

Night shift swaps values, never roles: board #2c3033 with holes #1a1d1f, plate #111213, plate ink #ecece6 / #a8aba4, ink #ecece6 / #cfd2cb / #a9ada6, sheet #383d40 with edge #4c5255, field #26292c, rivet #45494c, go-hover #1b9159. Signal green stays #17804d.

### Named Rules
**The One Job per Colour Rule.** Every colour has exactly one job. Signal green appears only where something is available or bookable; yellow is the tape around the toolkit, Drift Gate and Jack T. Vice zones on the start page, the bench on the toolkit page and the Prüfstand on the demo page and the b and the dot of the i in the logo and the squares inside the project symbols (user decision 2026-12-27; it replaced the logo green of 2026-12-25), never on buttons, links, text or lines; black is label and secondary action; grey is ground. A green link that is not a booking, or yellow outside the tape and the marks, breaks the system.

**The Same Roles at Night Rule.** The night shift is the same wall in anthracite. Add a token to both `:root` and `[data-theme="dark"]` or to neither; never give the night shift a component or colour role the day shift lacks.

## Typography

**Label Font:** Barlow Condensed (600, 700), fallback "Arial Narrow", sans-serif. The engraved voice of the wall: plates, nav, name, status, buttons, section titles.
**Text Font:** Barlow (400, 600, 700), fallback system-ui, sans-serif. Reading text, role line, leads, facts values.

Both are self-hosted from `assets/fonts/` (latin and latin-ext subsets, OFL). Body text uses tabular numerals throughout (`font-variant-numeric: tabular-nums`); headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`.

### Hierarchy
- **Name** (Barlow Condensed 700, clamp(3rem, 1.5rem + 3.9vw, 5.25rem), line-height .92, -0.01em): the person's name on the start page and the profile page.
- **Headline** (Barlow Condensed 700, clamp(2.75rem, 1.6rem + 3vw, 4.5rem), .95 to .98): page titles on subpages (toolkit, case study, legal).
- **Title** (Barlow Condensed 700, clamp(2rem, 1.45rem + 1.6vw, 2.875rem), 1): section titles (Kurzprofil, Kontakt, Abgleich, Hintergrund). Case-study and legal chapter heads run smaller (clamp(1.625rem, 1.3rem + 1vw, 2.125rem), 1.1).
- **Role** (Barlow 600, clamp(1.25rem, 1.05rem + .6vw, 1.625rem), 1.25): role and role line under the name.
- **Lead** (Barlow 400, clamp(1.125rem, 1.05rem + .25vw, 1.25rem), 1.5, max 36 to 60ch): hook and section leads.
- **Body** (Barlow 400, 1.0625rem, 1.6; 1.7 on reading sheets, measure about 33em to 66ch).
- **Small** (Barlow, .9375rem, 1.5): notes, captions, legends, TOC.
- **Plate Label** (Barlow Condensed 600, .9375rem / .875rem on phones, uppercase, 0.06em): name plates, fact labels, form labels, footer. Buttons and the zone plate use 700 at 1.25rem and clamp(1.25rem, 1rem + .7vw, 1.625rem).

### Named Rules
**The One Label Voice Rule.** Everything that names something (a plate, a nav entry, a status, a button, a section) speaks in Barlow Condensed; everything that explains speaks in Barlow. No third family, no monospace, no italic display. The letters of the logo are drawn paths, not a font, and stay inside the logo.

## Layout

A 90rem (`--max`) wall with page padding clamp(1.25rem, 3vw, 2.5rem), column gap clamp(2rem, 4vw, 4rem) and section rhythm clamp(4.5rem, 8vw, 7.5rem). The sticky station sign sits .75rem below the top edge on its own strip of board; `scroll-padding-top` is 6.5rem.

- **Start page:** a centred hero row across the full width (portrait, name, role, hook), then a row with the Kurzprofil sheet in the two main tracks and the Eigene Werkzeuge panel in the rail, both ending on the same line. Below, one taped zone after the other across the full width (Drift Gate, Rulekit, Jack T. Vice), then the contact section. The start wall holds ten tools in three full rows on a 20-column grid: ABAP Drift-Audit spans 10 columns and 2 rows, the four beside it span 5, the five below span 4.
- **Profile page:** the head with portrait, name and hook in the main tracks and status with booking in the rail, then a row like the one on the start page: the Profil-Abgleich sheet in the main tracks, in the rail the Steckbrief nameplate with label above value and the project history below it (user decision 2026-12-25: the black nameplate stands in the rail on every page). While the Abgleich is empty, its dashed result field fills the sheet down to the end of the rail. Stacked, at 60rem and below, the order is Steckbrief, project history, Abgleich.
- **Toolkit bench:** a taped zone holding a 2-column wall (first tool spans both, 16:7.5; the last one too when their number is even) in the first of three equal tracks, beside a sticky stage (top 6.25rem) across the other two.
- **Demo page:** a title row ("Demos" in the h1 size beside one lead sentence), then one taped zone across the full width, the Prüfstand, its plate naming the number of applications. Inside, three equal bays side by side: screenshot on its silhouette, symbol and name, the kind in caps together with the demo's language, two sentences, the line "In der Demo" with the views as links, the plate button that starts the demo in a new tab and, where a project page exists, a line button beside it. A foot row inside the zone states four facts (data invented, no agent and no server, an agent's part is replayed, best on a desktop). From 70rem to 84rem the bay buttons are smaller so both stay in one row; at 70rem and below the bays stack, each as a row with the picture on the left, at 48rem and below as a column. Below the zone, three short routes ("Drei Minuten je Demo") stand in the three tracks. The whole zone fits a 1440×900 viewport, the start buttons a viewport 780 px high. The page has no menu entry; the start page links to it from the foot of the Eigene Werkzeuge panel and from the Checked Twice zone (user decision 2026-12-27).
- **Reading pages:** the same three equal tracks: the sheet in the first two, a sticky aside (top 6.25rem) with TOC in the third; legal pages use the single column.
- **Guide pages** (`.doc`, the Drift Gate and Checked Twice pages): the reading-page grid as it is. Text on these pages sets no measure of its own (owner's decision, 2026-12-21): paragraphs, lists, steps, commands, fault headings and quotes run to the sheet's inner edge, and the head's lead and result line run to the head's edge, so a line ends where the panel ends. Guide and sample archives put the sheet in the two main tracks and a rail in the third; privacy and terms use the single column like the other legal pages. In the rail the black data plate scrolls away with the page, while the contents list and the "With this guide" link plates below it stay (sticky at 6.25rem, 1.75rem apart; in windows lower than 54rem this part scrolls in itself). At 70rem and below the rail dissolves into the page order: head, data plate (rows in three columns, two from 60rem down), sheet, link plates at the end; the contents list moves into the sheet as a closed accordion row at its top, and every chapter ends with a "Contents" link back to it. A page without a data plate (`.doc-noplate`, the sample archives) runs head, sheet, link plates. Print drops the rail, the contents row, the head actions and the "Contents" links.
- **Pictures of the app on guide pages** (`.doc-shot`): a screenshot stands alone, as a paragraph or as a sub-item of a step that holds nothing else. It is shown at most at half its pixel width (50rem; 27.5rem for a narrow one), with a thin ink outline and a white margin inside it (0.625rem to 1.125rem, so that text at the picture's edge does not touch the outline) on a white ground in both themes, and links to its own file so that it can be opened at full size. No caption; the alternative text says what it shows. Where the same picture exists in the product's dark theme, the page carries both (`.shot-day`, `.shot-night`) and the night theme shows the dark one, on the dark theme's own ground. The files live in `drift-gate/img/` and `checked-twice/img/` and are copied there by the page builders.
- **Landing page of an app** (the Drift Gate and Checked Twice guides, `.read.doc-landing`): it opens as the toolkit page does, with the intro (`.kit-head.land`: title, bold line, the story in two columns from 70rem, the result line; in the rail the nameplate in the toolkit's two-column form and the two buttons, whose labels may wrap) and the panel "Background" (`.essays`). The guide follows as a sheet with its own title (`.doc-guide-title`) and keeps the contents rail; the page has one h1, the app's name.
- **Station sign between phone and desk** (48rem to 68rem): with three entries and the CTA the sign fits on one row only above 60rem. From there to 68rem the gaps grow steplessly from 1rem to the base values. At 60rem and below the nav takes a row of its own under a seam, the CTA stays in the first row, the rivets sit on the first row and `scroll-padding-top` is 9rem. A new or longer entry means measuring again.
- **Breakpoints:** tablet at 70rem (the Eigene Werkzeuge panel moves below the Kurzprofil (user decision 2026-12-25) with its three entries side by side, the start wall goes to 3 columns with ABAP Drift-Audit across all of them, the toolkit wall goes to 4 columns with ABAP Drift-Audit across three, stage and TOC become static, the TOC hides); frames stack into one column at 60rem; phone at 48rem (sign wraps with nav on its own row, the three projects stand below each other, sign CTA hides, both walls rehang in one column, buttons wrap, the green action bar appears); below 30rem the project symbol moves above its title and the sign closes up; below 23rem logo and nav shrink once more.

### Named Rules
**The No Text over Holes Rule.** Body copy never sits on the perforation. Reading text sits either on a smooth board panel (board colour plus a 1rem board-coloured spread `box-shadow` that blanks the holes) or on a paper sheet.

**The Whole Wall Rule.** The wall stays one object at every size: it rehangs into fewer columns but keeps its order (ABAP Drift-Audit first and largest, user decision 2027-01-01) and never becomes a carousel or a list of cards.

## Elevation & Depth

The wall is flat. Depth comes from the object metaphor (painted silhouettes behind items, plates on board, sheets with a 1 px edge), not from shadows. A single ambient shadow exists, and only while an item is lifted.

### Shadow Vocabulary
- **Lift** (`0 .875rem 1.5rem -.5rem rgba(0,0,0,.45)`): a use plate or screenshot lifted off its silhouette on hover or focus, together with `translate(-.375rem, -.5rem)`.
- **Sheet edge** (`0 0 0 .0625rem var(--sheet-edge)`): the 1 px edge of paper sheets and case-study screenshots.
- **Panel blank** (`0 0 0 1rem var(--board)`): not a shadow but a board-coloured spread that hides holes around text panels.
- **Tag hole** (`inset 0 0 0 .125rem rgba(0,0,0,.28)`): the punched hole in the hang tag.

### Named Rules
**The Lift Is the Only Shadow Rule.** Shadows describe one event, an item lifted off the wall. Static elements get no drop shadow; plates and sheets sit flush.

**The Mechanical Motion Rule.** Motion is short and mechanical: transform-based lifts of about 160 ms on `cubic-bezier(.2,.7,.2,1)`, button press 1 px down, a 280 to 320 ms row/panel entry, the action bar sliding up in 250 ms. Nothing animates on its own; `prefers-reduced-motion` reduces every transition to near zero and cancels the lift transform.

## Shapes

Square, workshop-cut forms with barely softened corners: 2 px (`.125rem`) on screenshots and inputs, 3 px (`.1875rem`) on plates and buttons, 4 px (`.25rem`) on silhouettes and the nameplate. Round shapes are reserved for physical parts: rivets, lamps and the tag hole. The hang tag is the one cut shape, with a pointed left end (`clip-path` polygon) and a punched hole. Borders are structural: 12 px tape around the toolkit, Drift Gate and Jack T. Vice zones on the start page, the bench on the toolkit page and the Prüfstand on the demo page, a 3 px inset outline on `btn-line`, a 2 px underline under the nameplate title, 1 px rules elsewhere. Icons come from an inline SVG sprite stroked at 2 with square caps and miter joins. The logo and the project symbols are the filled counterpart: solid bars and one free-standing square, the shape of the holes in the board.

### Named Rules
**The Rivets Stay on the Sign Rule.** Rivets appear on the station sign and nowhere else. Plates, tags and panels carry no fixings.

## Components

### Buttons
Engraved plates you press. Barlow Condensed 700 uppercase, 1.25rem, 0.04em tracking, min-height 3.25rem, padding 0 1.5rem, 3 px corners; press moves 1 px down.
- **Go** (`btn-go`): green with white ink, hover #116a3f. Only for booking ("Verfügbarkeit prüfen").
- **Plate** (`btn-plate`): black with plate ink, hover mixes 18 % board in. Secondary actions such as "Demos ansehen" and "Testzugang anfragen" on the toolkit page.
- **Line** (`btn-line`): transparent with a 3 px inset ink outline, hover 8 % ink tint. E-mail and trial requests; on black plates it switches to plate ink.
- **Quiet** (`btn-quiet`) and **arrow link** (`link-arrow`): underlined or arrowed label text, the arrow nudges .25rem on hover.

### Station Sign (signature)
The sticky header: a black plate (min-height 3.75rem) with one rivet at each end, the logo, nav in condensed caps (Projekte, cAIse Studies, Profil; every entry, submenu entries included, shares one type rule, and the current page carries a 3 px bar under its word), DE/EN switch, a square theme toggle with a seam outline, and a smaller green booking CTA. On pages with their own booking action (`data-cta="page"`) the sign CTA stays hidden until that action scrolls out of view. On phones the sign scrolls away with the page and the nav wraps below it; the sign keeps `position: relative`, because the page head's board halo would otherwise cover its lower edge. Projekte and cAIse Studies are `details` with a chevron (the essays' turn, 160 ms); open, a second plate hangs .375rem below the sign, its entries at least 2.75rem high and divided by seam hairlines (in Projekte each with its project symbol before the name), with a .375rem board-coloured spread instead of a shadow to separate it from the content. One submenu is open at a time.

### Logo (signature)
A block-shaped "b" in tape yellow with a square window through which the plate shows, then "ansemir" in heavy condensed letters whose i carries a yellow square dot, then ".net" in muted plate ink and a lighter weight, its dot a small rounded square of the same grey (user decision 2026-12-27, from `wortmarke-auf-dunkel-gelbes-b.svg` of the logo set; earlier that day the b was plate ink with a yellow window). It replaced the three lines with the typewriter wordmark and their signal. The b and the dot of the i take `--tape`, the letters plate ink (`currentColor`), ".net" `--plate-ink-2`: by day the logo shows exactly the colours of the file (#f2b705, #f2f2ec, #b4b7af), at night it dims with the plate. It is inlined from `templates/partials/logo.html`, 10.125rem wide (26 px high), 9.5rem on phones, 8.375rem below 23rem. The letters are paths, so no further font is loaded. The logo does not move.

The browser tab shows the mark alone (user decision 2026-12-27): for the site the b on a yellow tile (`assets/favicon.svg`, with `favicon.ico` and `apple-touch-icon.png` in the root as fallbacks), for the pages of a project its symbol on a black tile (`assets/project-icons/<project>/`). The build writes the addresses with a fingerprint into the head (`PROJECT_PAGES` in `build-html.js`).

### Project Symbols (signature)
Rulekit, Drift Gate and Jack T. Vice each have their own symbol without lettering: an angle with one window, two overlapping plates with a window where they meet, a mirrored J with a square standing free in its hook (user decision 2026-12-27; they replaced the line symbols of 2026-12-25; until 2026-12-28 the third project was called Checked Twice and carried a bracket with two windows). Each is one block with a tape-yellow square; in the first two it shows through a window, in the J it stands free. It stands to the right of title and lead on their page. It ends flush with the text below, clamp(4.25rem, 9.5vw, 7.5rem) wide; below 30rem it stands 3.25rem wide above the title. By day the block takes `--ink` and the squares take `--tape`, which is `zeichen-auf-hell-gelb.svg` of the logo set. At night every symbol is drawn like the b of the logo (user decision 2026-12-28): the block in `--tape`, its windows open so the ground shows through. The squares of the symbols take `--mark-dot`, which the night theme sets to transparent; the block takes its colour from its class (`.nav-logo`, `.project-logo`, `.kit-logo`, `.bay-logo`). On the demo page two more marks stand beside their names in the bays, 1.875rem high (`#p-buero` and `#p-clawgic` in `templates/demo.html`): the Büro carries the b of the logo drawn in the same grammar (by day block in `--ink` and window in `--tape`, at night the yellow b with an open window), and Clawgic carries its own mark of five slanted bars in `--ink`, without yellow (choice of the build of 2026-12-27, not yet confirmed by the user).

In the Projekte submenu the same symbols stand before the names, 1.125rem wide, also while the entry is muted. Header and Eigene Werkzeuge panel are black plates in both themes, so there the symbols are drawn like the b of the logo by day and at night: the block in `--tape`, the square left open (user decision 2026-12-28, after the night theme; `.nav-logo` and `.project-logo` set `--mark-dot:transparent` themselves). In the Eigene Werkzeuge panel they stand 2.625rem wide beside the name, as high as name and kind together. All three places draw from one source, `#p-rulekit`, `#p-drift-gate` and `#p-jack-t-vice` in `templates/partials/sprite.html` (view box 80 × 90). The symbols are decorative (`aria-hidden`), the name beside them names the project.

**The name Jack T. Vice and its phonetic note.** The third project is called Jack T. Vice on every page (user decision 2026-12-28): the AI consultant. "Checked Twice" stays the name of the OpenClaw plugin behind it, of its repository, its specifications and its addresses (`/checked-twice/…`). Where the name stands as a heading (panel and zone on the start page, title of the project page, bay on the demo page), the phonetic transcription of "Checked Twice" follows it like in a dictionary: `[tʃɛkt twaɪs]`, small, regular weight, in muted ink (`.say`, partial `templates/partials/say.html`, texts `checkedTwiceSay` and `checkedTwiceSayHint`). It is hidden from screen readers, which get "pronounced like “Checked Twice”" instead; the same words are its tooltip. Barlow has no ʃ, ɛ and ɪ, so the whole note is set in the system font, and it never takes the capitals of a plate: capitals would turn its letters into other signs. On the project page and in the case study the lead below the title opens with "(project name: Checked Twice)", in German "(Projektname: Checked Twice)" (user decision 2026-12-30; `.project-aka`, partial `templates/partials/project-name.html`, text `checkedTwiceProjectName`): regular weight in `--ink-2`, so the lead itself keeps its weight. Menu entries and running text carry no phonetic note; one sentence in the zone and on the project page says that the name, spoken fast, sounds like "checked twice" and that the plugin is called so.

### Painted Slot and Lifting Item (signature)
Every item hangs on a painted silhouette: a plate-black shape extending .375rem around it. Tool slots carry their black name plate on top (condensed caps, centred, balanced), the silhouette continues below it around the item; the plate sits above the item, so a lifted item slides under it. On the start page the item is a **use plate** on sheet colour: the question the tool answers (Barlow 600; 1.375rem bold in the large first slot, otherwise 1rem on the start wall and on phones, .9375rem on the toolkit wall), then the flow in condensed caps (.75rem): the **input** as a hollow field (1.5 px ink outline on sheet colour), an arrow, the **results** as solid plate-black chips, one per result. Shape carries the meaning, no "Input/Output" labels (screen readers get hidden "Eingabe:" / "Ergebnis:"). The plate is a size container: below 24rem the arrow points down beside the input and the result chips wrap underneath, from 24rem input, arrow (right) and results sit in one row. In the large first slot the results branch off a 2 px ink line, each tick ending in an arrowhead at its chip. Texts come from `toolkit.<id>.question|input|output` in the i18n bundles. The toolkit page wall uses the same use plates (shared partial `templates/partials/tool-use.html`); its first slot spans two columns (and two rows at tablet width) and the demo screenshots appear only on the stage. Hover or focus lifts the item up-left with the lift shadow. On the toolkit page a selected tool (`aria-selected="true"`) leaves its place entirely: the item disappears and a dashed seam outline, labelled "Ausgewählt" / "Selected" in condensed caps, marks the empty silhouette below its plate. The portrait uses the same slot.

### Toolkit Zone (signature)
A field bordered by 12 px of yellow tape (the same frame as the Drift Gate and Jack T. Vice zones on the start page, the bench on the toolkit page and the Prüfstand on the demo page), with a black zone plate overlapping the top edge ("Rulekit for SAP" plus the application count in muted smaller caps). Holds the wall, a foot row with actions and right-aligned zone meta in condensed caps.

### The Wall
Start page: ABAP Drift-Audit large, four beside it, five below. Toolkit page: two columns, first and tenth tool spanning both. On phones, one column. The spans are made for ten tools, so that no place on the wall stays empty at any width; a tool more or less means rehanging both walls in `assets/site.css`.

### Stage Panel
Beside the toolkit wall: the selected tool's black title plate, a lead, the demo video on its own painted silhouette with a centred "Demo abspielen" play plate (scales to 1.04 on hover), function and benefit in a two-column fact list, and a trial-request `btn-line`.

### Nameplate (Steckbrief)
A black data plate (padding 1.75rem 2rem, 4 px corners): condensed uppercase title underlined 2 px in plate ink, then label/value rows divided by seam hairlines. Used for the profile facts (the Steckbrief, now only on the profile page), the toolkit specification and the case study figures.

### Project Panel (Eigene Werkzeuge)
The nameplate form with links instead of facts, in the rail of the start page (user decision 2026-12-25; it replaced the Steckbrief there). Under the title three entries divided by seam hairlines, each with the project symbol (2.625rem), the name (Barlow Condensed 700, 1.375rem, 0.02em, mixed case), the kind in plate-label caps, one statement in Barlow 600 and one in muted plate ink. The whole entry is the link to the project page; hover underlines the name (2 px, offset 4 px). A small muted line closes the panel and says that all three were built with AI, because Rulekit itself runs without a model. The panel stretches to the lower edge of the Kurzprofil. At tablet width the entries stand side by side with the symbol above the name, on phones below each other.

### Hang Tag (status)
A green tag with a pointed left end and a punched hole showing the board: "Verfügbar ab sofort" in condensed caps plus "Stand <Monat Jahr>" in Barlow 600. Appears in the contact section of the start page and on the profile status card (removed from the start hero on 2026-12-12: the contact section carries it).

### Sheet
Paper (#f1f3f1) with a 1 px edge and padding clamp(1.5rem, 3.2vw, 3rem). Carries Kurzprofil, the Profil-Abgleich, the Hintergrund essays (details/summary accordion with a rotating chevron, all closed by default), the case study and legal text. Layout system (2026-12-11, layout pass with unchanged look): every page sits on one grid, `.frame`: three equal tracks with `column-gap: var(--gap)` inside `max-width: 90rem`; `.main` spans tracks 1–2, `.rail` is track 3, so every right-hand column starts on the same line on every page; frames stack below 60rem, finer reflows sit at 70rem and 48rem. Rows of text get one smooth board-colour band across the content width (`.panel-row::before`, perforation stays in the margins and between rows); stacked rail blocks keep a 1rem halo and a 2rem gap so their halos merge. Rails hold status and actions (tag stretched to rail width, stacked buttons), facts and evidence; tops of main and rail align. Page order decided with the user (2026-12-11): the start page runs a centred hero row across the full width (portrait and name lockup centred with left-aligned name block, hook centred below; on phones portrait, name and hook all centred; portrait, name, role and hook only; booking lives in the station sign, which shows its green button permanently on the start page, and in the contact section), then a second row with the Kurzprofil sheet in the main tracks and a rail with the black Eigene Werkzeuge panel; both stretch to the taller of the two, the profile link stays at the bottom of the sheet; then the toolkit zone across the full width, opened under its plate by a two-line intro on a board band (lead sentence in Barlow 600, then one regular ink-2 line: reproducible without an LLM at runtime, built with Claude Code and Codex) (wall as described under The Wall; three columns at tablet width, one on phones); the toolkit page head (rearranged 2026-12-12 to use the space) carries title, lead, intro text (two text columns on desktop) and the result line in the main tracks, and the Steckbrief nameplate with the Testzugang and Portal buttons stacked in the rail; directly below, still above the wall, the Hintergrund sheet runs across the full width with its title in the left third and the three collapsible essays as an accordion in the right two thirds (stacked on phones); the case study head (title since 2026-12-12 "Ein SAPUI5-Profil in 63 Minuten", the former title "So wurde diese Website gebaut" now sits as an h2 on a board halo directly above the chapter sheet, chapters are h3) pairs lead, result line and SAPUI5 button with a theme-matched screenshot of the SAPUI5 profile (`assets/app-profile-<lang>-<light|dark>.webp`, swapped via `img[data-themed]`) hung on a painted silhouette and linked to `/app/`. Intro first on every page: the page title, lead and intro text sit on the board at the top of each subpage (toolkit intro under its lead, case study head with its result line and the link to the SAPUI5 profile) before any sheet, wall or nameplate; on narrow screens the case study keeps the order head, Kernzahlen, chapters, and its sticky aside carries the SAPUI5 link on desktop.

### Evidence Plates
Black link plates (min-height 3.5rem): muted condensed label left, value right, arrow or external icon at the end; hover lightens the plate.

### Profil-Abgleich
A white field with a 2 px ink inset (3 px on focus) for pasted requirements, condensed labels, a legend of lamps (filled green hit, green ring basic, grey dash none), and, below the form, result rows: requirement (11.5rem), lamp, evidence, with small black rule plates; hit rows get a 9 % green tint. Skill levels show as a 3rem meter bar. New rows enter with the 320 ms row animation. After pressing "Abgleichen" the summary scrolls to the middle of the window if it lies outside it; typing never scrolls.

### Work Instruction (guide pages)
The parts of a work instruction that hangs at the tool's place: operations to carry out, each followed by the state the reader must see. They live inside `.doc` on a sheet and are used on the Drift Gate guide and its sibling pages (sample archives, privacy, terms; EN and DE), and on later pages of the same kind: instructions a reader follows with the product open beside the page. They speak the wall's two voices only and add no colour; every value is an existing token, so the night shift needs nothing of its own.
- **Heads:** chapter heads are h2 in the chapter-head size (Barlow Condensed 700, clamp(1.625rem, 1.3rem + 1vw, 2.125rem), 1.1; 1.875rem on phones); sub-heads are h3 in Barlow Condensed 700 at 1.375rem (1.3125rem on phones), line-height 1.15, 0.01em, 2.25rem above. Chapters keep the reading page's 3.25rem distance. On phones the page title runs at clamp(2.125rem, 10.5vw, 2.75rem) and may hyphenate; legal titles at clamp(2.125rem, 9.5vw, 2.75rem) with the document name on its own line (`.h1-line`).
- **Steps** (`ol.steps`): one operation per item, 1.125rem apart, text indented 3rem (2.625rem on phones). The number is a small engraved plate: 2rem square, plate black with plate ink, 3 px corners, Barlow Condensed 700 at 1.125rem, set from a CSS counter. The plate is flat and carries no rivet.
- **Notes under a step** (`ul.notes`): square bullets, text in muted ink, .375rem apart. An **Expected** row (`li.expect`) has no bullet: its label (Barlow Condensed 600 caps, .9375rem, 0.06em, quiet ink) sits in a 5.25rem column in front of its line, which is set in full ink; on phones the label stands above the line.
- **Bullets** (`ul.points`): the board's square hole as a marker, .375rem square in quiet ink, text indented 1.125rem, items .5rem apart.
- **On-screen text** (`.ui`): exactly what the product shows or the reader types in a dialog, in typographic quotation marks at weight 600. No tint, no box.
- **Literal names** (`code`): identifiers, permissions, file and rule names in Barlow 600 at .9375em with 0.03em tracking and ligatures off, on a 9 % ink tint with 2 px corners (padding .0625rem .3125rem). A name stays whole unless it is wider than its line: short names never break; a long one (`code.long`, marked by the converter from its estimated width) stands in a box (`.name`, inline-block) together with the bracket before it and the punctuation after it; the box moves to the next line as a whole, and only a name wider than its line wraps inside it as text, at its joints (`<wbr>` after `/ _ . : =`), with the tint on every line and the mark after its last word. In table cells names lose the tint and stay on one line; a path (`code.path`) may wrap at a joint, a hash (`code.xlong`) anywhere, and an object name wraps at a joint only where the table would otherwise scroll sideways (container narrower than 39.1rem) and in the stacked records on phones.
- **Command** (`.command`, `pre.field`): text the reader copies whole, in a white field with a 2 px ink inset outline, the Abgleich field's frame: Barlow 600 at .875rem, line-height 1.6, 0.04em, padding .75rem 1rem, 2 px corners, as wide as the text column. Inside a step it starts at the step plate's left edge, not at the text indent. Line breaks are kept and long addresses wrap.
- **Fault heading** (`h3.fault`, troubleshooting chapter): the symptom as a full sentence in Barlow at 1.125rem (1.0625rem on phones), line-height 1.4, bold 700, 1.75rem above, the remedy .375rem below. It is a sentence quoting messages, so it stays in the reading face; it is the only heading on these pages outside Barlow Condensed.
- **Quotation** (`blockquote`): text taken over word for word from another source, in muted ink inside a 1 px rule outline (padding 1rem 1.25rem), without fill.
- **Tables:** small text (.9375rem, 1.45); column heads as condensed caps labels in quiet ink over a 2 px ink line, rows divided by 1 px rules, figures (`.num`) right-aligned in tabular numerals. Verdict words (PASS, REVIEW, FAIL) are plain text. On phones each row becomes a stacked record: the column heads are hidden visually, every cell shows its label (from `data-label`) in a 7.5rem column in front of its value, the cell marked `.head` comes first at weight 600 without a label, a `.wide` cell puts its label above its value, empty cells drop out, and the first record carries the 2 px ink line.
- **Contents row** (`details.doc-contents`, 70rem and below): one row between two 1 px rules at the top of the sheet, "Contents" in Barlow Condensed 700 caps at 1.125rem with 0.08em (the rail title's style), 3rem high, with the essays' chevron turning in 160 ms. Open, it lists the chapters numbered as in the rail, each row at least 2.75rem high. The rail's own list marks the chapter in view, as on the case study.
- **"Contents" link** (`.chapter-up`, 70rem and below): an arrow link with the arrow pointing up at the end of each chapter, 1.75rem below it, leading back to the contents row.
- **Link plates** ("With this guide", `.doc-more`): three evidence plates for the sample archives and the two legal pages, on a smooth board panel under the rail title style; download plates on the samples page use the same plate. On phones a plate stacks label above value with the arrow at the right.
- **Numbered lists on legal pages** (`ol.numbers`): plain numerals at weight 600 in quiet ink, items .5rem apart. Step plates do not appear on legal pages.

### Footer Plate and Action Bar
The footer is a black plate in muted condensed caps with legal and repo links. On phones, after the page's own booking action leaves the viewport, a black action bar slides up from the bottom with a green lamp, the status and a green booking button.

### Focus
Every focusable element shows a 3 px solid focus ring offset 4 px: ink on board and sheet, plate ink on plates (sign, nameplate, footer). Tools offset their ring 12 px so it clears the silhouette.

## Do's and Don'ts

### Do:
- **Do** keep signal green (#17804d) for availability and booking only, and yellow (#f2b705) for the tape around the toolkit, Drift Gate and Jack T. Vice zones on the start page, the bench on the toolkit page and the Prüfstand on the demo page and the b and the dot of the i in the logo and the squares inside the project symbols only.
- **Do** name every item, nav entry, status and section in Barlow Condensed caps on a plate or as a title; keep reading text in Barlow.
- **Do** hang every use plate, screenshot or portrait on a painted plate-black silhouette that extends .375rem beyond it, with a name plate where it is a tool.
- **Do** put body copy on a smooth board panel or a sheet, never directly on the perforation.
- **Do** define every colour for both shifts in `:root` and `[data-theme="dark"]` and keep focus rings visible (3 px, ink on board, plate ink on plates).
- **Do** keep motion to transform lifts around 160 ms on `cubic-bezier(.2,.7,.2,1)` and honour `prefers-reduced-motion`.
- **Do** keep ABAP Drift-Audit first and largest on the wall.
- **Do** draw the project symbols from the sprite (`#p-…`), by day with the block in the colour of the text beside them and the squares in `--tape`, at night with the block in `--tape` and open windows, and always next to the project's name.
- **Do** build a guide page from the work-instruction parts: a step plate (2rem, plate black) for every operation the reader carries out, an "Expected" row for the state the reader must see afterwards, quotation marks at weight 600 for on-screen text, the 9 % ink tint for literal names, the white field with the 2 px ink outline for a command.
- **Do** give every table cell on a guide page its `data-label`, so the table can become stacked records on phones.

### Don't:
- **Don't** use green for links, icons, decoration or success states unrelated to availability or booking, and don't use yellow outside the tape around the toolkit, Drift Gate and Jack T. Vice zones on the start page, the bench on the toolkit page and the Prüfstand on the demo page and the yellow parts of the logo and the project symbols.
- **Don't** add rivets to anything but the station sign.
- **Don't** let anything move on its own.
- **Don't** add static drop shadows, gradients, glass or glows; the lift shadow belongs to lifted items only.
- **Don't** introduce monospace (the letters of the logo are paths, not a font), terminal styling, syntax colours, SAP Fiori styling or another typeface on the static pages.
- **Don't** set names, commands or code in monospace on guide pages; literal names stay in Barlow 600 on the ink tint.
- **Don't** colour verdicts, results or notes: PASS, REVIEW and FAIL are plain text, and there are no tinted callout boxes, badges or status colours on guide pages.
- **Don't** use step plates for anything but operations to carry out: no plates on lists of facts, requirements, limits or legal clauses (square bullets or plain numerals there).
- **Don't** give a guide page a documentation shell (tree navigation at the left, tabs, search); it stays a sheet beside a rail.
- **Don't** add small uppercase kicker lines above headings; condensed caps belong on plates and labels, not as decoration over titles.
- **Don't** rebuild the wall as a card grid, carousel or stat band, and don't use corner radii larger than 4 px outside rivets, lamps and the tag hole.
