---
version: 1
slug: "de-index-template-html"
primary_target: "de/index.template.html"
related_targets: ["en/index.template.html","case-study/index.template.html","case-study/en/index.template.html","legal/impressum.template.html","legal/datenschutz.template.html"]
---

# Surface brief: static site (landing DE/EN, case study DE/EN, legal)

Scope: `de/`, `en/` landing pages (Persuade); `case-study/` DE/EN (Read); `legal/` impressum + datenschutz (Read). The SAPUI5 app keeps `sap_horizon`.

Audience and job: procurement / recruiters skim for fit in ~30 s (role, focus, availability, contact); SAP team leads verify depth; community reads the case study. Action: book a call via Calendly ("Verfügbarkeit prüfen") or email. Proof: project history (11), skills, toolkit (6 apps, 100k+ lines, 200+ rules, 5.5k tests), case study, public repo.

Constraints: content and functions from the critique round stay (Steckbrief, contact path, toolkit overview with expandable detail, cleaned copy). User anti-references: corporate IT / SAP look, startup or agency marketing, developer-costume (terminal, monospace, syntax colours), CV template. Static hosting, strict CSP (no inline scripts), DE/EN parity, WCAG 2.1 AA, Plausible only.

Memorable moment: the Profil-Abgleich instrument matches pasted requirements against the real profile, locally and rule-based, each hit with its rule and evidence.

Settled with the user (2026-12-01): status reads "Verfügbar ab sofort · Stand Dezember 2026" without a percentage; Schwerpunkt reads "Fiori, ABAP, S/4HANA, BTP, MII/MES" (expert topics first). The status date must be kept current.

## Direction contract

THESIS: The site is a calm production control room (Leitstand) for one consultant: persistent panels report status, fit and evidence the way a high-performance HMI reports a plant, and one working instrument proves the rule-based AI approach live. It refuses the portrait-hero, stat-band and card-row freelancer page, and the developer-console costume.

OWN-WORLD: Graphite ground with panels one elevation step up, divided by 1px seams, never shadows. Grayscale everywhere; one signal green carries only "ready / matched / primary action". Archivo throughout, tabular figures for every number, no monospace. Panel headers are the panels' own small-caps headings. Status lamps are flat dots, no glow. A light "day shift" variant mirrors the roles.

STORY: The visitor sees who, availability and the next step at once, reads the Steckbrief as a status list, tests their own requirements in the Abgleich, opens toolkit apps for depth, and books or writes from the persistent status panel.

FIRST VIEWPORT: Desktop: left rail (wordmark, section nav, language, theme); centre: name at display scale with role, Steckbrief rows, Abgleich input starting above the fold; right column: status panel with green lamp "Verfügbar ab sofort", primary "Verfügbarkeit prüfen", email, then an evidence panel. Phone: name, status lamp and both actions first; sticky action bar after scroll.

FORM: digital-design-canon-dark-first-developer-console, translated to a control-room HMI (materials only: no syntax palette, no monospace), bolder re-roll round 1, leader by deal order. seed:821a8e4ae31bb9ba

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
