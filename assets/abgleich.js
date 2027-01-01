// Profil-Abgleich: gleicht eingefuegte Anforderungen gegen die Skill-Matrix und
// die Projekthistorie ab. Aufgebaut wie die Toolkit-Apps: eine Regel-Schicht
// (RULES, FACTS), eine Engine (match) und eine Ausgabe (render). Alles laeuft im
// Browser; die Eingabe wird nirgendwohin gesendet.
(function () {
    "use strict";

    var form = document.getElementById("matchForm");
    var input = document.getElementById("matchInput");
    var out = document.getElementById("matchOut");
    if (!form || !input || !out) {
        return;
    }

    var lang = form.getAttribute("data-lang") === "en" ? "en" : "de";
    function t(key) {
        return form.getAttribute("data-t-" + key) || "";
    }

    // Regel-Schicht. "terms" werden ohne Gross-/Kleinschreibung als ganze Woerter
    // gesucht (ein Leerzeichen darin steht auch fuer einen Bindestrich), "caps" nur
    // exakt in Grossbuchstaben: so zaehlt "PM" in "Erfahrung als PM" nicht als
    // SAP PM und "Rest" nicht als REST.
    // "skill" verweist auf die Skill-Matrix. Eine Regel mit "label" und "products"
    // belegt allein aus der Projekthistorie, ohne Jahre und Stufe.
    var RULES = [
        { id: "S4", skill: "S/4HANA", products: ["S/4HANA"], terms: ["s/4hana", "s4hana", "s/4 hana", "s4/hana", "s/4"], caps: ["S4"] },
        { id: "FIO", skill: "SAP Fiori", products: ["SAP Fiori"], terms: ["fiori"] },
        { id: "UI5", skill: "SAPUI5", products: ["SAPUI5"], terms: ["sapui5", "ui5", "openui5"] },
        { id: "FLP", skill: "Fiori Launchpad", products: ["Fiori Launchpad"], terms: ["launchpad"], caps: ["FLP"] },
        { id: "FE", skill: "Fiori Elements", products: ["Fiori Elements"], terms: ["fiori elements"] },
        { id: "PP", skill: "SAP PP (Production Planning)", products: ["SAP PP"], terms: ["sap pp", "production planning", "produktionsplanung"], caps: ["PP"] },
        { id: "PM", skill: "SAP PM (Plant Maintenance)", products: ["SAP PM"], terms: ["sap pm", "plant maintenance", "instandhaltung"] },
        { id: "WM", skill: "SAP WM (Warehouse Management)", products: ["SAP WM"], terms: ["sap wm", "warehouse management", "lagerverwaltung"], caps: ["WM"] },
        { id: "EWM", skill: "SAP EWM (Extended Warehouse Management)", products: ["SAP EWM"], terms: ["ewm", "extended warehouse management"] },
        { id: "YL", skill: "SAP Yard Logistics", products: ["SAP Yard Logistics"], terms: ["yard logistics", "yard management", "hoflogistik", "yard"], caps: ["YL"] },
        { id: "CC", skill: "SAP Cloud Connector / HANA Cloud", products: ["SAP Cloud Connector", "SAP HANA Cloud"], terms: ["cloud connector", "hana cloud"] },
        { id: "CS", skill: "SAP CS (Customer Service)", products: ["SAP CS"], terms: ["sap cs", "customer service", "kundenservice"], caps: ["CS"] },
        { id: "ABAP", skill: "ABAP / ABAP OO", products: ["ABAP", "SAP ABAP"], terms: ["abap", "abap oo", "abap objects"] },
        { id: "CDS", skill: "CDS Views", products: ["CDS Views"], terms: ["cds", "core data services"] },
        { id: "BOPF", skill: "BOPF", products: ["BOPF"], terms: ["bopf"] },
        { id: "RAP", skill: "RAP", products: ["RAP"], terms: ["restful abap"], caps: ["RAP"] },
        { id: "ODATA", skill: "OData", products: ["OData", "SAP Gateway"], terms: ["odata", "sap gateway"] },
        { id: "NW", skill: "SAP NetWeaver", products: ["SAP NetWeaver"], terms: ["netweaver"] },
        { id: "ECC", skill: "SAP ECC", products: ["SAP ECC"], terms: ["sap ecc", "erp 6.0", "r/3"], caps: ["ECC"] },
        { id: "FI", skill: "SAP FI", terms: ["sap fi", "financial accounting", "finanzbuchhaltung"], caps: ["FI"] },
        { id: "HCM", skill: "SAP HCM", terms: ["hcm"] },
        { id: "BTP", skill: "SAP BTP", products: ["SAP BTP"], terms: ["btp", "business technology platform"] },
        { id: "HANA", skill: "SAP HANA", terms: ["hana"] },
        { id: "CORE", skill: "Clean Core", terms: ["clean core"] },
        { id: "JOULE", skill: "SAP Joule", products: ["SAP Joule"], terms: ["joule"] },
        { id: "MES", skill: "SAP MII / MES", products: ["SAP MII", "SAP MES", "SAP PCo"], terms: ["mii", "mes", "sap me", "pco", "plant connectivity", "manufacturing execution", "shopfloor", "shop floor", "fertigungsleitsystem"] },
        { id: "DM", skill: "SAP Digital Manufacturing", products: ["SAP Digital Manufacturing"], terms: ["digital manufacturing"] },
        { id: "AI", skill: "AI-assisted Development", products: ["OpenAI Codex", "MCP"], terms: ["künstliche intelligenz", "artificial intelligence", "ai-assisted", "genai", "generative ai", "llm", "ai-enablement", "ki-enablement", "ai enablement", "agentic ai", "agentic", "ai agents", "ki-agenten", "agenten", "agenten-orchestrierung", "agent orchestration", "retrieval augmented generation", "codex"], caps: ["KI", "AI", "RAG", "MCP"] },
        { id: "CLAUDE", skill: "Claude Code", products: ["Claude Code"], terms: ["claude"] },
        { id: "PROMPT", skill: "Prompt Engineering", terms: ["prompt engineering", "prompting"] },
        { id: "PY", skill: "Python", products: ["Python"], terms: ["python"] },
        { id: "FAPI", skill: "FastAPI", products: ["FastAPI"], terms: ["fastapi"] },
        { id: "JAVA", skill: "Java / Java EE", products: ["Java", "Java EE"], terms: ["java ee", "jakarta ee", "j2ee", "java"] },
        { id: "WAS", skill: "WebSphere", products: ["IBM WebSphere Application Server"], terms: ["websphere"] },
        { id: "REST", skill: "Web Services / REST", products: ["REST", "Web Services"], terms: ["rest api", "rest-api", "restful api", "web services", "webservices", "soap"], caps: ["REST"] },
        { id: "IIOT", skill: "IIoT", terms: ["iiot", "iot", "industrie 4.0", "industry 4.0"] },
        { id: "OPS", skill: "DevOps", terms: ["devops", "ci/cd"] },
        { id: "JS", skill: "JavaScript / TypeScript", terms: ["javascript", "typescript"], caps: ["JS", "TS"] },
        { id: "JIRA", skill: "Jira (rollout & configuration)", terms: ["jira"] },
        { id: "CONF", skill: "Confluence (rollout & configuration)", terms: ["confluence"] },
        { id: "AGILE", skill: "Scrum / Kanban", terms: ["scrum", "kanban", "agil", "agile", "agiles", "agilen"] },
        { id: "REQ", skill: "Requirements analysis & client workshops", terms: ["anforderungsanalyse", "requirements engineering", "requirements analysis", "workshop", "workshops", "fachkonzept", "fachkonzepte"] },
        { id: "IDOC", label: "IDoc", products: ["IDoc"], terms: ["idoc", "idocs"] },
        { id: "RFC", label: "RFC", products: ["RFC"], terms: ["rfc", "rfcs", "remote function call", "remote function calls"] },
        { id: "INTF", label: { de: "Schnittstellenentwicklung", en: "Interface development" }, products: ["IDoc", "RFC", "SAP JCo"], terms: ["schnittstelle", "schnittstellen", "schnittstellenentwicklung", "schnittstellenprogrammierung", "schnittstellenentwickler", "interfaces", "interface development", "interface programming"] },
        { id: "XML", label: "XML", products: ["XML"], terms: ["xml"] }
    ];

    // Was das Profil ausdruecklich nicht belegt. Diese Regeln stehen neben den
    // Treffern, damit etwa "ABAP Unit" nicht ueber die ABAP-Regel als belegt gilt.
    // "gap" waehlt den Hinweis; "all" greift, wenn jedes Muster in der Zeile steht.
    var GAPS = [
        { id: "ATC", label: "ABAP Test Cockpit (ATC)", gap: "none", terms: ["abap test cockpit", "abap testcockpit", "test cockpit", "atc"] },
        { id: "AUNIT", label: "ABAP Unit", gap: "none", terms: ["abap unit", "abapunit", "aunit", "abap unit test", "abap unit tests", "abap unittest", "abap unittests", "abap oo unit tests", "unit test in abap", "unit tests in abap", "unit tests für abap", "unit tests for abap", "unittests in abap", "modultests in abap"] },
        { id: "ACLOUD", label: "ABAP Cloud", gap: "gap-client", terms: ["abap cloud", "abap for cloud development", "abap in der cloud", "abap in the cloud", "abap environment", "btp abap environment", "btp abap umgebung", "steampunk", "embedded steampunk"] },
        { id: "CAP", label: "SAP CAP", gap: "none", terms: ["sap cap", "cloud application programming", "cloud application programming model"], caps: ["CAP"] },
        { id: "DRC", label: "SAP Document and Reporting Compliance (DRC)", gap: "none", terms: ["drc", "document and reporting compliance", "document & reporting compliance"] },
        { id: "IS", label: "SAP Integration Suite", gap: "none", terms: ["integration suite", "btp integration suite", "cloud integration", "cloud platform integration", "sap cpi"], caps: ["CPI"] },
        { id: "PIPO", label: "SAP PI/PO", gap: "none", terms: ["pi/po", "sap pi", "sap po", "process integration", "process orchestration"] },
        {
            id: "S4CONV",
            label: { de: "Umstellung auf S/4HANA", en: "Move to S/4HANA" },
            gap: "gap-conversion",
            terms: ["code remediation", "custom code remediation", "custom code migration", "custom code conversion", "custom code adaptation", "custom code anpassung", "codeumstellung", "code umstellung"],
            all: [/(^|[^\p{L}\p{N}])s\/?4(?!\p{N})/iu, /migr|umstell|umstieg|conversion|konvertier|transformation|brownfield/i]
        }
    ];

    // Woerter, die wie ein Regelwort aussehen und keines sind.
    var IGNORED = [
        { id: "-", ignored: true, terms: ["user interface", "user interfaces"] }
    ];

    // Angaben aus dem Steckbrief, die nicht in der Skill-Matrix stehen.
    var FACTS = [
        { id: "LANG-EN", fact: "fact-lang-en", terms: ["englisch", "english"] },
        { id: "LANG-DE", fact: "fact-lang-de", terms: ["deutsch", "german"] },
        { id: "REMOTE", fact: "fact-remote", terms: ["remote", "homeoffice", "home office", "home-office"] },
        { id: "ONSITE", fact: "fact-onsite", terms: ["vor ort", "onsite", "on-site", "on site"] },
        { id: "DACH", fact: "fact-region", terms: ["dach", "deutschland", "österreich", "schweiz", "germany", "austria", "switzerland"] }
    ];

    var BOUNDARY = "[^\\p{L}\\p{N}]";
    function escapeRegExp(text) {
        return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "[\\s-]+");
    }
    function compile(rule) {
        var patterns = [];
        (rule.terms || []).forEach(function (term) {
            patterns.push(new RegExp("(^|" + BOUNDARY + ")(" + escapeRegExp(term) + ")(?=$|" + BOUNDARY + ")", "giu"));
        });
        (rule.caps || []).forEach(function (term) {
            patterns.push(new RegExp("(^|" + BOUNDARY + ")(" + escapeRegExp(term) + ")(?=$|" + BOUNDARY + ")", "gu"));
        });
        rule.patterns = patterns;
        return rule;
    }
    RULES.forEach(compile);
    FACTS.forEach(compile);
    GAPS.forEach(compile);
    IGNORED.forEach(compile);
    var ALL_RULES = RULES.concat(FACTS, GAPS);

    // ---- Engine ----
    function splitRequirements(text) {
        var parts = text.split(/\r?\n|;|•/);
        if (parts.length === 1 && text.length > 120) {
            parts = text.split(/,|\.\s/);
        }
        return parts
            .map(function (part) { return part.replace(/^[\s\-–*·\d.)]+/, "").trim(); })
            .filter(function (part) { return part.length > 1; })
            .slice(0, 30);
    }

    function findHits(line) {
        var hits = [];
        ALL_RULES.concat(IGNORED).forEach(function (rule) {
            rule.patterns.forEach(function (pattern) {
                pattern.lastIndex = 0;
                var m;
                while ((m = pattern.exec(line)) !== null) {
                    var start = m.index + m[1].length;
                    hits.push({ rule: rule, start: start, end: start + m[2].length });
                    if (m[0].length === 0) {
                        pattern.lastIndex += 1;
                    }
                }
            });
        });
        // Laengere Treffer gewinnen: "Fiori Elements" schluckt "Fiori",
        // "HANA Cloud" schluckt "HANA".
        hits.sort(function (a, b) { return (b.end - b.start) - (a.end - a.start); });
        var accepted = [];
        hits.forEach(function (hit) {
            var covered = accepted.some(function (other) {
                return hit.start >= other.start && hit.end <= other.end;
            });
            if (!covered) {
                accepted.push(hit);
            }
        });
        var seen = {};
        return accepted
            .sort(function (a, b) { return a.start - b.start; })
            .map(function (hit) { return hit.rule; })
            .concat(GAPS.filter(function (rule) {
                return rule.all && rule.all.every(function (pattern) { return pattern.test(line); });
            }))
            .filter(function (rule) {
                if (rule.ignored || seen[rule.id]) {
                    return false;
                }
                seen[rule.id] = true;
                return true;
            });
    }

    function match(text, data) {
        return splitRequirements(text).map(function (line) {
            var rules = findHits(line);
            var evidence = rules.map(function (rule) {
                if (rule.fact) {
                    return { rule: rule, fact: t(rule.fact), strong: true };
                }
                if (rule.gap) {
                    return { rule: rule, gap: t(rule.gap) };
                }
                if (rule.label) {
                    return projectsOf(rule, [], data).length ? { rule: rule, strong: true } : null;
                }
                var skill = data.skills[rule.skill];
                if (!skill) {
                    return null;
                }
                return { rule: rule, skill: skill, strong: skill.level !== "basics" };
            }).filter(Boolean);
            var state = "none";
            if (evidence.some(function (e) { return e.strong; })) {
                state = evidence.some(function (e) { return e.gap; }) ? "part" : "hit";
            } else if (evidence.some(function (e) { return !e.gap; })) {
                state = "basic";
            }
            return { line: line, state: state, evidence: evidence };
        });
    }

    // Nachweise: Projekte aus der Skill-Matrix plus Projekte, in denen das
    // Produkt laut Projekthistorie eingesetzt wurde.
    function projectsOf(rule, known, data) {
        var ids = known.filter(function (id) { return data.projects[id]; });
        (rule.products || []).forEach(function (product) {
            Object.keys(data.projects).forEach(function (id) {
                if (ids.indexOf(id) < 0 && (data.projects[id].products || []).indexOf(product) >= 0) {
                    ids.push(id);
                }
            });
        });
        return ids.sort(function (a, b) { return data.projects[a].sortOrder - data.projects[b].sortOrder; });
    }

    // ---- Daten ----
    var dataPromise = null;
    function loadData() {
        if (!dataPromise) {
            dataPromise = Promise.all([
                fetch("/app/model/skills.json").then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.json(); }),
                fetch("/app/model/projects.json").then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.json(); })
            ]).then(function (res) {
                var skills = {};
                res[0].categories.forEach(function (category) {
                    category.skills.forEach(function (skill) { skills[skill.name] = skill; });
                });
                var projects = {};
                res[1].projects.forEach(function (project) { projects[project.id] = project; });
                return { skills: skills, projects: projects };
            });
            dataPromise.catch(function () { dataPromise = null; });
        }
        return dataPromise;
    }

    // ---- Ausgabe ----
    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) {
            node.className = className;
        }
        if (text !== undefined) {
            node.textContent = text;
        }
        return node;
    }
    function lamp(state) {
        if (state === "hit") {
            return el("span", "lamp");
        }
        if (state === "basic" || state === "part") {
            return el("span", "lamp lamp-ring");
        }
        return el("span", "lamp-off");
    }
    function localized(value) {
        if (value && typeof value === "object") {
            return value[lang] || value.de || "";
        }
        return value || "";
    }

    function describeSkill(entry, data, container) {
        var skill = entry.skill;
        container.appendChild(el("b", "", skill.name));
        var meter = el("span", "meter meter--" + skill.level);
        meter.setAttribute("aria-hidden", "true");
        container.appendChild(meter);
        var parts = [t("level-" + skill.level)];
        if (skill.years) {
            parts.push(t(skill.years === 1 ? "year" : "years").replace("{n}", skill.years));
        }
        container.appendChild(document.createTextNode(parts.join(" · ")));
        // Bei Grundkenntnissen keine Projektliste: sie wuerde eine Projektreferenz
        // nahelegen, die es nicht gibt (etwa bei SAP Digital Manufacturing).
        if (skill.level === "basics") {
            return;
        }
        describeProjects(projectsOf(entry.rule, skill.projects || [], data), data, container);
    }

    function describeProjects(ids, data, container) {
        if (ids.length) {
            container.appendChild(document.createTextNode(" · " + t("projects") + ": "));
            ids.slice(0, 3).forEach(function (id, index) {
                var project = data.projects[id];
                if (index > 0) {
                    container.appendChild(document.createTextNode(", "));
                }
                var link = el("a", "", localized(project.client) + " (" + localized(project.period) + ")");
                link.href = "/app/#/project/" + encodeURIComponent(id);
                container.appendChild(link);
            });
            if (ids.length > 3) {
                container.appendChild(document.createTextNode(" +" + (ids.length - 3)));
            }
        }
    }

    function render(results, data) {
        out.textContent = "";
        if (!results.length) {
            return;
        }
        var hits = results.filter(function (r) { return r.state === "hit"; }).length;
        var parts = results.filter(function (r) { return r.state === "part"; }).length;
        var summaryState = hits === results.length ? "hit" : (hits + parts > 0 ? "basic" : "none");
        var summary = el("p", "match-summary");
        summary.appendChild(lamp(summaryState));
        summary.appendChild(el("strong", "", t("summary").replace("{hit}", hits).replace("{total}", results.length)
            + (parts ? ", " + t("summary-part").replace("{n}", parts) : "")));
        out.appendChild(summary);

        results.forEach(function (result, index) {
            var row = el("div", "match-row enter" + (result.state === "hit" ? " is-hit" : ""));
            row.style.animationDelay = Math.min(index * 45, 400) + "ms";
            row.appendChild(el("p", "match-req", result.line));
            var indicator = lamp(result.state);
            indicator.setAttribute("aria-hidden", "true");
            row.appendChild(indicator);
            var detail = el("div", "match-evidence");
            detail.appendChild(el("span", "sr-only", t(result.state) + ": "));
            if (!result.evidence.length) {
                detail.appendChild(document.createTextNode(t("none")));
            }
            result.evidence.forEach(function (entry, i) {
                var item = el("p");
                if (i > 0) {
                    item.style.marginTop = ".375rem";
                }
                if (entry.fact) {
                    item.appendChild(el("b", "", entry.fact));
                } else if (!entry.skill) {
                    item.appendChild(el("b", "", localized(entry.rule.label)));
                    if (entry.gap) {
                        item.appendChild(document.createTextNode(": " + entry.gap));
                    } else {
                        describeProjects(projectsOf(entry.rule, [], data), data, item);
                    }
                } else {
                    describeSkill(entry, data, item);
                }
                var rule = el("span", "match-rule", t("rule") + " " + entry.rule.id);
                item.appendChild(rule);
                detail.appendChild(item);
            });
            row.appendChild(detail);
            out.appendChild(row);
        });
    }

    function run() {
        var text = input.value;
        if (!text.trim()) {
            out.textContent = "";
            return Promise.resolve();
        }
        return loadData().then(function (data) {
            render(match(text, data), data);
        }, function () {
            out.textContent = "";
            out.appendChild(el("p", "match-summary", t("error")));
        });
    }

    // Das Ergebnis steht unter dem Formular. Liegt es ausserhalb des
    // Bildschirms, rueckt es nach dem Abgleichen in die Mitte.
    function reveal() {
        var summary = out.querySelector(".match-summary");
        if (!summary) {
            return;
        }
        var box = summary.getBoundingClientRect();
        if (box.top < 0 || box.bottom > window.innerHeight - 160) {
            var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            summary.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
        }
    }

    // In Ruhe zeigt das Instrument, dass Regeln und Daten geladen sind, und
    // nennt eine Beispielregel. Geladen wird, sobald der Abschnitt naht.
    function arm() {
        loadData().then(function (data) {
            var meta = document.getElementById("matchMeta");
            if (meta) {
                meta.textContent = "";
                var ready = el("span", "lamp");
                ready.setAttribute("aria-hidden", "true");
                meta.appendChild(ready);
                meta.appendChild(el("span", "", t("armed")
                    .replace("{rules}", ALL_RULES.length)
                    .replace("{skills}", Object.keys(data.skills).length)
                    .replace("{projects}", Object.keys(data.projects).length)));
            }
            var sample = document.getElementById("matchSample");
            if (sample) {
                var rule = RULES[0];
                var open = lang === "de" ? "\u201E" : "\u201C";
                var close = lang === "de" ? "\u201C" : "\u201D";
                var terms = rule.terms.slice(0, 3).map(function (term) { return open + term + close; }).join(", ");
                sample.textContent = t("sample").replace("{id}", rule.id).replace("{terms}", terms).replace("{skill}", rule.skill);
            }
        }, function () {});
    }
    var panel = document.getElementById("abgleich");
    if (panel && "IntersectionObserver" in window) {
        var armObserver = new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting) {
                armObserver.disconnect();
                arm();
            }
        }, { rootMargin: "300px 0px" });
        armObserver.observe(panel);
    } else {
        arm();
    }

    var timer = null;
    input.addEventListener("input", function () {
        window.clearTimeout(timer);
        timer = window.setTimeout(run, 350);
    });
    input.addEventListener("focus", function () {
        loadData().catch(function () {});
    }, { once: true });
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        window.clearTimeout(timer);
        run().then(reveal);
    });
    var exampleButton = document.getElementById("matchExample");
    if (exampleButton) {
        exampleButton.addEventListener("click", function () {
            input.value = form.getAttribute("data-example") || "";
            run();
            input.focus();
        });
    }

    // #beispiel bzw. #example startet den Abgleich mit dem Beispieltext,
    // etwa fuer einen Link "So sieht der Abgleich aus".
    if (location.hash === "#beispiel" || location.hash === "#example") {
        input.value = form.getAttribute("data-example") || "";
        run();
        if (panel) {
            panel.scrollIntoView({ block: "start" });
        }
    }
})();
