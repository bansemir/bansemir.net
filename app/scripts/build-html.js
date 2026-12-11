#!/usr/bin/env node
"use strict";

var fs = require("fs");
var path = require("path");

var root = path.join(__dirname, "..", "..");

// Guard: the real config/content files are gitignored. On a fresh clone only the
// *.example.json files exist. Fail early with a clear, actionable message instead
// of an opaque ENOENT, so the showcase actually runs from a clone.
var requiredFiles = [
    path.join("app", "webapp", "model", "config.json"),
    path.join("content", "landing-de.json"),
    path.join("content", "landing-en.json"),
    path.join("content", "casestudy-de.json"),
    path.join("content", "casestudy-en.json")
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
    console.error("  cp content/casestudy-en.example.json content/casestudy-en.json\n");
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
        });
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

function toCamelCase(id) {
    return id.replace(/-([a-z])/g, function (_, letter) {
        return letter.toUpperCase();
    });
}

var toolkitModel = JSON.parse(
    fs.readFileSync(path.join(root, "app", "webapp", "model", "toolkit.json"), "utf8")
);

// Die Landing Page hat neun fest ausgeschriebene App-Bloecke. Kommt im Modell
// eine weitere Anwendung dazu, fiele sie sonst stillschweigend unter den Tisch.
var TOOLKIT_APP_BLOCKS = 9;

function toolkitReplacements(lang) {
    if (toolkitModel.tools.length !== TOOLKIT_APP_BLOCKS) {
        throw new Error("toolkit.json fuehrt " + toolkitModel.tools.length
            + " Anwendungen, die Landing-Templates haben " + TOOLKIT_APP_BLOCKS
            + " Bloecke — Templates anpassen.");
    }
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
        put("app" + i + "Benefit", "toolkit." + key + ".benefit");
        out["{{T.app" + i + "Video}}"] = tool.id + "-" + lang;
    });

    return out;
}

var baseReplacements = {
    "{{EMAIL}}": config.owner.email,
    "{{PHONE}}": config.owner.phone,
    "{{PHONE_TEL}}": config.owner.phone.replace(/\s/g, ""),
    "{{ADDRESS}}": config.owner.location,
    "{{NAME}}": config.owner.name,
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

var templates = [
    { tpl: "de/index.template.html", content: "content/landing-de.json", lang: "de", toolkit: true },
    { tpl: "en/index.template.html", content: "content/landing-en.json", lang: "en", toolkit: true },
    { tpl: "case-study/index.template.html", content: "content/casestudy-de.json", lang: "de" },
    { tpl: "case-study/en/index.template.html", content: "content/casestudy-en.json", lang: "en" },
    { tpl: "legal/impressum.template.html", content: null, lang: "de" },
    { tpl: "legal/datenschutz.template.html", content: null, lang: "de" }
];

templates.forEach(function (entry) {
    var src = path.join(root, entry.tpl);
    var dest = path.join(root, entry.tpl.replace(".template.html", ".html"));
    if (!fs.existsSync(src)) {
        console.warn("Template not found:", entry.tpl);
        return;
    }
    var content = fs.readFileSync(src, "utf8");

    // Base replacements (config data)
    Object.keys(baseReplacements).forEach(function (key) {
        content = content.split(key).join(baseReplacements[key]);
    });

    // Toolkit texts (shared with the SAPUI5 profile via i18n properties)
    if (entry.toolkit) {
        var toolkitTexts = toolkitReplacements(entry.lang);
        Object.keys(toolkitTexts).forEach(function (key) {
            content = content.split(key).join(toolkitTexts[key]);
        });
    }

    // Content replacements (landing page texts)
    if (entry.content) {
        var contentFile = path.join(root, entry.content);
        if (fs.existsSync(contentFile)) {
            var langContent = JSON.parse(fs.readFileSync(contentFile, "utf8"));
            var langReplacements = flattenContent(langContent);
            Object.keys(langReplacements).forEach(function (key) {
                content = content.split(key).join(langReplacements[key]);
            });
        }
    }

    fs.writeFileSync(dest, addImageSizes(content));
    console.log(entry.tpl, "->", path.basename(dest));
});
