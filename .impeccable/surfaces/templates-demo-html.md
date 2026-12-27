---
version: 1
slug: "templates-demo-html"
primary_target: "templates/demo.html"
related_targets: []
---

# Surface brief: demo page (launchpad for demos of applications in progress)

Scope: `templates/demo.html` → `/de/demo/`, `/en/demo/` (Operate). The page starts static demos that live under `/demo/<app>/` (Checked Twice with monitor, chat, dashboard and data protection; the office "Büro"; Clawgic). The demos are separate applications with their own look; this brief covers the launch page only.

Audience and job (settled with the user, 2026-12-27): an SAP team lead who verifies depth. He starts a demo, clicks through it for two to three minutes and then reads the project page. The page says briefly what he is about to see.

Proof: the applications themselves, running in the browser with invented data. One screenshot per application, taken from the demo as deployed.

Constraints: static hosting, strict CSP (no inline scripts), DE/EN parity, WCAG 2.1 AA, Plausible only. No menu entry for now (user, 2026-12-27): the page is linked from the start page and the project pages. Every demo shows invented data, no agent and no server stand behind it, inputs are replayed; the page says so in plain words. The office demo is German only, Clawgic English only.

## Direction contract

THESIS: The demo page is the workshop's test bench (Prüfstand): three applications in progress stand each in a bay of its own inside one taped zone, with a picture, two sentences and one start button, so a team lead starts a demo within seconds and knows what is invented. It refuses the app-store grid of icon cards and the space-console costume that "mission control" invites.

OWN-WORLD: The Werkzeugwand as built: perforated board, black station sign, one yellow-taped zone with a black zone plate ("Prüfstand" plus the number of applications), screenshots on near-black silhouettes that lift off on hover, Barlow Condensed for names and labels, Barlow for reading text, black plate buttons for "Demo starten", line buttons for "Projektseite". Green stays with the booking action in the sign. The night shift keeps the same roles.

STORY: The visitor understands that these are working applications still in progress, shown with invented data and with nothing behind them; he believes the depth because he clicks through it himself; he starts a demo, comes back and opens the project page.

FIRST VIEWPORT: Desktop 1440×900: station sign; one row with "Demos" in condensed 64 px and one lead sentence beside it; below it the taped zone across the full width, its plate on the upper edge, three equal bays side by side: screenshot on its silhouette, symbol and name, kind in caps, two sentences, the line "In der Demo" naming the views as links, the plate button "Demo starten" and, where a project page exists, the line button "Projektseite". A foot row inside the zone states four facts: data invented, no agent and no server, inputs replayed, best on a desktop. Phone: sign, title, lead, then the bays one below the other inside the zone.

FORM: Three bays side by side in one taped zone; grounded candidate 1 of 7, on the table as one of the dealt hand 4, 2, 1 and chosen by the user. seed:4867b1a7f31189cd

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: "Werkzeug abnehmen", as on the wall: hover or focus lifts the screenshot off its silhouette, a click on it starts the demo. Motion grammar: the site's short mechanical lift (transform, about 160 ms, ease-out); nothing moves on its own.

Below the fold (added in the build, serves STORY): "Drei Minuten je Demo", three steps per demo in the three tracks.

Settled in the build (2026-12-27): the demos open in a new tab, because Clawgic has no way back to this page, while the office and Checked Twice demos carry a link "Alle Demos"; the screenshot link is hidden from assistive technology and lifts with its start button; the tape around the Prüfstand zone and the two further marks (Büro, Clawgic) are recorded in DESIGN.md. Finish review: disposition fix, eight material fixes, all applied.
