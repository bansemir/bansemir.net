---
version: 1
slug: "drift-gate-index-template-html"
primary_target: "drift-gate/index.template.html"
related_targets: ["drift-gate/de/index.template.html","drift-gate/privacy/index.template.html","drift-gate/terms/index.template.html","drift-gate/samples/index.template.html"]
---

# Surface brief: Drift Gate for ABAP pages (guide DE/EN, privacy and terms DE/EN, sample archives)

Scope: `drift-gate/index.template.html` → `/drift-gate/` (guide, English) and `/drift-gate/de/` (German); `/drift-gate/privacy/`, `/drift-gate/terms/` and their German pages `/drift-gate/de/datenschutz/`, `/drift-gate/de/nutzungsbedingungen/`; `/drift-gate/samples/` (English). Mode: Read. The templates are generated from the app's Markdown documents by a converter outside this repository; name, address and e-mail come from the git-ignored config at build time, as on the Impressum.

Audience and job: a Jira admin or an SAP developer who installs the Jira app "Drift Gate for ABAP" and follows the steps with the app open beside the page; a Marketplace reviewer or a jury member who checks one section (what the app stores, known limits); a reader who needs the legal pages for the installation link. The reader's question is "what do I do next, and what should I see". Success: every step and its expected result are found without searching; the legal pages read like the site's other legal pages.

Settled with the user (2026-12-21): English and German; reachable by address only (no navigation entry, no change to other pages); the terms name German law; privacy and terms placeholders are filled like the Impressum. Untouched: every existing page, the sign, the footer, the toolkit texts. Since 2026-12-22 the guide has an entry in the sign and a zone on the start page.

Constraints: static hosting, strict CSP (no inline scripts), WCAG 2.1 AA, Plausible only on content pages, no monospace (DESIGN.md), one job per colour: no verdict colours, green stays booking, yellow stays the toolkit tape. Source texts are the app's documents; the page adapts only repository paths to site addresses.

## Direction contract

THESIS: The guide is the work instruction that hangs at the tool's place on the wall: numbered operations, each followed by the state the reader must see, with limits and faults in fixed places. It refuses the SaaS documentation template (left tree navigation, tinted callout boxes, monospace code blocks, badges).

OWN-WORLD: The site's reading page as it is: paper sheet on the grey perforated board, a black data plate and the contents list in the sticky rail. New parts speak the wall's two voices only: step numbers are small engraved black plates, "Expected" is a condensed-caps label in front of its line, on-screen texts stand in quotation marks at weight 600, literal names sit on a faint ink tint in Barlow, a command sits in a white field with an ink outline, bullets are the board's square holes. No colour is added.

STORY: The reader sees what the app is and what the audit is not, picks a section from the contents, follows the steps with the app open, checks each expected result, and finds the sample archives and the legal pages from the rail.

FIRST VIEWPORT: Desktop 1440×900: station sign; left two tracks: the title "Drift Gate setup guide" in the headline size, the lead paragraph, the note on what the audit is, then "Two-minute tour" as a black plate button and "Sample archives" as a line button; right track: the black "At a glance" plate with five rows, the contents list below it. The sheet's first lines show at the fold. Phone: sign, title, lead, buttons, the plate, then the sheet with a closed "Contents" row at its top.

FORM: The site's reading-page composition (sheet beside a sticky rail), extended by the step rows of a work instruction. seed: none (pinned) "prepare the pages and fill placeholders from the impressum" (the user's request, 2026-12-21, in answer to the proposal to publish the guide and the legal pages on bansemir.net beside its Impressum). The pages are an extension of the incumbent site, so no world was rolled; the site's DESIGN.md fixes the composition: "Reading pages: a 47rem sheet beside a 21rem sticky aside with TOC; legal pages use the single column."

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: the contents list in the rail marks the section in view (the existing scroll marker of the case study); on tablet and phone the same list opens from one row at the top of the sheet. Motion grammar: none added; the chevron of the contents row turns in 160 ms like the essays' rows.

Open decisions: none.
