# CLAUDE.md — bansemir.net

## Projekt

Freelancer-Profilwebsite für Carsten Bansemir (SAP Software Architect).
Hybrid: statische Landing Pages (DE/EN) + Case Study + SAPUI5-Profil-App. JavaScript ES6+. IONOS-Webhosting (statische Dateien per SFTP).

**Öffentliches GitHub-Repo** (AI-assisted Development Showcase). In getrackte Dateien gehören deshalb **keine** Zugangsdaten, keine privaten Kontaktdaten und keine lokalen Pfade des Entwicklungsrechners. Echte Inhalte und Kontaktdaten sind gitignored (siehe „Gitignored“). Lokale Besonderheiten (Pfade, Git-Account, Herkunft von Content-Updates) stehen in der Projekt-Memory, nicht hier.

## Tech Stack

- **SAPUI5 1.136 LTS** vom SAP CDN (`framework.version` in `app/ui5.yaml`, `minUI5Version` in `manifest.json`)
- **JavaScript ES6+** mit `sap.ui.define` (kein TypeScript)
- **@ui5/cli 4** (Build, Dev-Server), **@ui5/linter** (`ui5lint`), **ui5-middleware-livereload**
- **Theme (App)** `sap_horizon`, Dark Mode über `sap_horizon_dark` (folgt `prefers-color-scheme`, umschaltbar; `App.controller.js`)
- **Statische Seiten** (Start, Profil, Toolkit, Case Study, Rechtliches): eigenes Designsystem „Werkzeugwand“ in `DESIGN.md`, gemeinsames Stylesheet `assets/site.css`, Schriften Barlow und Barlow Condensed self-hosted (`assets/fonts/`), hell zuerst (Tagschicht) mit dunkler Variante (Nachtschicht, folgt sonst der Systemeinstellung). Produktwahrheit in `PRODUCT.md`.
- **Node-Skript** `app/scripts/build-html.js` erzeugt die statischen Seiten aus Templates
- **IONOS Webhosting**, Upload per lftp/SFTP
- **Plausible** Analytics (DSGVO-konform, kein Cookie-Banner), **Calendly**-Embed

## Architektur

```
bansemir.net/
├── index.html                  ← Root-Einstieg (noindex); .htaccess leitet / → /de/ (301)
├── templates/                  ← gemeinsame Templates DE/EN: start, profile, toolkit, demo, case-study, case-study-drift-gate, case-study-checked-twice (+ partials/, darin sign.html mit dem Menü)
├── de/ en/                     ← generiert: Start (index.html), de/profil/ bzw. en/profile/, de/toolkit/ bzw. en/toolkit/, de/demo/ bzw. en/demo/
├── demo/                       ← Demo-Anwendungen hinter der Demo-Seite: /demo/buero/, /demo/checked-twice/, /demo/clawgic/. Fertige Dateien mit erfundenen Daten, ohne Server, je mit eigener, engerer .htaccess.
│                                 Gitignored: Sie entstehen außerhalb dieses Repos und werden von build-deploy.sh mitgenommen, wenn der Ordner da ist. Nicht von Hand ändern. /demo/ selbst leitet per .htaccess auf /de/demo/ weiter
├── case-study/ (+ en/)         ← generiert: sapui5-profil/ und en/sapui5-profile/ aus templates/case-study.html, drift-gate/ und en/drift-gate/ aus templates/case-study-drift-gate.html, checked-twice/ und en/checked-twice/ aus templates/case-study-checked-twice.html; /case-study/ selbst leitet per .htaccess auf drift-gate/ weiter
├── legal/                      ← Impressum, Datenschutz: *.template.html → *.html (generiert, nur DE)
├── drift-gate/ (+ de/)         ← Seiten zur Jira-App „Drift Gate for ABAP“: Anleitung, funktionale und technische Spezifikation, Datenschutz, Nutzungsbedingungen (EN/DE), Beispielarchive und Pipeline-Schritt (EN) + Downloads.
│                                 Die *.template.html erzeugt ein Konverter außerhalb dieses Repos aus den Markdown-Dokumenten der App: nicht von Hand ändern.
│                                 Bereich „Drift Gate“ auf der Startseite, Eintrag im Menü unter „Projekte“; Styles: Block „Anleitung“ in assets/site.css
├── checked-twice/ (+ de/)      ← Seiten zum Projekt „Jack T. Vice“ und seinem OpenClaw-Plugin „Checked Twice“: Anleitung mit Video, funktionale und technische Spezifikation (EN/DE).
│                                 Die *.template.html, img/ und video/ erzeugt ein Skript außerhalb dieses Repos aus den Markdown-Dokumenten des Plugins: nicht von Hand ändern.
│                                 Bereich „Jack T. Vice“ auf der Startseite (img/start-*.png dort und in der Case Study); Eintrag im Menü unter „Projekte“
├── content/                    ← Landing-/Case-Study-Texte (gitignored, nur *.example.json getrackt)
├── assets/                     ← site.css, landing.js, abgleich.js, theme-init.js, Fonts, Bilder, Demo-Clips, favicon.svg, project-icons/ (Icons der Projektseiten)
├── app/                        ← SAPUI5-Anwendung (/app/ auf der Live-Site)
│   ├── scripts/build-html.js   ← Templates + content/ + config.json → statische HTML
│   ├── scripts/generate-cachebuster-info.js
│   ├── ui5.yaml, ui5-dist.yaml
│   └── webapp/
│       ├── Component.js, manifest.json, index.html
│       ├── controller/         ← CONTROLLER: Event-Handler, Navigation (BaseController)
│       ├── view/ (+ fragment/) ← VIEW: XML Views + Fragments
│       ├── model/              ← MODEL: JSON-Dateien + formatter.js
│       └── i18n/               ← MODEL: Properties (DE/EN)
├── .htaccess                   ← Redirects, Security-Header (CSP), Caching
├── robots.txt, sitemap.xml
├── build-deploy.sh             ← Produktions-Bundle nach dist/deploy/
├── deploy-ionos.sh             ← Upload dist/deploy/ → IONOS + Live-Check
└── docs/                       ← PRDs, Workpackages, Session-Log (Planung März 2026, historisch)
```

## Build & Deploy

```bash
cd app && npm install              # einmalig
cd app && npm start                # UI5-Dev-Server, nur die App
./build-deploy.sh                  # Lint-Gate → statische Seiten → ui5 build → dist/deploy/
./build-deploy.sh --serve          # dito + Vorschau auf http://localhost:8090/
./deploy-ionos.sh --dry-run        # zeigt, was hochgeladen würde, ändert nichts
./deploy-ionos.sh --build --yes    # neu bauen, hochladen (LIVE), danach automatischer Live-Check
```

- `build-deploy.sh` bricht ab, wenn `ui5lint` nicht 0 Befunde meldet.
- **Immer mit `--build` deployen** (oder vorher `./build-deploy.sh`): `dist/deploy/` kann älter sein als die Quellen. Das Skript warnt dann nur, es baut nicht selbst.
- Ohne `--yes` wartet `deploy-ionos.sh` auf eine Eingabe (y/N). Nicht-interaktiv also `--yes`.
- `build-html.js` hängt an Stylesheet und Skripte einen Fingerabdruck (`?v=…`). So lädt der Browser nach einem Deploy nie altes CSS zu neuem HTML.
- lftp `mirror` lädt inkrementell. Rechte werden vorher auf 644/755 normalisiert (600er-JSONs führten einmal zu 403). `--delete` entfernt Dateien auf dem Server, die lokal fehlen — nur bewusst einsetzen.
- Zugangsdaten: `.env` im Repo-Root (gitignored), Vorlage `.env.example`.
- Live-Check nach dem Upload: `/de/`, `/app/` (Bootstrap `sap_horizon`), Lesbarkeit von `app/model/projects.json`, alle Case Studies und die Weiterleitung von `/case-study/`, CSP-Header aus `.htaccess`.
- **Nach jedem Deploy committen und pushen.** Live-Site und `main` sollen übereinstimmen.

## Datenquellen

**SAPUI5-App** (`app/webapp/`, getrackt):
- `model/projects.json` — Projekthistorie mit DE/EN-Beschreibungen
- `model/skills.json` — Skill-Matrix nach Kategorie (Jahre, Level, Projektbezug)
- `model/toolkit.json` — Toolkit-Kennzahlen und die Tools (aktuell 10)
- `model/casestudy.json` — Case Study der App
- `model/config.json` — Kontakt/Social (**gitignored**, Vorlage `config.example.json`)
- `i18n/*.properties` — alle UI-Texte
- `manifest.json` — App-Config, Model-Deklarationen, Routing

**Landing Pages / Case Study** (`content/`, gitignored):
- `content/landing-{de,en}.json` — Texte für Start, Profil, Toolkit-Seite und die gemeinsame Navigation (auch Basis für Case Study und Rechtliches); neue Schlüssel immer auch in `*.example.json`
- `content/casestudy-{de,en}.json` — Case Study zum Bau der Website; `content/casestudy-driftgate-{de,en}.json` — Case Study zu Drift Gate; `content/casestudy-checkedtwice-{de,en}.json` — Case Study zu Checked Twice. Jede verweist in der Randspalte auf die beiden anderen (`otherCaseStudyTitle`, `otherCaseStudy2Title` = Titel der anderen Seiten)
- `content/demo-{de,en}.json` — Texte und Startadressen der Demo-Seite (`/de/demo/`, `/en/demo/`, Template `templates/demo.html`, Styles: Block „Demo-Seite“ am Ende von `assets/site.css`). Die Seite hat keinen Menüeintrag; verlinkt wird sie vom Fuß der Tafel „KI-Projekte“ und aus dem Bereich Checked Twice der Startseite (`projectsDemoLink`, `checkedTwiceDemo` in `landing-*.json`) und von der Projektseite von Checked Twice. Die Demos öffnen in einem neuen Tab. Neue Demo: ein Stand in `templates/demo.html`, Texte und Adresse hier und in `*.example.json`, Bilder unter `assets/demo/` (hell und dunkel, je mit Herkunftsdatei `*.webp.json`), der Ordner der Demo unter `demo/`. Läuft eine Demo später auf einem eigenen Server, ändert sich nur ihre Adresse hier.
- Logos (Stand 27.12.2026): Die Wortmarke im Kopf steht als Inline-SVG in `templates/partials/logo.html`, die Zeichen der drei Projekte als `#p-rulekit`, `#p-drift-gate`, `#p-jack-t-vice` in `templates/partials/sprite.html` (Ansichtsfenster 80 × 90). Ihr Gelb ist `var(--tape)` und folgt so dem Theme, die Flächen nehmen am Tag die Schriftfarbe ihrer Umgebung (`currentColor`). Im dunklen Design (seit 28.12.2026) stehen alle Zeichen wie das b der Wortmarke: die Fläche gelb, der Punkt durchsichtig; im Menü und in der Tafel „KI-Projekte“ gilt das auch am Tag, weil beide auf schwarzen Schildern stehen (`.nav-logo` und `.project-logo` setzen `--mark-dot:transparent` selbst). Dafür nimmt der Punkt jedes Zeichens `--mark-dot` (nachts `transparent`), die Fläche färbt die Klasse des Zeichens (`.nav-logo`, `.project-logo`, `.kit-logo`, `.bay-logo`; Regel in `assets/site.css` unter `.nav-logo`). Ein neues Zeichen braucht beides: `fill="var(--mark-dot,var(--tape))"` am Punkt und seine Klasse in dieser Regel. Im Menü „Projekte“ stehen die Zeichen in `sign.html`, in der Tafel „KI-Projekte“ in `start.html`; neben Titel und Untertitel setzt sie der Build ein (`PROJECT_LOGOS` in `build-html.js`), weil zwei der drei Vorlagen außerhalb des Repos entstehen
- Icons im Browser-Tab: für die Website `favicon.ico` und `apple-touch-icon.png` im Root und `assets/favicon.svg` (dieselbe Datei liegt als `app/webapp/assets/favicon.svg` in der App); die Seiten eines Projekts (`PROJECT_PAGES` in `build-html.js`) tragen dessen Icon aus `assets/project-icons/<projekt>/`. `head.html` nennt nur Platzhalter (`{{ICON.*}}`), der Build setzt Adresse und Fingerabdruck ein. Neue Logo-Dateien unter denselben Namen ablegen; heißt ein Projekt anders, zusätzlich Ordner, `PROJECT_LOGOS`, `PROJECT_PAGES` und die Kennung im Sprite anpassen
- Die übrigen Dateien in `content/` (`projects.json`, `skills.json`, `toolkit.json`, `i18n/`, `projects/`, `site-config.json`) sind Altbestand eines früheren Layouts. Der Build liest sie nicht.

**Neue Case Study:** Eintrag im Untermenü (`sign.html`), Template, `PAGES` und `templates` in `build-html.js`, `content/*.json` samt `*.example.json`, Links in den anderen Case Studies, `.gitignore`, `sitemap.xml`, `cp`-Liste im README, Live-Check in `deploy-ionos.sh`.

**Menü** (`templates/partials/sign.html`, Texte `nav*` in `content/landing-*.json`): Projekte (Rulekit, Drift Gate, Jack T. Vice), cAIse Studies (Drift Gate, Jack T. Vice, SAPUI5-Profil), Profil. **Name des dritten Projekts** (seit 28.12.2026, Wunsch des Eigentümers): auf der Website heißt es „Jack T. Vice“ (der KI-Berater); „Checked Twice“ bleibt der Name des OpenClaw-Plugins dahinter, des Repositories, der Spezifikationen und aller Adressen und Dateinamen (`/checked-twice/…`, `checkedTwice*`-Schlüssel, `content/casestudy-checkedtwice-*.json`). Wo der Name als Überschrift steht, folgt die Lautschrift von „Checked Twice“, `[tʃɛkt twaɪs]` (Baustein `templates/partials/say.html`, Klasse `.say`, Texte `checkedTwiceSay` und `checkedTwiceSayHint`; die generierte Projektseite bindet denselben Baustein ein). Auf der Projektseite und in der Case Study (DE und EN) beginnt der Text nach dem Titel mit dem Zusatz „(Projektname: Checked Twice)“, englisch „(project name: Checked Twice)“ (Wunsch des Eigentümers vom 30.12.2026; Baustein `templates/partials/project-name.html`, Klasse `.project-aka`, Text `checkedTwiceProjectName` in `content/landing-*.json`). Das Tab-Icon der Projektseiten liegt unter `assets/project-icons/jack-t-vice/`. „cAIse Studies“ ist ein gewolltes Wortspiel mit AI, kein Tippfehler; es steht im Menü und auf den Buttons „cAIse Study“ der Anleitungen zu Drift Gate und Checked Twice. Die beiden Untermenüs sind `details.nav-group`, `assets/landing.js` schließt sie bei Klick daneben, Escape und Hinaustabben. `{{CURRENT_GROUP:a|b}}` markiert das Untermenü der aktuellen Seite. `/case-study/` leitet auf den ersten Eintrag der cAIse Studies weiter. Jeder Eintrag trägt sein Wort in `.nav-label`, Schrift, Farbe und Balken kommen für alle Ebenen aus einer Regel. Die Abstände in `assets/site.css` sind auf diese drei Einträge eingestellt. Nach jeder Änderung an Eintrag oder Text von 320 bis 1280 px in DE und EN nachmessen, eng wird es unter 368 px und zwischen 960 und 1088 px. Die SAPUI5-App hat ein eigenes Menü (`nav.*` in den i18n-Bundles).

**Profil-Abgleich** (`assets/abgleich.js`): gleicht eingefügte Anforderungen im Browser gegen `app/model/skills.json` und `projects.json` ab. Die Regeln (Schreibweisen → Skill) stehen in `RULES`/`FACTS`. Ein neuer Skill in `skills.json` braucht ggf. eine Regel dort.

**Toolkit an zwei Stellen:** Die Werkzeugwand auf Start- und Toolkit-Seite liest ihre Texte über `build-html.js` aus `i18n_de.properties` / `i18n_en.properties` und `model/toolkit.json` (eine Quelle, keine Kopie). Die Reihenfolge der `tools`-Liste in `toolkit.json` gilt **nur** für die statischen Seiten (Templates wiederholen `<!--#each tool-->` je Anwendung; die erste hängt auf der Startseite groß). Die Aufteilung beider Wände in `assets/site.css` ist für zehn Anwendungen gebaut (DESIGN.md, „The Wall“): Bei einer anderen Anzahl neu aufteilen, sonst bleibt ein Platz leer. Die Tabs im SAPUI5-Profil sind separat in `view/fragment/ToolkitTab.fragment.xml` verdrahtet. Ein neues Tool braucht also `toolkit.json` **und** das Fragment **und** die i18n-Keys in allen Bundles (inklusive `toolkit.<id>.question`, `.input`, `.output` für die Kacheln der Startseite), und Demo-Dateien `assets/toolkit-demo/<id>-<de|en>-<dark|light>.mp4`, `.webp` (Poster) und `-640.webp` (Vorschau).

## Gitignored (nur im Hauptverzeichnis, nicht in Worktrees)

- `.env`, `app/webapp/model/config.json`, `content/*` (außer `*.example.json`)
- generierte HTML: `de/index.html`, `en/index.html`, `de/profil/`, `de/toolkit/`, `en/profile/`, `en/toolkit/` (je `index.html`), `legal/*.html`, `case-study/sapui5-profil/index.html`, `case-study/en/sapui5-profile/index.html`, `case-study/drift-gate/index.html`, `case-study/en/drift-gate/index.html`, `case-study/checked-twice/index.html`, `case-study/en/checked-twice/index.html`, `drift-gate/**/index.html`, `checked-twice/**/index.html`
- `dist/`, `/assets/toolkit/` (Staging-Duplikat; die App nutzt `app/webapp/assets/toolkit/`)
- Ein frischer Klon läuft mit Kopien der `*.example.json` (README „Running from a Clone“). In Git-Worktrees fehlen die echten Dateien → `build-html.js` bricht ab. Dort die Dateien kopieren oder im Hauptverzeichnis bauen.

## MVC-Regeln

SAPUI5 ist ein MVC-Framework. Diese Regeln verschärfen das:

**MODEL** (`model/`, `i18n/`, `manifest.json`):
- Alle Daten in JSON-Dateien, alle Texte in `i18n.properties`
- Models werden in `manifest.json` deklariert, nicht im Controller erzeugt

**VIEW** (`view/`, `fragment/`):
- Rein deklarative XML Views mit Data Binding
- Expression Bindings und `core:require` für Formatter sind erlaubt (SAPUI5-Pattern)
- KEINE Geschäftslogik, KEINE hartcodierten Strings

**CONTROLLER** (`controller/`):
- Event-Handler, Model-Zugriff via `this.getView().getModel()`, Navigation
- KEINE UI-Erzeugung (dafür XML Views/Fragments)
- KEINE hartcodierten Daten (dafür JSON-Models)

**Formatter** (`model/formatter.js`):
- Reine Funktionen: Model-Wert → Display-Wert
- Keine Seiteneffekte, kein Model-Zugriff

## SAPUI5 Coding Guidelines

1. NIEMALS globale `sap.*` Zugriffe — alle Dependencies via `sap.ui.define`
2. IMMER `sap/ui/core/ComponentSupport` in `index.html`
3. IMMER Data Binding in Views — keine DOM-Manipulation
4. IMMER Built-in Data Types bevorzugen, Formatter nur für Business-Logik
5. IMMER i18n-Änderungen in ALLEN Bundles gleichzeitig (siehe „i18n“)
6. NIEMALS Inline-Scripts in HTML (CSP)
7. IMMER `sap.ui.layout.form.Form` mit `ColumnLayout` (nicht SimpleForm)
8. IMMER vor jedem Commit linten: `cd app && npx ui5lint` (oder `run_ui5_linter` über den UI5-MCP-Server) — 0 Befunde

## Kein AI Slop

- KEINE Kommentare die den Code wiederholen
- KEINE globalen `sap.*` — immer `sap.ui.define`
- KEINE `sap.ui.getCore()` — deprecated
- KEINE `jQuery` wo UI5-API existiert
- KEINE hartcodierten Strings — alles aus i18n oder Model
- KEINE programmatische Control-Erzeugung wo XML View/Fragment reicht
- KEINE unused Dependencies
- KEINE veralteten APIs (UI5 Linter: 0 Befunde)
- Jeder Controller unter 150 Zeilen, jeder View unter 200 Zeilen
- Jeder Formatter ist eine reine Funktion

## i18n

- `i18n.properties` ist das Default-Bundle **und deutsch**. Daneben `i18n_de.properties` und `i18n_en.properties`.
- **Deutsche Texte stehen doppelt:** `i18n.properties` und `i18n_de.properties` immer gemeinsam ändern, dazu `i18n_en.properties`. Die App nutzt das Default-Bundle, die Landing Page liest `i18n_de.properties`.
- Encoding ISO-8859-1: alles jenseits von ASCII nur als `\uXXXX`-Escape.
- App: Sprache über `?sap-language=en` oder UI-Control. Landing Page: eigene HTML pro Sprache (`de/`, `en/`).

## Agenten-Orchestrierung

Alle Agenten aus `~/.claude/agents/`. Der `project-planner` teilt größere Arbeit in Workpackages auf.

**SAPUI5-Implementierung → SAP-Agenten (PFLICHT):**
- `sap/sap-frontend-developer.md` → Views, Controller, Fragments, Data Binding
- `sap/sap-modern-fullstack-developer.md` → Component.js, manifest.json, Routing
- `sap/specialized-sap-agents-orchestrator-merged.md` → Orchestriert SAP-Agenten + Quality Gates

**QA-Agenten:**
- `engineering/engineering-senior-developer.md` → Code Review
- `testing/testing-accessibility-auditor.md` → WCAG 2.1 AA
- `testing/testing-performance-benchmarker.md` → Lighthouse

**SAP MCP Server:**
- `@ui5/mcp-server`: `get_guidelines`, `run_ui5_linter`, `run_manifest_validation`, `get_api_reference`
- `@sap-ux/fiori-mcp-server`: `search_docs`, `list_functionality`

**Rulekit for SAP** (die auf der Seite gezeigten Apps) ist ein separates lokales Projekt. Pfade, Ports und Startbefehl stehen in der Projekt-Memory. Claude Code startet die Toolkit-Server selbständig (z. B. für Screenshots oder Demo-Clips); bei Fehlern nachfragen statt abbrechen.

## Commit-Format

Conventional-Commit-Betreff, Text auf Deutsch in ASCII-Umschrift (ae/oe/ue/ss):

```
feat(bereich): kurze Beschreibung

Fliesstext: was sich aendert und warum.

- Einzelne Aenderungen
- Im gebauten Bundle geprueft: <was, DE und EN, ggf. Breakpoints>
- UI5 Linter: 0 findings

Co-Authored-By: <Zeile laut Claude-Code-Vorgabe>
```

## Was NICHT zu tun ist

- Kein TypeScript (bewusste Entscheidung)
- Kein Backend / keine API / keine Datenbank / kein OData
- Kein SSR — statische Dateien + SAPUI5 SPA
- Kein Google Analytics — nur Plausible
- Kein Cookie-Banner
- Kein Blog (Phase 3)
- Kein Clean Core Check (Phase 2)
- Keine `SimpleForm` — nur `Form` mit `ColumnLayout`
- Keine generischen Engineering-Agenten für SAPUI5-Code — nur SAP-Agenten
- Keine lokalen Pfade, Zugangsdaten oder privaten Kontaktdaten in getrackten Dateien (öffentliches Repo)
