---
version: 1
slug: "templates-start-html"
primary_target: "templates/start.html"
related_targets: ["templates/profile.html","templates/toolkit.html","case-study/index.template.html","case-study/en/index.template.html","legal/impressum.template.html","legal/datenschutz.template.html"]
---

# Surface brief: static site (start, profile, toolkit DE/EN; case study DE/EN; legal)

Scope: shared templates rendered per language: `templates/start.html` → `/de/`, `/en/` (Persuade); `templates/profile.html` → `/de/profil/`, `/en/profile/` (Persuade, carries the Profil-Abgleich); `templates/toolkit.html` → `/de/toolkit/`, `/en/toolkit/` (Persuade); `case-study/` DE/EN and `legal/` (Read) in the same world. The SAPUI5 app under `/app/` keeps `sap_horizon`.

Audience and job: procurement, project leads and brokers decide in ~30 s (role, focus, availability, contact); SAP team leads verify depth (toolkit, profile, app, repo); community reads the case study. Actions: book a call via Calendly ("Verfügbarkeit prüfen") or email; for the toolkit, watch a demo or request trial access (email request, portal app.bansemir.net).

Settled with the user (2026-12-11): replace the Leitstand world completely; freelance profile and toolkit both visible at first glance; subpages allowed; toolkit actions are "Demo ansehen" and "Testzugang anfragen"; the Profil-Abgleich moves to the profile subpage. Since 2026-12-24 the sign reads Projekte (Rulekit, Drift Gate, Checked Twice), cAIse Studies (the three case studies; the pun on AI is intended), Profil, and the start page has no Belege section; "Kontakt" was removed (the contact section stays at the end of the start page). Still valid from 2026-12-01: status "Verfügbar ab sofort · Stand <Monat Jahr>" without a percentage, Schwerpunkt "Fiori, ABAP, S/4HANA, BTP, MII/MES, KI-Beratung, AI Engineering" (the two AI terms added 2026-12-25), MII → DM first in the toolkit. Anti-references: corporate IT / SAP look, startup or agency marketing, developer costume (terminal, monospace, syntax colours), CV template.

Constraints: static hosting, strict CSP (no inline scripts), DE/EN parity, WCAG 2.1 AA, Plausible only, toolkit texts from the app's i18n bundles and `toolkit.json`.

## Direction contract

THESIS: The site is a 5S shadow board (Werkzeugwand) for one consultant's workstation: the offer and each of the ten tools hang labelled in their own painted place, so a visitor sees in one look who this is, what he does, which tools he brings and what to take next. It refuses the CV page (portrait hero, stat band, card rows), the SaaS toolkit landing and the dark dashboard of the previous Leitstand.

OWN-WORLD: Light-grey powder-coated perforated board (RAL 7035 family) with a square-hole grid. Items sit on painted near-black silhouettes and lift off them. Black engraved label plates in condensed caps (Barlow Condensed) name every item, nav entry and status; Barlow carries reading text. One job per colour: board grey is ground, black labels and secondary actions, signal yellow tape marks only the toolkit zone, signal green says only "available" and "book". Rivets on the station sign only. A night-shift variant (anthracite board) keeps the same roles.

STORY: The visitor reads the station sign and the person (name, role, availability), sees the wall of ten tools, takes one off to see what it does (demo, function, benefit, provenance plate), then requests trial access, reads the profile and runs the Profil-Abgleich, or books from the green action that is always in reach.

FIRST VIEWPORT: (revised with the user, 2026-12-11) Desktop 1440×900: station sign plate across the top. First row across the full width: portrait in its painted slot, name ~80px condensed with role, then the one-sentence hook below, the whole hero centred (2026-12-12); the second row carries the black nameplate "KI-Projekte" with an overview of Rulekit, Drift Gate and Checked Twice (2026-12-25; before that the Steckbrief, which now lives on the profile page only); no status or buttons in the hero (removed 2026-12-12, the contact section carries tag, booking and email); the green "Verfügbarkeit prüfen" stays visible in the station sign. Second row: the Kurzprofil sheet (four blocks, link to Steckbrief and Profil-Abgleich) beside the Belege plates. Then the yellow-taped toolkit zone across the full width with use plates (question, hollow input → solid result chips), MII → DM large. Phone: sign, name, hook, Kurzprofil, KI-Projekte, then the zones in one column (order revised with the user, 2026-12-25); sticky green action bar after scroll.

FORM: Werkzeugwand (5S shadow board), grounded candidate 4 of 7, raised by the six declined challengers: one job per colour (Bauhaus workshop), provenance on every plate (memory quilt), taking a tool off is a total state change (racing league), the wall stays one whole object at every size (minihompy room), one label voice (step row), one followable route from sign to booking (night city). seed:2bf926cebdf637eb

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: "Werkzeug abnehmen". Hover or focus lifts a screenshot off its silhouette; on the toolkit page the chosen tool leaves its place as a bare painted silhouette with its plate, and the stage beside the wall shows the tool (demo, function, benefit, provenance, trial access). Motion grammar: short mechanical lifts (transform, ~160 ms, ease-out), nothing else animates on its own.

Open decisions: none.
