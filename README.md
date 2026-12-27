# bansemir.net — SAP Software Architect Portfolio

> A freelancer portfolio website built as a SAPUI5 application — because the best way to prove SAPUI5 expertise is to build with it.

**[Live Site](https://bansemir.net)** · **[SAPUI5 App](https://bansemir.net/app/)** · **[Case Study](https://bansemir.net/case-study/sapui5-profil/)** · **[Case Study (EN)](https://bansemir.net/case-study/en/sapui5-profile/)** · **[Case Study: Drift Gate (EN)](https://bansemir.net/case-study/en/drift-gate/)** · **[Case Study: Checked Twice (EN)](https://bansemir.net/case-study/en/checked-twice/)**


## The Build

This site was built in a single evening session — from PRD to production — using Claude Code as development orchestrator with SAP-specialized AI agents.

| Metric | Value |
|--------|-------|
| Pure implementation time | **63 minutes** |
| Total session (incl. planning, QA, deployment) | ~5 hours |
| Workpackages | 21, across 6 execution waves |
| AI agents | 9 specialized (SAP frontend, fullstack, QA, a11y) |
| Max parallel agents | 7 (Wave 4) |
| Lines of code | ~4,000 authored (+ ~6,800 `package-lock.json`); 10,834 insertions total in the main commit |
| Files in main commit | 30 |
| Commits | 19 in the initial build session |
| UI5 Linter violations | 0 errors, 0 warnings |

The full build process is documented as a [Case Study](https://bansemir.net/case-study/sapui5-profil/) with 13 screenshots showing every phase. The [PRD](docs/PRD.md) that started it all is in this repo.

![Implementation Timeline](assets/case-study/11-timeline.webp)


## What This Demonstrates

The medium is the message. Instead of listing SAP skills on a generic template, this site _is_ the proof: a fully functional SAPUI5 application with strict MVC separation, proper i18n, accessibility compliance, and zero linter warnings.

**For SAP project leads:** This is what structured AI-assisted development looks like in practice — not a prototype, but a production site with proper quality gates.

**For developers:** The main feature commits document which agent implemented the change and which agents reviewed it (via Co-Authored-By trailers). Check the git log.


## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | SAPUI5 1.136 LTS (from SAP CDN) |
| Language | JavaScript ES6+ (`sap.ui.define` modules) |
| Tooling | @ui5/cli 4.x, ui5-middleware-livereload |
| Theme | sap_horizon (light/dark) for the SAPUI5 app; own design system for the static pages (`DESIGN.md`) |
| Hosting | IONOS (static files) |
| Analytics | Plausible (GDPR-compliant, no cookie banner) |
| Booking | Calendly (embedded) |
| AI Tooling | Claude Code, @ui5/mcp-server, @sap-ux/fiori-mcp-server |


## Architecture

Hybrid approach: static landing pages handle SEO and initial load speed, the SAPUI5 SPA provides the interactive portfolio experience.

```
bansemir.net/
├── index.html              ← Root entry; .htaccess redirects / to /de/
├── de/index.html           ← Landing Page (German)
├── en/index.html           ← Landing Page (English)
├── case-study/             ← Case studies: this site, Drift Gate, Checked Twice (DE + EN, static HTML)
├── drift-gate/             ← Pages of the Jira app Drift Gate for ABAP (EN + DE, static HTML): guide with video, specifications, legal pages, samples
├── checked-twice/          ← Pages of the OpenClaw plugin Checked Twice (EN + DE, static HTML): guide with video, specifications
├── de/demo/, en/demo/      ← Demo page: starts three applications in progress with invented data
├── demo/                   ← The demo applications themselves (static bundles, no server). Built outside this repo and gitignored; deployed when present
├── app/webapp/             ← SAPUI5 Application
│   ├── Component.js        ← Root Component
│   ├── manifest.json       ← App Descriptor, Models, Routing
│   ├── controller/         ← MVC Controllers
│   ├── view/               ← XML Views + Fragments
│   ├── model/              ← JSON Data + Formatter
│   └── i18n/               ← DE + EN
├── content/                ← Source data for static page generation
├── assets/                 ← site.css, scripts (incl. the profile match), fonts, images, demo clips
├── legal/                  ← Impressum, Datenschutz
├── docs/                   ← PRD, Session Log, Workpackages
├── sitemap.xml
└── robots.txt
```


## Design Decisions

**SAPUI5 instead of React/Astro/Next.js** — The site targets SAP hiring managers and project leads. Showing SAPUI5 proficiency through the site itself is more convincing than a React page that claims SAPUI5 expertise. The framework choice _is_ the portfolio.

**JavaScript instead of TypeScript** — Deliberate trade-off. TypeScript adds tooling complexity without changing the showcase value for a project of this size. The strict MVC separation and linter discipline provide the structural guarantees that TypeScript would add.

**Hybrid architecture** — Single-page applications are invisible to search engines without SSR. Rather than adding a rendering layer, the site uses static HTML landing pages for SEO and fast initial load, with the SAPUI5 app handling the interactive portfolio section.

**Strict MVC enforcement** — All data lives in JSON models declared in `manifest.json`. All UI is defined in XML views and fragments. Controllers handle events and navigation only. Formatters are pure functions. No exceptions.


## AI-Assisted Development Workflow

```
PRD (997 lines)
  → Project Planner Agent → 21 Workpackages in 6 Waves
    → SAP Frontend Developer Agent    ← Views, Controllers, Fragments
    → SAP Modern Fullstack Developer  ← Component.js, manifest.json, Routing
    → QA: Code Review Agent           ← 3 major findings → fixed
    → QA: Accessibility Auditor       ← WCAG 2.1 AA, 7 fixes
    → QA: E2E Test Agent              ← 11 tests across all pages
  → UI5 Linter validates every commit
  → Deploy via SFTP to IONOS
```

**MCP Server integration:**
- `@ui5/mcp-server` — UI5 linting, guidelines enforcement, API reference, manifest validation
- `@sap-ux/fiori-mcp-server` — Fiori documentation search, functionality lookup


## Quality Gates

| Check | Target | Status |
|-------|--------|--------|
| UI5 Linter | 0 errors, 0 warnings | Enforced |
| Accessibility | WCAG 2.1 AA | Audited |
| Landing Page Performance | Lighthouse >= 98 | Measured |
| Internationalization | Complete DE + EN | Verified |
| MVC Compliance | No violations | Reviewed |
| Code Quality | No deprecated APIs, no AI slop | Linted |


## Running from a Clone

The real `config.json` and `content/*.json` files hold personal data (name, email,
contact links) and are intentionally gitignored. The repo ships sanitized
`*.example.json` files instead, so a fresh clone still runs. Copy them once and
fill in your own data:

```bash
cp app/webapp/model/config.example.json app/webapp/model/config.json
cp content/landing-de.example.json     content/landing-de.json
cp content/landing-en.example.json     content/landing-en.json
cp content/casestudy-de.example.json   content/casestudy-de.json
cp content/casestudy-en.example.json   content/casestudy-en.json
cp content/casestudy-driftgate-de.example.json   content/casestudy-driftgate-de.json
cp content/casestudy-driftgate-en.example.json   content/casestudy-driftgate-en.json
cp content/casestudy-checkedtwice-de.example.json   content/casestudy-checkedtwice-de.json
cp content/casestudy-checkedtwice-en.example.json   content/casestudy-checkedtwice-en.json
cp content/demo-de.example.json        content/demo-de.json
cp content/demo-en.example.json        content/demo-en.json
```

The demo page (`/de/demo/`) starts applications that live under `/demo/<name>/`. Those are static
bundles built outside this repository; without them the page builds, but its start buttons lead nowhere.

The SAPUI5 app reads `app/webapp/model/config.json` directly. The static landing
and case-study pages are generated from `content/*.json` via:

```bash
node app/scripts/build-html.js
```

`build-html.js` fails fast with a clear message if any of these files are missing,
pointing you to the matching `.example.json` to copy.


## Local Development

```bash
cd app
npm install
npx ui5 serve -o index.html
```

The dev server starts with livereload. The SAPUI5 framework loads from SAP CDN — no local UI5 installation required.


## Production Build

```bash
./build-deploy.sh           # full bundle: lint gate → static pages → ui5 build → dist/deploy/
./build-deploy.sh --serve   # same, then preview on http://localhost:8090/
```

Runs the ui5lint quality gate, regenerates the static pages from templates, builds the UI5 app (preload bundle + cachebuster), and assembles the complete upload-ready site in `dist/deploy/`.

To build only the UI5 app: `cd app && npm run build` (output in `dist/app/`).

## Deployment (IONOS)

```bash
./deploy-ionos.sh --dry-run   # preview what would be uploaded
./deploy-ionos.sh             # confirm → incremental SFTP upload → live-site verification
./deploy-ionos.sh --build     # rebuild everything first, then deploy
```

Credentials live in `.env` (gitignored — see `.env.example`). The script normalizes file permissions to 644/755 before upload (600 JSONs once caused 403s), only transfers changed files (lftp mirror), and verifies the live site afterwards (landing page, app bootstrap, JSON model readability, security headers). `--delete` additionally removes remote files that no longer exist locally.


## Project Data

The SAPUI5 app renders its content from JSON models — no backend, no API calls:

- `projects.json` — SAP project references with bilingual descriptions
- `skills.json` — Technical skills by category with experience levels
- `toolkit.json` — Developer tools built by the author
- `config.json` — Application configuration
- `casestudy.json` — Case study chapters with stats and images


## Documentation

- [PRD](docs/PRD.md) — Product Requirements Document (v2.1, 997 lines)
- [Session Log](docs/SESSION-LOG-2026-03-25.md) — Complete build session documentation
- [Workpackages](docs/WORKPACKAGES.md) — All 21 work packages with agent assignments
- [CLAUDE.md](CLAUDE.md) — AI agent rules and project conventions


## License

MIT


## Author

Carsten Bansemir — [bansemir.net](https://bansemir.net) · [LinkedIn](https://linkedin.com/in/carsten-bansemir) · [GitHub](https://github.com/bansemir)
