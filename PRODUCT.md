# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

1. **Einkauf, Projektleitung, Vermittler (primär).** Beschaffen externe SAP-Berater, etwa für eine S/4HANA-Migration, und haben wenig Zeit. Sie kommen über ein Plattformprofil (GULP, freelancermap, LinkedIn) oder einen weitergeleiteten Link und wollen in rund 30 Sekunden einschätzen, ob jemand passt: Rolle, Schwerpunkt, Verfügbarkeit, Kontaktweg. SAPUI5 müssen sie nicht verstehen. Sie entscheiden über den Kontakt oder leiten an den Fachverantwortlichen weiter.
2. **SAP-Teamleiter (fachliche Prüfung).** Sucht einen Senior Architect, der ABAP und „die moderne Welt“ beherrscht. Prüft in der Tiefe: öffnet die SAPUI5-Profil-App, schaut in den Code (F12, öffentliches Repo), liest die Case Study und die Toolkit-Beschreibungen.
3. **SAP-Entwickler und Community (Reichweite).** Kommen über LinkedIn-Posts, Entwicklerforen, SAP Community oder Vorträge. Nutzen Case Study und Repo als Referenz für AI-gestützte SAPUI5-Entwicklung mit striktem MVC.

## Product Purpose

bansemir.net ist das Freelancer-Profil von Carsten Bansemir, SAP Software Architect, für den DACH-Markt. Die Seite ersetzt das austauschbare Plattformprofil durch eines, das zeigt, *wie* gearbeitet wird, nicht nur *was* gemacht wurde.

Erfolg heißt:

- **Vorrangig: Projektanfragen.** Ein Gespräch über Calendly („Verfügbarkeit prüfen“) oder ein direkter Kontakt für ein Freelance-Projekt.
- **Zusätzlich: Sichtbarkeit.** Die Case Study dient als zitierfähige Referenz für LinkedIn-Posts, Entwicklerforen und Vorträge, die zurück auf die Seite verlinken.

## Positioning

Kein einzelnes Merkmal trägt die Positionierung, sondern die Kombination, und zwar belegt statt behauptet:

- **ABAP, Schnittstellen, S/4HANA (vorn seit 01.01.2027):** ABAP-Eigenentwicklungen und Schnittstellen (IDoc, RFC, OData) rund um S/4HANA prüfen, anpassen und testen. 12+ Jahre SAP, davon 10 Jahre ABAP, dazu Fiori, BTP und MII/MES. Fachlicher Schwerpunkt Produktion (PP, PM), Logistik (WM, eWM, YL) und Service (CS). Kunden u. a. Schwarz IT/Lidl, Zeppelin, ARYZTA, HUK-Coburg.
- **Architektur-Breite:** Seit 2002 in der IT, 20+ Jahre Softwarearchitektur in vier Branchen (Versicherung, Logistik, Lebensmittelproduktion, Bauindustrie), davon 12 Jahre außerhalb der SAP-Welt (Java EE, WebSphere). Diplom-Informatiker mit Schwerpunkt KI (FAU Erlangen-Nürnberg).
- **Eigene AI-Werkzeuge, nachprüfbar:** Das Rulekit für SAP ist regelbasiert und deterministisch, ohne LLM zur Laufzeit. Weder Code noch Fachdaten verlassen die Kundenumgebung. Die KI steckt im Bauen, nicht im Betrieb. Checked Twice ist die Ausnahme: Dort arbeitet ein Sprachmodell, dessen Befunde Belege aus dem Rulekit brauchen; der Stand ist eine Demo mit erfundenen Daten. Und die Website selbst ist eine SAPUI5-App, deren AI-gestützter Build offen dokumentiert ist (öffentliches Repo, Case Study).

- **Schwerpunkt der Website seit 01.01.2027:** ABAP-Eigenentwicklungen und Schnittstellen rund um S/4HANA, dazu AI-Enablement und MII/MES. Angeboten wird die Arbeit, eine abgeschlossene Codeumstellung auf S/4HANA wird nirgends behauptet. Der CV-Master nennt noch die Schwerpunkte von 2026: Migration SAP MII/ME → SAP Digital Manufacturing (Wartungsende 2030; Anker ist die MII/ME/PCo-Praxis, keine DM-Projektreferenz behaupten) und AI-Enablement für SAP-Entwicklungsteams. Die Website führt Digital Manufacturing derzeit nicht als eigenen Schwerpunkt.

Was ein anderer SAP-Freelancer nicht ehrlich kopieren kann: Jede dieser Aussagen lässt sich prüfen. Die App ist inspizierbar, das Repo ist öffentlich, das Toolkit ist testbar.

## Operating Context

- **Einstieg:** Statische Landing Pages `/de/` und `/en/` (Root leitet auf `/de/`). Sie tragen SEO und den 30-Sekunden-Überblick.
- **Vertiefung:** SAPUI5-Profil-App unter `/app/` mit Projekthistorie, Projektdetails, Skill-Matrix, Toolkit-Tabs und Case Study. Die Case Study gibt es zusätzlich als statische Seiten `/case-study/sapui5-profil/` und `/case-study/en/sapui5-profile/`; dazu kommen Case Studies zu Drift Gate (`/case-study/drift-gate/`) und Checked Twice (`/case-study/checked-twice/`), je DE und EN. `/case-study/` leitet auf Drift Gate weiter.
- **Eigene Produkte:** Drift Gate for ABAP (Jira-App, `/drift-gate/`) und Jack T. Vice (KI-Berater für SAP; das OpenClaw-Plugin dahinter heißt Checked Twice, die Adresse bleibt `/checked-twice/`) haben je einen Bereich auf der Startseite, einen Eintrag im Menü unter „Projekte“ und eigene Seiten mit Anleitung, Film und Spezifikationen (EN und DE). Der Quelltext beider ist öffentlich.
- **Kontakt:** Calendly-Terminbuchung, dazu Kontakt- und Social-Links.
- **Toolkit live:** Gehostete Toolkit-Apps im Portal app.bansemir.net, Zugang per Passkey oder Trial-Code.
- **Inhaltspflege:** Projekthistorie, Skills und Toolkit-Kennzahlen werden außerhalb dieses Repos im CV-Master gepflegt und als Patch übernommen. Die Website ist Ausgabe, nicht Quelle dieser Inhalte.
- **Sprache:** Deutsch zuerst (DACH-Markt), Englisch vollständig parallel. Technische Begriffe bleiben englisch.

## Capabilities and Constraints

- **SAPUI5 ist gesetzt.** Die Framework-Wahl ist Teil des Beweises: Die Profil-App bleibt SAPUI5 (1.136 LTS, `sap_horizon` mit Dark Mode), JavaScript, striktes MVC, UI5 Linter mit 0 Befunden. Ein Wechsel auf React, Astro o. Ä. widerspricht der Positionierung.
- **Statisch, ohne Backend.** IONOS-Webhosting, statische Dateien, keine API, keine Datenbank, kein SSR.
- **Strenge CSP.** Keine Inline-Scripts in HTML.
- **Datenschutz.** Nur Plausible-Analytics, keine Cookies, kein Cookie-Banner, kein Google Analytics.
- **Öffentliches Repo.** Getrackte Dateien enthalten keine Zugangsdaten, keine privaten Kontaktdaten und keine lokalen Pfade. Echte Inhalte (`content/*.json`, `config.json`) sind gitignored.
- **Angebot:** Dienstleistung (Freelance-Projekte). Stundensatz 85–105 €/h, je nach Laufzeit und Auslastung: seit 06.08.2026 öffentlich, steht in der SAPUI5-App, die Landing führt ihn derzeit nicht. CV und Beraterprofil auf Anfrage.
- **Zeitabhängige Aussagen:** „Verfügbar ab sofort · Stand <Monat Jahr>“ (ohne Prozentangabe) gilt nur, solange es stimmt; das Datum muss gepflegt werden.
- **Nicht als Erfahrung belegt:** ABAP Test Cockpit (ATC), ABAP Unit, ABAP Cloud (kein Kundenprojekt), CAP, DRC, Integration Suite, PI/PO und eine abgeschlossene Umstellung auf S/4HANA. Der Profil-Abgleich sagt das von sich aus (`GAPS` in `assets/abgleich.js`).
- **Reihenfolge der Toolkit-Apps (seit 01.01.2027):** nach Nachfrage am Markt: ABAP Drift-Audit, Code Review, KI-Testfall-Abnahme, Field-Change-Analyse, Ticket-Bewertung, RAP/Fiori-Generator, Agenten-Zugriffscheck, Joule & BTP-AI Enablement, Joule für RISE, MII → DM. Dieselbe Folge steht in `toolkit.json` (statische Seiten) und in `ToolkitTab.fragment.xml` (App). Die eigenen Werkzeuge stehen überall als Drift Gate, Rulekit, Jack T. Vice.
- **Toolkit-Umfang:** Die Seite zeigt aktuell zehn Toolkit-Apps, zuletzt ergänzt der AI Test Acceptance Check für SAP (`app/webapp/model/toolkit.json`; der CV-Master nennt noch sechs). Drift Gate und Checked Twice sind keine Toolkit-Apps und zählen dort nicht mit. Kennzahlen kommen aus dieser Datei und den i18n-Bundles, nicht aus Freitext.
- **Begriffe:** „Rulekit für SAP“ (deutsche Seiten) bzw. „Rulekit for SAP“ (englische), „Drift Gate for ABAP“, „Jack T. Vice“ (das Projekt, seit 28.12.2026; mit der Lautschrift `[tʃɛkt twaɪs]` an Überschriften) und „Checked Twice“ (nur noch das Plugin dahinter), „Interaktives SAPUI5-Profil“, „Case Study“, „Verfügbarkeit prüfen“, „AI-assisted Development“.
- **Bewusst ausgeklammert:** Blog/Newsletter und ein Clean-Core-Check sind spätere Phasen, nicht Teil des heutigen Produkts.

## Brand Commitments

- Name und Domain: Carsten Bansemir, bansemir.net. Rolle: Software Architect. Leitzeile: „SAP & AI Consulting“ (seit 01.01.2027).
- Tonalität: sachlich und belegt, „Messbare Ergebnisse statt Buzzwords“. Zahlen statt Adjektive, keine Superlative ohne Beleg.
- Portraitfoto vorhanden (`assets/portrait.jpg`, auf der Seite als `assets/portrait-320.webp`).
- Die Profil-App wirkt bewusst wie eine SAP-Anwendung, weil die Zielgruppe aus der SAP-Welt kommt (PRD-Entscheidung).

## Evidence on Hand

- **Projekthistorie:** 11 Projekte mit DE/EN-Beschreibungen (`app/webapp/model/projects.json`).
- **Skill-Matrix** nach Kategorie, mit Jahren, Level und Projektbezug (`app/webapp/model/skills.json`).
- **Toolkit:** 150.000+ Zeilen Code, 300+ Prüfregeln, 17.000+ Tests, 10 SAP-Domänen (`toolkit.json`). Dazu Screenshots je App (`app/webapp/assets/toolkit/`) und ein Demo-Video (`assets/toolkit-demo/`).
- **Case Study des Website-Builds:** 63 Minuten reine Implementierung, 21 Workpackages, 9 AI-Agenten, 13 Screenshots (`assets/case-study/`), DE und EN.
- **Case Studies zu Drift Gate und Checked Twice:** Demofall, Bauweise, Fehler und Grenzen, DE und EN. Checked Twice wurde am 24.12.2026 bei der „OpenClaw Challenge: Round 2“ eingereicht; über ein Ergebnis nichts behaupten.
- **Öffentliches GitHub-Repo** mit Commit-Historie und PRD (`docs/PRD.md`).
- **Kundennamen**, wie im CV genannt: Schwarz IT/Lidl, Zeppelin, ARYZTA, HUK-Coburg.
- **Zertifikat:** Anthropic Academy „Claude Code in Action“ (03/2026, öffentlich verifizierbar).
- **Nicht vorhanden, nicht erfinden:** Testimonials oder Kundenzitate, Kundenlogos, SAP-Zertifikate (DM-Zertifizierung in Vorbereitung), Projektreferenzen für SAP Digital Manufacturing, ein eigenes OG-Bild (1200×630).

## Product Principles

1. **Belegen statt behaupten.** Jede Aussage führt zu etwas Prüfbarem: App, Repo, Toolkit, Case Study, Projekthistorie.
2. **Der 30-Sekunden-Test kommt zuerst.** Wer überfliegt, findet Rolle, Schwerpunkt, Verfügbarkeit und Kontaktweg, ohne SAPUI5 verstehen zu müssen. Die Tiefe für den Teamleiter liegt einen Klick weiter.
3. **Das Medium ist der Beweis.** Die Qualitätsregeln der SAPUI5-App (Guidelines, MVC, 0 Linter-Befunde, Barrierefreiheit) sind Teil der Botschaft, keine Pflichtübung.
4. **Zweisprachig gleichwertig.** Deutsch und Englisch sind vollständige Parallelversionen, keine Übersetzung zweiter Klasse.
5. **Vertrauen durch Zurückhaltung.** Keine Cookies, kein Tracking über Plausible hinaus, keine privaten Daten im öffentlichen Repo. Das spiegelt das Toolkit-Versprechen, dass Daten die Kundenumgebung nicht verlassen.

## Accessibility & Inclusion

- WCAG 2.1 AA für alle Seiten. Lighthouse Accessibility ≥ 98 auf den Landing Pages.
- Statische Seiten: hell zuerst (Tagschicht, Lochwand in RAL 7035), dunkle Nachtschicht per Schalter oder Systemeinstellung, die Wahl wird gespeichert. Die SAPUI5-App folgt weiter `prefers-color-scheme` und ist umschaltbar.
- Skip-Link, Screenreader-Hinweise für externe Links und neue Fenster, `lang` je Sprachversion korrekt.
