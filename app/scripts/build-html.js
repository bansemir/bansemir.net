#!/usr/bin/env node
"use strict";

var fs = require("fs");
var path = require("path");
var crypto = require("crypto");

var root = path.join(__dirname, "..", "..");

// Guard: the real config/content files are gitignored. On a fresh clone only the
// *.example.json files exist. Fail early with a clear, actionable message instead
// of an opaque ENOENT, so the showcase actually runs from a clone.
var requiredFiles = [
    path.join("app", "webapp", "model", "config.json"),
    path.join("content", "landing-de.json"),
    path.join("content", "landing-en.json"),
    path.join("content", "casestudy-de.json"),
    path.join("content", "casestudy-en.json"),
    path.join("content", "casestudy-driftgate-de.json"),
    path.join("content", "casestudy-driftgate-en.json"),
    path.join("content", "casestudy-checkedtwice-de.json"),
    path.join("content", "casestudy-checkedtwice-en.json"),
    path.join("content", "demo-de.json"),
    path.join("content", "demo-en.json")
];
var missing = requiredFiles.filter(function (rel) {
    return !fs.existsSync(path.join(root, rel));
});
if (missing.length > 0) {
    console.error("\nMissing required config/content files:\n");
    missing.forEach(function (rel) {
        var example = rel.replace(/\.json$/, ".example.json");
        console.error("  " + rel + "  (copy from " + example + ")");
    });
    console.error("\nThese files are gitignored. On a fresh clone, copy the");
    console.error("matching *.example.json file to the name above and fill in your");
    console.error("own data, then re-run this script. For example:\n");
    console.error("  cp app/webapp/model/config.example.json app/webapp/model/config.json");
    console.error("  cp content/landing-de.example.json content/landing-de.json");
    console.error("  cp content/landing-en.example.json content/landing-en.json");
    console.error("  cp content/casestudy-de.example.json content/casestudy-de.json");
    console.error("  cp content/casestudy-en.example.json content/casestudy-en.json");
    console.error("  cp content/casestudy-driftgate-de.example.json content/casestudy-driftgate-de.json");
    console.error("  cp content/casestudy-driftgate-en.example.json content/casestudy-driftgate-en.json");
    console.error("  cp content/casestudy-checkedtwice-de.example.json content/casestudy-checkedtwice-de.json");
    console.error("  cp content/casestudy-checkedtwice-en.example.json content/casestudy-checkedtwice-en.json");
    console.error("  cp content/demo-de.example.json content/demo-de.json");
    console.error("  cp content/demo-en.example.json content/demo-en.json\n");
    process.exit(1);
}

var config = JSON.parse(fs.readFileSync(path.join(root, "app", "webapp", "model", "config.json"), "utf8"));

// --- Toolkit-Texte -------------------------------------------------------
// Der Toolkit-Abschnitt der Landing Page zeigt dieselben Texte wie das SAPUI5-
// Profil. Statt sie nach content/landing-*.json zu kopieren, werden sie hier aus
// den i18n-Properties gelesen — eine Quelle, keine Abweichung ueber die Zeit.

// .properties sind ISO-8859-1 mit \uXXXX-Escapes fuer alles jenseits von ASCII.
function readProperties(relPath) {
    var raw = fs.readFileSync(path.join(root, relPath), "latin1");
    var entries = {};
    raw.split(/\r?\n/).forEach(function (line) {
        if (!line || line.charAt(0) === "#") return;
        var sep = line.indexOf("=");
        if (sep < 0) return;
        var value = line.slice(sep + 1).replace(/\\u([0-9a-fA-F]{4})/g, function (_, hex) {
            return String.fromCharCode(parseInt(hex, 16));
        }).replace(/\\n/g, "\n");
        entries[line.slice(0, sep).trim()] = value;
    });
    return entries;
}

// Fuer Felder, die als Text und nicht als Markup gemeint sind. Die
// concept/architecture-Texte tragen bewusst HTML und bleiben unangetastet.
function escapeText(value) {
    return String(value)
        .split("&").join("&amp;")
        .split("<").join("&lt;")
        .split(">").join("&gt;");
}

// Breite und Hoehe einer WebP-Datei aus dem Dateikopf (VP8, VP8L, VP8X).
// Damit bekommen Screenshots width/height und verschieben beim Laden nichts.
function webpSize(file) {
    var buf = fs.readFileSync(file);
    if (buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP") {
        return null;
    }
    var chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8X") {
        return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
    }
    if (chunk === "VP8L") {
        var bits = buf.readUInt32LE(21);
        return { w: 1 + (bits & 0x3FFF), h: 1 + ((bits >> 14) & 0x3FFF) };
    }
    if (chunk === "VP8 ") {
        return { w: buf.readUInt16LE(26) & 0x3FFF, h: buf.readUInt16LE(28) & 0x3FFF };
    }
    return null;
}

function addImageSizes(html) {
    return html.replace(/<img src="\/(assets\/[^"]+\.webp)"(?![^>]*\bwidth=)/g, function (tag, rel) {
        var file = path.join(root, rel);
        var size = fs.existsSync(file) ? webpSize(file) : null;
        return size ? tag + ' width="' + size.w + '" height="' + size.h + '"' : tag;
    });
}

// Stylesheet und Skripte tragen einen Fingerabdruck ihres Inhalts in der Adresse.
// Der Browser haelt sie im Zwischenspeicher (.htaccess), die Seiten nicht: Ohne ihn
// traefe nach einem Deploy das neue HTML auf das alte Stylesheet.
function versioned(rel) {
    var hash = crypto.createHash("sha256").update(fs.readFileSync(path.join(root, rel))).digest("hex");
    return "/" + rel + "?v=" + hash.slice(0, 8);
}

function addAssetVersions(html) {
    return html.replace(/(href|src)="\/(assets\/[a-z-]+\.(?:css|js))"/g, function (_, attribute, rel) {
        return attribute + '="' + versioned(rel) + '"';
    });
}

function toCamelCase(id) {
    return id.replace(/-([a-z])/g, function (_, letter) {
        return letter.toUpperCase();
    });
}

var toolkitModel = JSON.parse(
    fs.readFileSync(path.join(root, "app", "webapp", "model", "toolkit.json"), "utf8")
);

function toolkitReplacements(lang) {
    var i18n = readProperties(path.join("app", "webapp", "i18n",
        lang === "de" ? "i18n_de.properties" : "i18n_en.properties"));
    var out = {};

    function put(placeholder, propertyKey) {
        var value = i18n[propertyKey];
        if (value === undefined) {
            throw new Error("i18n-Schluessel fehlt (" + lang + "): " + propertyKey);
        }
        out["{{T." + placeholder + "}}"] = escapeText(value);
    }

    put("heading", "toolkit.heading");
    put("subline", "toolkit.subline");
    put("motivationTitle", "toolkit.motivation.title");
    put("conceptTitle", "toolkit.concept.title");
    put("architectureTitle", "toolkit.architecture.title");
    put("labelFunction", "toolkit.labelFunction");
    put("labelBenefit", "toolkit.labelBenefit");
    put("result", "toolkit.result");
    out["{{T.appCount}}"] = String(toolkitModel.tools.length);
    put("cta", "toolkit.cta");

    // Diese Bloecke tragen bewusst HTML und werden nicht escaped.
    function putHtml(placeholder, propertyKey) {
        if (i18n[propertyKey] === undefined) {
            throw new Error("i18n-Schluessel fehlt (" + lang + "): " + propertyKey);
        }
        out["{{T." + placeholder + "}}"] = i18n[propertyKey];
    }

    putHtml("introText", "toolkit.intro.text");
    putHtml("motivationText", "toolkit.motivation.text");
    putHtml("conceptText", "toolkit.concept.text");
    putHtml("architectureText", "toolkit.architecture.text");

    ["lines", "rules", "tests", "domains"].forEach(function (name, i) {
        put("stat" + i, "toolkit.stats." + name);
        // Zahl und Bezeichnung getrennt, damit die Landing Page die Zahl
        // hervorheben kann ("100.000+" | "Zeilen Code").
        var stat = i18n["toolkit.stats." + name];
        var cut = stat.indexOf(" ");
        out["{{T.stat" + i + "Value}}"] = escapeText(cut > 0 ? stat.slice(0, cut) : stat);
        out["{{T.stat" + i + "Label}}"] = escapeText(cut > 0 ? stat.slice(cut + 1) : "");
    });

    toolkitModel.tools.forEach(function (tool, i) {
        var key = toCamelCase(tool.id);
        put("app" + i + "Title", "toolkit." + key + ".title");
        put("app" + i + "Description", "toolkit." + key + ".description");
        put("app" + i + "Function", "toolkit." + key + ".function");
        // Ein Absatz (\n\n) wird ein eigenes dd unter derselben Bezeichnung.
        out["{{T.app" + i + "Function}}"] = out["{{T.app" + i + "Function}}"].split("\n\n").join("</dd><dd>");
        put("app" + i + "Benefit", "toolkit." + key + ".benefit");
        put("app" + i + "Question", "toolkit." + key + ".question");
        put("app" + i + "Input", "toolkit." + key + ".input");
        put("app" + i + "Output", "toolkit." + key + ".output");
        // Ergebnisse einzeln, damit die grosse Kachel sie untereinander zeigen kann.
        out["{{T.app" + i + "OutputList}}"] = i18n["toolkit." + key + ".output"].split(" \u00b7 ").map(function (part) {
            return '<span class="use-o">' + escapeText(part) + "</span>";
        }).join(" ");
        out["{{T.app" + i + "Id}}"] = tool.id;
        out["{{T.app" + i + "Video}}"] = tool.id + "-" + lang;
        out["{{T.app" + i + "TitleEnc}}"] = encodeURIComponent(i18n["toolkit." + key + ".title"]);
    });

    return out;
}

function taxSection(owner) {
    var lines = [];
    function add(label, value) {
        var trimmed = typeof value === "string" ? value.trim() : "";
        if (!trimmed) return;
        var text = escapeText(trimmed)
            .split('"').join("&quot;")
            .split("{").join("&#123;"); // Keine Platzhalter bei weiteren Ersetzungen.
        lines.push("  <p>", "    " + label + ": " + text, "  </p>");
    }

    add("Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz", owner.vatId);
    add("Steuernummer", owner.taxNumber);
    if (lines.length) lines.unshift("  <h2>Steuerliche Angaben</h2>");
    return lines.join("\n");
}

var baseReplacements = {
    "{{EMAIL}}": config.owner.email,
    "{{PHONE}}": config.owner.phone,
    "{{PHONE_TEL}}": config.owner.phone.replace(/\s/g, ""),
    "{{ADDRESS}}": config.owner.location,
    "{{NAME}}": config.owner.name,
    "{{TAX_SECTION}}": taxSection(config.owner),
    "{{CALENDLY_URL}}": config.services.calendlyUrl,
    "{{GITHUB_URL}}": config.social.github,
    "{{LINKEDIN_URL}}": config.social.linkedin,
    "{{XING_URL}}": config.social.xing,
    "{{FREELANCERMAP_URL}}": config.social.freelancermap,
    "{{FREELANCE_DE_URL}}": config.social.freelanceDe,
    "{{DOMAIN}}": config.site.domain
};

function flattenContent(obj) {
    var result = {};
    Object.keys(obj).forEach(function (key) {
        var val = obj[key];
        if (Array.isArray(val)) {
            val.forEach(function (item, i) {
                Object.keys(item).forEach(function (subKey) {
                    var capKey = subKey.charAt(0).toUpperCase() + subKey.slice(1);
                    // stats[0].value -> stat0Value, profileCards[0].title -> card0Title
                    var arrayKey = key.replace(/^profile/, "").replace(/s$/, "");
                    arrayKey = arrayKey.charAt(0).toLowerCase() + arrayKey.slice(1);
                    result["{{L." + arrayKey + i + capKey + "}}"] = item[subKey];
                });
            });
        } else {
            result["{{L." + key + "}}"] = String(val);
        }
    });
    return result;
}

// --- Seiten ----------------------------------------------------------------
// Start, Profil und Toolkit sowie die Case Study haben je ein gemeinsames
// Template fuer DE und EN. Sprachabhaengig sind nur Inhalte und URLs.
var PAGES = {
    start: { de: "/de/", en: "/en/" },
    profile: { de: "/de/profil/", en: "/en/profile/" },
    toolkit: { de: "/de/toolkit/", en: "/en/toolkit/" },
    // Demos: die Startseite fuer Anwendungen in Arbeit. Die Demos selbst liegen als fertige Dateien unter /demo/<name>/
    // und entstehen ausserhalb des Repos; ihre Adressen stehen in content/demo-*.json.
    demo: { de: "/de/demo/", en: "/en/demo/" },
    // /case-study/ und /case-study/en/ haben keine eigene Seite: .htaccess leitet
    // sie auf die erste Case Study im Menue weiter (sign.html).
    casestudy: { de: "/case-study/sapui5-profil/", en: "/case-study/en/sapui5-profile/" },
    casestudydriftgate: { de: "/case-study/drift-gate/", en: "/case-study/en/drift-gate/" },
    casestudycheckedtwice: { de: "/case-study/checked-twice/", en: "/case-study/en/checked-twice/" },
    impressum: { de: "/legal/impressum.html" },
    datenschutz: { de: "/legal/datenschutz.html" },
    // Drift Gate for ABAP: Anleitung und Rechtstexte der Jira-App (englisch zuerst,
    // weil Marketplace und Installationslink auf die englischen Seiten zeigen).
    driftgate: { en: "/drift-gate/", de: "/drift-gate/de/" },
    dgprivacy: { en: "/drift-gate/privacy/", de: "/drift-gate/de/datenschutz/" },
    dgterms: { en: "/drift-gate/terms/", de: "/drift-gate/de/nutzungsbedingungen/" },
    dgsamples: { en: "/drift-gate/samples/", de: "/drift-gate/de/" },
    dgpipeline: { en: "/drift-gate/pipeline/", de: "/drift-gate/de/" },
    dgfunctional: { en: "/drift-gate/functional-specification/", de: "/drift-gate/de/funktionale-spezifikation/" },
    dgtechnical: { en: "/drift-gate/technical-specification/", de: "/drift-gate/de/technische-spezifikation/" },
    // Checked Twice: Anleitung und Spezifikationen des OpenClaw-Plugins (englisch zuerst, wie bei Drift Gate).
    checkedtwice: { en: "/checked-twice/", de: "/checked-twice/de/" },
    ctfunctional: { en: "/checked-twice/functional-specification/", de: "/checked-twice/de/funktionale-spezifikation/" },
    cttechnical: { en: "/checked-twice/technical-specification/", de: "/checked-twice/de/technische-spezifikation/" }
};

var templates = [
    { tpl: "templates/start.html", page: "start", lang: "de", out: "de/index.html" },
    { tpl: "templates/start.html", page: "start", lang: "en", out: "en/index.html" },
    { tpl: "templates/profile.html", page: "profile", lang: "de", out: "de/profil/index.html" },
    { tpl: "templates/profile.html", page: "profile", lang: "en", out: "en/profile/index.html" },
    { tpl: "templates/toolkit.html", page: "toolkit", lang: "de", out: "de/toolkit/index.html" },
    { tpl: "templates/toolkit.html", page: "toolkit", lang: "en", out: "en/toolkit/index.html" },
    { tpl: "templates/demo.html", page: "demo", lang: "de", out: "de/demo/index.html", content: "content/demo-de.json" },
    { tpl: "templates/demo.html", page: "demo", lang: "en", out: "en/demo/index.html", content: "content/demo-en.json" },
    { tpl: "templates/case-study.html", page: "casestudy", lang: "de", out: "case-study/sapui5-profil/index.html", content: "content/casestudy-de.json" },
    { tpl: "templates/case-study.html", page: "casestudy", lang: "en", out: "case-study/en/sapui5-profile/index.html", content: "content/casestudy-en.json" },
    { tpl: "templates/case-study-drift-gate.html", page: "casestudydriftgate", lang: "de", out: "case-study/drift-gate/index.html", content: "content/casestudy-driftgate-de.json" },
    { tpl: "templates/case-study-drift-gate.html", page: "casestudydriftgate", lang: "en", out: "case-study/en/drift-gate/index.html", content: "content/casestudy-driftgate-en.json" },
    { tpl: "templates/case-study-checked-twice.html", page: "casestudycheckedtwice", lang: "de", out: "case-study/checked-twice/index.html", content: "content/casestudy-checkedtwice-de.json" },
    { tpl: "templates/case-study-checked-twice.html", page: "casestudycheckedtwice", lang: "en", out: "case-study/en/checked-twice/index.html", content: "content/casestudy-checkedtwice-en.json" },
    { tpl: "legal/impressum.template.html", page: "impressum", lang: "de", out: "legal/impressum.html" },
    { tpl: "legal/datenschutz.template.html", page: "datenschutz", lang: "de", out: "legal/datenschutz.html" },
    { tpl: "drift-gate/index.template.html", page: "driftgate", lang: "en", out: "drift-gate/index.html" },
    { tpl: "drift-gate/privacy/index.template.html", page: "dgprivacy", lang: "en", out: "drift-gate/privacy/index.html" },
    { tpl: "drift-gate/terms/index.template.html", page: "dgterms", lang: "en", out: "drift-gate/terms/index.html" },
    { tpl: "drift-gate/samples/index.template.html", page: "dgsamples", lang: "en", out: "drift-gate/samples/index.html" },
    { tpl: "drift-gate/pipeline/index.template.html", page: "dgpipeline", lang: "en", out: "drift-gate/pipeline/index.html" },
    { tpl: "drift-gate/functional-specification/index.template.html", page: "dgfunctional", lang: "en", out: "drift-gate/functional-specification/index.html" },
    { tpl: "drift-gate/technical-specification/index.template.html", page: "dgtechnical", lang: "en", out: "drift-gate/technical-specification/index.html" },
    { tpl: "drift-gate/de/index.template.html", page: "driftgate", lang: "de", out: "drift-gate/de/index.html" },
    { tpl: "drift-gate/de/datenschutz/index.template.html", page: "dgprivacy", lang: "de", out: "drift-gate/de/datenschutz/index.html" },
    { tpl: "drift-gate/de/nutzungsbedingungen/index.template.html", page: "dgterms", lang: "de", out: "drift-gate/de/nutzungsbedingungen/index.html" },
    { tpl: "drift-gate/de/funktionale-spezifikation/index.template.html", page: "dgfunctional", lang: "de", out: "drift-gate/de/funktionale-spezifikation/index.html" },
    { tpl: "drift-gate/de/technische-spezifikation/index.template.html", page: "dgtechnical", lang: "de", out: "drift-gate/de/technische-spezifikation/index.html" },
    { tpl: "checked-twice/index.template.html", page: "checkedtwice", lang: "en", out: "checked-twice/index.html" },
    { tpl: "checked-twice/de/index.template.html", page: "checkedtwice", lang: "de", out: "checked-twice/de/index.html" },
    { tpl: "checked-twice/functional-specification/index.template.html", page: "ctfunctional", lang: "en", out: "checked-twice/functional-specification/index.html" },
    { tpl: "checked-twice/technical-specification/index.template.html", page: "cttechnical", lang: "en", out: "checked-twice/technical-specification/index.html" },
    { tpl: "checked-twice/de/funktionale-spezifikation/index.template.html", page: "ctfunctional", lang: "de", out: "checked-twice/de/funktionale-spezifikation/index.html" },
    { tpl: "checked-twice/de/technische-spezifikation/index.template.html", page: "cttechnical", lang: "de", out: "checked-twice/de/technische-spezifikation/index.html" }
];

// <!--#include name--> setzt templates/partials/name.html ein, auch verschachtelt.
function resolveIncludes(html) {
    return html.replace(/<!--#include ([a-z-]+)-->/g, function (_, name) {
        return resolveIncludes(fs.readFileSync(path.join(root, "templates", "partials", name + ".html"), "utf8").replace(/\n$/, ""));
    });
}

// Das Icon steht in head.html. Die Vorlagen von Drift Gate und Checked Twice
// entstehen ausserhalb des Repos und bringen noch eine eigene Icon-Zeile mit.
function readTemplate(file, page) {
    var html = fs.readFileSync(file, "utf8").replace(/<link rel="icon"[^>]*>\n/, "");
    return resolveIncludes(PROJECT_LOGOS[page] ? addProjectLogo(html, file, PROJECT_LOGOS[page]) : html);
}

// Zeichen des Projekts (aus sprite.html) neben Titel und Untertitel. Der Build setzt es ein, weil
// zwei der drei Vorlagen ausserhalb des Repos entstehen.
var PROJECT_LOGOS = { toolkit: "rulekit", driftgate: "drift-gate", checkedtwice: "jack-t-vice" };

// Die Seiten eines Projekts tragen dessen Icon im Browser-Tab (assets/project-icons/<projekt>/),
// alle anderen das der Website. Der Fingerabdruck holt ein neues Icon am Zwischenspeicher vorbei.
var PROJECT_PAGES = {
    toolkit: "rulekit",
    driftgate: "drift-gate", dgprivacy: "drift-gate", dgterms: "drift-gate", dgsamples: "drift-gate",
    dgpipeline: "drift-gate", dgfunctional: "drift-gate", dgtechnical: "drift-gate",
    checkedtwice: "jack-t-vice", ctfunctional: "jack-t-vice", cttechnical: "jack-t-vice"
};

function iconReplacements(page) {
    var dir = PROJECT_PAGES[page] ? "assets/project-icons/" + PROJECT_PAGES[page] + "/" : null;
    return {
        "{{ICON.ico}}": versioned(dir ? dir + "favicon.ico" : "favicon.ico"),
        "{{ICON.svg}}": versioned((dir || "assets/") + "favicon.svg"),
        "{{ICON.touch}}": versioned((dir || "") + "apple-touch-icon.png")
    };
}

function addProjectLogo(html, file, name) {
    var title = '<h1 class="kit-title">';
    if (html.split(title).length !== 2) {
        throw new Error(file + ": " + title + " fehlt oder steht mehrfach da, Logo " + name + " nicht eingesetzt");
    }
    var logo = '<svg class="kit-logo" viewBox="0 0 80 90" aria-hidden="true" focusable="false"><use href="#p-' + name + '"/></svg>';
    return html.replace(title, logo + "\n      " + title);
}

// <!--#each tool-->...<!--/each--> wiederholt den Block fuer jede Anwendung
// aus toolkit.json; {{T.app#...}} wird zu {{T.app0...}}, {{T.app1...}} usw.
function expandToolBlocks(html) {
    return html.replace(/<!--#each tool-->([\s\S]*?)<!--\/each-->/g, function (_, block) {
        return toolkitModel.tools.map(function (tool, i) {
            return block.split("{{T.app#").join("{{T.app" + i).split("{{#}}").join(String(i));
        }).join("");
    });
}

function pageReplacements(entry) {
    var alt = entry.lang === "de" ? "en" : "de";
    var out = {
        "{{LANG}}": entry.lang,
        "{{LANG_LABEL}}": entry.lang.toUpperCase(),
        "{{LANG_ALT}}": alt,
        "{{LANG_ALT_LABEL}}": alt.toUpperCase(),
        "{{OG_LOCALE}}": entry.lang === "de" ? "de_DE" : "en_US",
        "{{OG_LOCALE_ALT}}": entry.lang === "de" ? "en_US" : "de_DE",
        "{{URL.self}}": PAGES[entry.page][entry.lang],
        "{{URL.alt}}": PAGES[entry.page][alt] || PAGES.start[alt],
        "{{URL.de}}": PAGES[entry.page].de,
        "{{URL.en}}": PAGES[entry.page].en || PAGES.start.en
    };
    Object.keys(PAGES).forEach(function (page) {
        out["{{URL." + page + "}}"] = PAGES[page][entry.lang] || PAGES[page].de;
    });
    return out;
}

function applyAll(content, replacements) {
    Object.keys(replacements).forEach(function (key) {
        content = content.split(key).join(replacements[key]);
    });
    return content;
}

function readJson(rel) {
    return JSON.parse(fs.readFileSync(path.join(root, rel), "utf8"));
}

templates.forEach(function (entry) {
    var src = path.join(root, entry.tpl);
    var dest = path.join(root, entry.out);
    var content = readTemplate(src, entry.page);
    content = expandToolBlocks(content);

    // Markiert den Navigationspunkt der aktuellen Seite und das Untermenue, in dem er steht.
    content = content.replace(/\{\{CURRENT:([a-z]+)\}\}/g, function (_, page) {
        return page === entry.page ? ' aria-current="page"' : "";
    });
    content = content.replace(/\{\{CURRENT_GROUP:([a-z|]+)\}\}/g, function (_, pages) {
        return pages.split("|").indexOf(entry.page) >= 0 ? ' aria-current="true"' : "";
    });

    content = applyAll(content, pageReplacements(entry));
    content = applyAll(content, iconReplacements(entry.page));
    content = applyAll(content, baseReplacements);

    // Texte: die Landing-Inhalte der Sprache als Grundlage (Navigation, Status,
    // Kontakt), seitenspezifische Inhalte wie die Case Study darueber.
    var texts = readJson("content/landing-" + entry.lang + ".json");
    if (entry.content) {
        var pageTexts = readJson(entry.content);
        Object.keys(pageTexts).forEach(function (key) { texts[key] = pageTexts[key]; });
    }
    content = applyAll(content, flattenContent(texts));

    // Toolkit-Texte nach den Inhalten, damit Inhalte {{T.*}} verwenden koennen.
    content = applyAll(content, toolkitReplacements(entry.lang));
    content = applyAll(content, pageReplacements(entry));

    var leftover = content.match(/\{\{[^}]+\}\}/g);
    if (leftover) {
        throw new Error(entry.out + ": Platzhalter ohne Wert: " + leftover.filter(function (v, i, a) {
            return a.indexOf(v) === i;
        }).join(", "));
    }

    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, addAssetVersions(addImageSizes(content)));
    console.log(entry.tpl, "->", entry.out);
});
