---
name: bansemir.net
description: Freelancer profile of an SAP Software Architect, built as a calm production control room (Leitstand).
colors:
  ground: "#0e1114"
  panel: "#151a1f"
  raised: "#1b2127"
  sunken: "#0b0d10"
  seam: "#252c34"
  seam-strong: "#353e48"
  text: "#e6eaee"
  text-muted: "#97a2ad"
  signal: "#4fc98a"
  signal-hover: "#6ad8a0"
  signal-ink: "#06130c"
  signal-soft: "rgba(79,201,138,.1)"
  selection: "rgba(151,162,173,.32)"
  day-ground: "#e8ebee"
  day-panel: "#ffffff"
  day-raised: "#f4f6f8"
  day-sunken: "#dfe3e7"
  day-seam: "#d4d9de"
  day-seam-strong: "#bdc4cb"
  day-text: "#12161a"
  day-text-muted: "#56616c"
  day-signal: "#14804a"
  day-signal-hover: "#0f6b3d"
  day-signal-ink: "#ffffff"
  day-signal-soft: "rgba(20,128,74,.08)"
  day-selection: "rgba(86,97,108,.22)"
typography:
  display:
    fontFamily: "Archivo, Archivo Fallback, Arial, sans-serif"
    fontSize: "clamp(2.5rem, 1.6rem + 3vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Archivo, Archivo Fallback, Arial, sans-serif"
    fontSize: "clamp(2.125rem, 1.5rem + 2.2vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo, Archivo Fallback, Arial, sans-serif"
    fontSize: "1.4375rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  role:
    fontFamily: "Archivo, Archivo Fallback, Arial, sans-serif"
    fontSize: "1.4375rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.005em"
  value:
    fontFamily: "Archivo, Archivo Fallback, Arial, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: "tnum"
  lead:
    fontFamily: "Archivo, Archivo Fallback, Arial, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Archivo, Archivo Fallback, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  body-read:
    fontFamily: "Archivo, Archivo Fallback, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  small:
    fontFamily: "Archivo, Archivo Fallback, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, Archivo Fallback, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.08em"
rounded:
  control: "6px"
  panel: "10px"
  full: "50%"
spacing:
  hair: "4px"
  tight: "8px"
  row-gap: "12px"
  base: "16px"
  gutter-phone: "20px"
  gutter: "24px"
  page-tablet: "32px"
  page: "48px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.control}"
    padding: "10px 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.signal-hover}"
  button-secondary:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "10px 18px"
    height: "44px"
  button-quiet:
    textColor: "{colors.text-muted}"
    rounded: "{rounded.control}"
    padding: "6px 12px"
    height: "40px"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
    padding: "{spacing.gutter}"
  panel-title:
    textColor: "{colors.text-muted}"
    typography: "{typography.label}"
  rail-item:
    textColor: "{colors.text-muted}"
    rounded: "{rounded.control}"
    padding: "6px 10px"
    height: "40px"
  rail-item-active:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
  input-match:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "14px 16px"
  kit-tab-selected:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
    height: "60px"
  lamp:
    backgroundColor: "{colors.signal}"
    rounded: "{rounded.full}"
    size: "10px"
---

# Design System: bansemir.net

## Overview

**Creative North Star: "The Leitstand"**

The static site (landing pages, case study, legal pages) is a calm production control room for one consultant. Persistent panels report status, fit and evidence the way a high-performance HMI reports a plant: a graphite ground, panels one tonal step up, hairline seams between them, and a single signal colour that lights only when something is ready, matched or the primary action. Nothing decorates; every surface is an instrument or a readout.

Density is that of an operator console, not a brochure: a fixed left rail for navigation, a working column of stacked panels, and a sticky status column on the right that keeps availability and the next step in view. Lists are rows with label and value, not cards. The light "day shift" theme mirrors every role on a pale ground and changes nothing structural. Dark ("graphite") is the default; light applies only when the visitor chooses it with the toggle.

The world is translated from a dark-first developer-console canon by materials only. It rejects the developer costume (monospace, terminal chrome, syntax colours), the corporate SAP look, startup or agency marketing, and the CV template with portrait hero, stat band and card rows. The SAPUI5 profile app under `/app/` deliberately keeps SAP's `sap_horizon` theme and sits outside this system.

**Key Characteristics:**
- Graphite ground, panels one step lighter, 1px seams instead of shadows.
- Grayscale everywhere; one signal green for ready / matched / primary action only.
- Archivo for everything, tabular figures for every number, no monospace.
- Small uppercase tracked headings name each panel; they are the headings, not kickers.
- Flat status lamps (dot, ring, dash) as the only status iconography.
- Three-column shell (rail, work, status) that collapses to one column with a sticky phone action bar.

## Colors

A cool graphite grayscale with one restrained signal green; the day-shift palette restates the same roles on light grey.

### Primary
- **Signal Green** (`signal`; day shift `day-signal`): the one chromatic colour. Fills the primary button ("Verfügbarkeit prüfen"), the availability lamp, the "armed" lamp of the matching instrument, hit lamps in match results, and (as `signal-soft`) the faint wash behind a matched row. Its hover step (`signal-hover`) brightens in graphite and deepens in day shift. Text on it uses `signal-ink`.

### Neutral
- **Graphite Ground** (`ground` / `day-ground`): page background behind all panels.
- **Panel Graphite** (`panel` / `day-panel`): panels, the rail, the status column, the phone action bar, figure frames.
- **Raised Graphite** (`raised` / `day-raised`): secondary buttons, hover rows, the active rail item and the selected toolkit tab. One step above panel, used for interaction state rather than for structure.
- **Sunken Graphite** (`sunken` / `day-sunken`): video and screenshot wells. The text field of the matching instrument sits on sunken in graphite and on white panel in day shift.
- **Seam** (`seam` / `day-seam`): every 1px divider: panel borders, row rules, column dividers, grid cells.
- **Strong Seam** (`seam-strong` / `day-seam-strong`): control borders, hairline rings around media, link underlines, the scrollbar thumb.
- **Instrument Text** (`text` / `day-text`): body text, values, focus outline.
- **Muted Readout** (`text-muted` / `day-text-muted`): labels, panel titles, captions, hints, inactive navigation, the empty part of skill meters.
- **Selection Grey** (`selection` / `day-selection`): text selection, neutral by design.

### Named Rules
**The Signal Only Rule.** Green means "ready", "matched" or "the primary action", nothing else. Links, focus rings, selection, hover, active navigation and selected tabs are all neutral grey. If an element is green and is not one of those three states, it is wrong.

**The Day Shift Mirror Rule.** The light theme redefines the same custom properties and adds no new role, colour or component. Every new token needs both a graphite and a day-shift value.

## Typography

**Display Font:** Archivo (with a metric-matched Arial fallback, then Arial, sans-serif)
**Body Font:** Archivo
**Label/Mono Font:** none; labels are Archivo, and there is no monospace face anywhere.

**Character:** One grotesque across all roles, self-hosted as a variable font (weights 100 to 900, latin and latin-ext subsets, OFL). Hierarchy comes from weight (400 / 600 / 700 / 800) and size, not from a second family; the extra-bold display weight gives the name plate its industrial bluntness.

### Hierarchy
- **Display** (800, fluid 40 to 68px, line-height 1, tight tracking): the consultant's name on the landing page, nowhere else.
- **Headline** (800, fluid 34 to 52px, line-height 1.05): the page title of reading pages (case study). Legal pages use a slightly smaller variant of the same treatment.
- **Title** (700, 23px, line-height 1.25): chapter headings, toolkit app names, the status state ("Verfügbar ab sofort").
- **Role** (400, 23px, muted): the role line under the name; same size as Title but regular weight and muted, so it reads as a subtitle.
- **Value** (600, 19px, line-height 1.4): readout values in label/value rows and profile row headings.
- **Lead** (400, 19px, line-height 1.5, max 62ch): the opening paragraph of a panel.
- **Body** (400, 16px, line-height 1.6): default text; profile paragraphs cap at 68ch.
- **Body Read** (400, 17px, line-height 1.7): running text in case-study chapters, max 44rem column.
- **Small** (400, 15px): row labels, hints, captions, rail navigation, footer.
- **Label** (600, 13px, 0.08em tracking, uppercase): panel titles, status-column titles, the rail group title, contact link-group titles.

### Named Rules
**The Tabular Everything Rule.** `font-variant-numeric: tabular-nums` is set on the body, so every figure (years, counts, rule numbers, lines of code) aligns like a readout. Never switch to a monospace face to get alignment.

**The Heading Is the Label Rule.** The uppercase tracked Label style is reserved for elements that are themselves the heading of a panel, column block or group. It never sits as a kicker or eyebrow above another heading.

## Layout

The shell is a CSS grid of a fixed rail (15.5rem) and a working area. On the landing page the working area is itself a grid: content column plus a status column (21rem, 18.5rem below 80rem) whose inner block is sticky and scrolls independently. Reading pages use the same rail and the same right-hand column as an aside, or a single column for legal text.

Panels stack in the content column with a 1.25rem gap. Inside a panel the horizontal gutter is 1.5rem (1.25rem on phones); headers are at least 3rem tall. Rows use a two-column label/value grid (11rem label column, 14rem in the profile panel). Prose measures are capped: 62ch for leads and toolkit detail, 68ch for essays, profile text and the intro prose under a panel lead (toolkit), 44rem for chapters and legal text. Page padding is 3rem on desktop, 2rem below 80rem and 1.25rem on phones.

Breakpoints:
- **Below 80rem:** narrower status column and page padding.
- **Below 68rem:** the status column drops under the name plate as a bordered panel with its two blocks side by side; the toolkit list becomes a two-column grid above the detail.
- **Below 56rem (phone):** the rail becomes a slim top bar holding only wordmark, language and theme; every grid collapses to one column; a fixed bottom action bar (status lamp and actions) slides in after the visitor scrolls past the status block, with safe-area padding.

The spacing rhythm is quarter-rem based: 4, 8, 12, 16, 20, 24, 32, 48px, with 1.5rem as the dominant inner gutter.

## Elevation & Depth

The system is flat. Depth is tonal: ground, then panel, then raised, each one step lighter in graphite (and the reverse logic in day shift, where panels are white on grey). Every edge is a 1px seam. The only box-shadows are zero-blur hairline rings that draw a seam where a border would disturb layout: around media, the portrait, the active rail item, the selected toolkit thumbnail and the ring lamp.

### Shadow Vocabulary
- **Seam ring** (`box-shadow: 0 0 0 .0625rem var(--seam-strong)`): outline around screenshots, demo videos, toolkit thumbnails and the portrait.
- **Inset seam** (`box-shadow: inset 0 0 0 .0625rem var(--seam-strong)`): the active rail item.
- **Selection ring** (`box-shadow: 0 0 0 .125rem var(--text-muted)`): the thumbnail of the selected toolkit tab.
- **Focus field ring** (`box-shadow: 0 0 0 .0625rem var(--text)`): paired with a text-coloured border on the focused match input.

### Named Rules
**The Seam Not Shadow Rule.** No blurred, offset or glowing shadow anywhere. If something needs to stand apart, give it the next tonal step and a 1px seam.

## Shapes

Two radii carry the whole system: 6px for controls (buttons, inputs, rail items, the wordmark plate, video wells) and 10px for panels and figure frames. Circles are reserved for the portrait and the status lamps. Small inline marks (skill meters, rule badges, thumbnails) use 3 to 4px. Dividers are always straight 1px seams; there are no angled, clipped or decorative silhouettes. Icons are 24px-grid line icons drawn at 1.75 stroke with round caps, inline SVG sprites sized to 1.125em of the surrounding text.

### Named Rules
**The Flat Lamp Rule.** Status is shown by a 10px flat lamp: filled green dot for on / hit, green ring for partial (basic level), short grey dash for off / no hit. No glow, no pulse, no other status icon.

## Components

### Buttons
Solid, compact and quiet; one green button per view.
- **Shape:** control radius (6px), minimum height 44px, 1px border, weight 600.
- **Primary:** signal fill with signal-ink text, used for the booking action only (status column, contact panel, phone action bar). Hover moves to signal-hover.
- **Secondary:** raised fill, strong-seam border, text colour (email, running the match; the demo play button follows the same recipe on a panel fill). Hover lifts the border to text-muted.
- **Quiet:** transparent, muted small text, border appears on hover; for tertiary tool actions such as loading an example requirement.
- **Icon button:** 44px square, seam border, used for the theme toggle; hidden until the theme script has run.
- **Transitions:** background and border colour, 150ms ease-out.

### Panels
- **Corner Style:** panel radius (10px).
- **Background:** panel on ground, 1px seam border, no shadow.
- **Header:** a strip with the uppercase Label-style title on the left and optional muted meta (often with a lamp) on the right, separated by a seam.
- **Internal Padding:** 1.5rem (1.25rem on phones); optional footer note strip with a muted icon.
- **Rows:** label/value readout rows divided by seams; on phones label stacks above value.

### Inputs / Fields
- **Style:** the matching instrument's textarea: field background (sunken in graphite, white in day shift), strong-seam border, control radius, min-height 9.5rem, vertical resize.
- **Focus:** the border turns text-coloured and a matching 1px ring doubles it; no green.

### Navigation
- **Rail:** wordmark with a bordered monogram plate, section links with line icons in muted small text, a group title in Label style for secondary destinations, and a footer with the language switch (current language bold, other a link) and the theme toggle. Hover and the scroll-spied active item use the raised fill; the active item adds an inset seam ring. No green.
- **Phone:** the rail becomes a top bar without section links; the bottom action bar takes over the primary path.
- **Links in text:** inherit text colour with a 1px strong-seam underline at 0.25em offset; hover thickens it to 2px and turns it muted grey.
- **Focus:** a 2px outline in the text colour with 3px offset, on every focusable element.

### Status Column (signature)
The persistent right column of the landing page. Block one: Label-style title, the status state at Title size with a green lamp, a muted sub-line indented to the text, a fact list of label/value pairs, stacked primary and secondary buttons and a muted hint. Block two: an evidence list where each row is a full-width link with label, bold value and a muted direction icon (arrow, down-arrow or external). It is sticky on desktop and becomes an inline bordered panel below 68rem.

### Matching Instrument (signature)
The "Profil-Abgleich" panel. At rest its header meta shows a grey dash lamp, which switches to a green lamp with a count of loaded rules once the data is armed. Results render as rows: requirement, lamp, and evidence in muted small text with bold matched terms and an outlined rule badge. Matched rows get the signal-soft wash. Skill level is drawn as a 48px grey meter filled to 25 / 50 / 75 / 100%. New rows reveal top-down with a clip-path wipe (320ms, cubic-bezier(.22,1,.36,1)).

### Toolkit Tablist (signature)
A list/detail instrument: on the left, tabs with a 16:10 thumbnail and app name; on the right, the selected app's title, lead, demo and fact list. The selected tab takes the raised fill and a 2px muted ring on its thumbnail (not green). Arrow keys, Home and End move selection. Demo videos start as a poster with a centred secondary-style play button; the poster swaps between graphite and day-shift captures with the theme. Below the tablist, essays are disclosure rows whose chevron rotates and whose height animates where `::details-content` is supported.

### Readouts
A two-column grid of label/value cells divided by seams (toolkit figures), one column on phones. Values are bold tabular figures.

## Do's and Don'ts

### Do:
- **Do** keep the signal green to ready / matched / primary action, and reserve the green button for the one booking action (the match button itself stays secondary).
- **Do** separate surfaces with a 1px seam and one tonal step (ground, panel, raised).
- **Do** use Archivo for every role and rely on the body-wide tabular figures for numbers.
- **Do** name each panel with its own uppercase Label-style heading in the panel header.
- **Do** show state with the flat lamp set (dot, ring, dash) and keep it beside readable text.
- **Do** give every new colour token a graphite and a day-shift value under the same name.
- **Do** keep all motion on the cubic-bezier(.22,1,.36,1) curve or 150ms ease-out, and let reduced-motion switch it all off.
- **Do** keep touch targets at least 40px high (44px for buttons and the language switch).

### Don't:
- **Don't** use green for links, focus, selection, hover or active navigation.
- **Don't** use blurred, offset or glowing shadows, gradients or glass effects.
- **Don't** introduce monospace, terminal chrome or syntax-highlight colours.
- **Don't** build portrait heroes, stat bands or rows of cards; use panels with readout rows.
- **Don't** place an uppercase eyebrow or kicker above a heading.
- **Don't** add radii beyond 6px for controls and 10px for panels.
- **Don't** apply this system to the SAPUI5 app under `/app/`; it stays on `sap_horizon`.
