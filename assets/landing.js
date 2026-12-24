// Seitenverhalten der statischen Seiten: Theme, Demo-Medien, alte Anker,
// Werkzeugwand auf der Toolkit-Seite, Inhaltsverzeichnis und Aktionsleiste.
(function () {
    var root = document.documentElement;

    // Vorschaubilder und Demo-Clips gibt es je Sprache hell und dunkel.
    var DEMO_PATH = "/assets/toolkit-demo/";
    var thumbs = Array.prototype.slice.call(document.querySelectorAll("img[data-clip]"));
    var videos = Array.prototype.slice.call(document.querySelectorAll("video[data-clip]"));

    var themed = Array.prototype.slice.call(document.querySelectorAll("img[data-themed]"));

    function syncDemoTheme(theme) {
        themed.forEach(function (img) {
            var src = img.getAttribute("data-themed") + "-" + theme + ".webp";
            if (img.getAttribute("src") !== src) {
                img.setAttribute("src", src);
            }
        });
        thumbs.forEach(function (img) {
            var src = DEMO_PATH + img.getAttribute("data-clip") + "-" + theme + "-640.webp";
            if (img.getAttribute("src") !== src) {
                img.setAttribute("src", src);
            }
        });
        videos.forEach(function (video) {
            var base = DEMO_PATH + video.getAttribute("data-clip") + "-" + theme;
            if (video.getAttribute("src") === base + ".mp4") {
                return;
            }
            var wasPlaying = !video.paused;
            var position = video.currentTime;
            video.setAttribute(video.hasAttribute("poster") ? "poster" : "data-poster", base + ".webp");
            video.setAttribute("src", base + ".mp4");
            if (!wasPlaying && position === 0) {
                return;
            }
            video.load();
            var restore = function () {
                video.removeEventListener("loadedmetadata", restore);
                if (position > 0 && position < video.duration) {
                    video.currentTime = position;
                }
                if (wasPlaying) {
                    video.play().catch(function () {});
                }
            };
            video.addEventListener("loadedmetadata", restore);
        });
    }

    var theme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    syncDemoTheme(theme);

    var toggle = document.getElementById("themeToggle");
    if (toggle) {
        toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
        toggle.addEventListener("click", function () {
            theme = theme === "dark" ? "light" : "dark";
            root.setAttribute("data-theme", theme);
            toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
            syncDemoTheme(theme);
            try {
                localStorage.setItem("bansemir.theme", theme);
            } catch (e) {
                // Ohne Speicher gilt die Wahl nur fuer diesen Seitenaufruf.
            }
        });
    }

    try {
        localStorage.setItem("bansemir.lang", root.lang || "de");
        var langLink = document.querySelector(".lang-switch a");
        if (langLink) {
            langLink.addEventListener("click", function () {
                localStorage.setItem("bansemir.lang", langLink.hreflang);
            });
        }
    } catch (e) {
        // Sprache wird dann nicht gemerkt; die Seite funktioniert trotzdem.
    }
})();

// Untermenues im Stationsschild: Es ist hoechstens eines offen. Ein Klick daneben,
// Escape oder das Verlassen mit der Tabulatortaste schliesst es.
(function () {
    var groups = Array.prototype.slice.call(document.querySelectorAll(".nav-group"));

    function closeExcept(target) {
        groups.forEach(function (group) {
            if (group.open && !(target && group.contains(target))) {
                group.open = false;
            }
        });
    }

    document.addEventListener("click", function (event) { closeExcept(event.target); });
    document.addEventListener("focusin", function (event) { closeExcept(event.target); });
    document.addEventListener("keydown", function (event) {
        if (event.key !== "Escape") {
            return;
        }
        groups.forEach(function (group) {
            if (group.open && group.contains(document.activeElement)) {
                group.querySelector("summary").focus();
            }
        });
        closeExcept(null);
    });
    // Beim Zurueckblaettern zeigt der Browser die Seite so, wie sie verlassen wurde.
    window.addEventListener("pageshow", function () { closeExcept(null); });
})();

// Der Profil-Abgleich lag frueher auf der Startseite. Links wie /de/#abgleich
// oder /de/#beispiel fuehren jetzt auf die Profilseite.
(function () {
    if (!document.body.classList.contains("page-start")) {
        return;
    }
    var moved = ["#abgleich", "#beispiel", "#example", "#steckbrief"];
    var profileLink = document.querySelector('.sign-nav a[data-nav="profile"]');
    if (profileLink && moved.indexOf(location.hash) >= 0) {
        location.replace(profileLink.getAttribute("href") + (location.hash === "#steckbrief" ? "" : location.hash));
    }
})();

// Toolkit-Seite: Ein Werkzeug von der Wand nehmen. Sein Platz zeigt dann nur
// noch den Schatten, die Werkbank daneben zeigt die Anwendung. Ohne
// JavaScript stehen alle Anwendungen untereinander.
(function () {
    var wall = document.querySelector(".wall-kit");
    if (!wall) {
        return;
    }
    var tabs = Array.prototype.slice.call(wall.querySelectorAll(".tool"));
    var panels = tabs.map(function (tab) { return document.getElementById(tab.getAttribute("data-panel")); });
    if (panels.some(function (panel) { return !panel; })) {
        return;
    }
    wall.setAttribute("role", "tablist");
    var narrow = window.matchMedia("(max-width:70rem)");

    function select(index, options) {
        tabs.forEach(function (tab, i) {
            var active = i === index;
            tab.setAttribute("aria-selected", active ? "true" : "false");
            tab.setAttribute("tabindex", active ? "0" : "-1");
            panels[i].hidden = !active;
            var video = panels[i].querySelector("video");
            if (!video) {
                return;
            }
            if (active && video.hasAttribute("data-poster")) {
                video.setAttribute("poster", video.getAttribute("data-poster"));
                video.removeAttribute("data-poster");
            }
            if (!active && !video.paused) {
                video.pause();
            }
        });
        if (options.animate) {
            panels[index].classList.remove("enter");
            void panels[index].offsetWidth;
            panels[index].classList.add("enter");
        }
        if (options.focus) {
            tabs[index].focus();
        }
        if (options.hash && history.replaceState) {
            history.replaceState(null, "", "#" + panels[index].id);
        }
    }

    tabs.forEach(function (tab, i) {
        tab.parentNode.setAttribute("role", "presentation");
        tab.setAttribute("role", "tab");
        tab.id = tab.id || "tool-tab-" + i;
        tab.setAttribute("aria-controls", panels[i].id);
        panels[i].setAttribute("role", "tabpanel");
        panels[i].setAttribute("aria-labelledby", tab.id);
        tab.addEventListener("click", function (event) {
            event.preventDefault();
            select(i, { animate: true, hash: true });
            // Bei schmaler Breite steht die Werkbank unter der Wand: dorthin springen.
            if (narrow.matches) {
                panels[i].scrollIntoView({ block: "start" });
            }
        });
        tab.addEventListener("keydown", function (event) {
            var next = null;
            if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                next = (i + 1) % tabs.length;
            } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                next = (i - 1 + tabs.length) % tabs.length;
            } else if (event.key === "Home") {
                next = 0;
            } else if (event.key === "End") {
                next = tabs.length - 1;
            }
            if (next !== null) {
                event.preventDefault();
                select(next, { focus: true, animate: true, hash: true });
            }
        });
    });

    var start = 0;
    panels.forEach(function (panel, i) {
        if (location.hash === "#" + panel.id) {
            start = i;
        }
    });
    select(start, {});
})();

// Demo-Videos: Vorschaubild mit eigenem Abspiel-Knopf. Die Bedienelemente des
// Browsers erscheinen erst, wenn das Video laeuft. Ohne JavaScript bleiben sie da.
(function () {
    Array.prototype.forEach.call(document.querySelectorAll(".demo"), function (demo) {
        var video = demo.querySelector("video");
        var button = demo.querySelector(".demo-play");
        if (!video || !button) {
            return;
        }
        video.removeAttribute("controls");
        button.hidden = false;
        button.addEventListener("click", function () {
            button.hidden = true;
            video.setAttribute("controls", "");
            video.play().catch(function () {});
            video.focus();
        });
    });
})();

// Case Study: markiert im Inhaltsverzeichnis das Kapitel im Blickfeld.
(function () {
    var links = Array.prototype.slice.call(document.querySelectorAll('#tocList a[href^="#"]'));
    if (!links.length || !("IntersectionObserver" in window)) {
        return;
    }
    var visible = {};
    function mark() {
        var current = null;
        links.forEach(function (link) {
            var id = link.getAttribute("href").slice(1);
            if (!current && visible[id]) {
                current = id;
            }
        });
        links.forEach(function (link) {
            if (link.getAttribute("href").slice(1) === current) {
                link.setAttribute("aria-current", "true");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
        mark();
    }, { rootMargin: "-20% 0px -55% 0px" });
    links.forEach(function (link) {
        var section = document.getElementById(link.getAttribute("href").slice(1));
        if (section) {
            observer.observe(section);
        }
    });
})();

// Sobald die Hauptaktion weggescrollt ist, erscheint der Termin-Knopf im
// Stationsschild (Desktop) bzw. die Aktionsleiste unten (Phone).
(function () {
    var anchor = document.querySelector("[data-bar-anchor]") || document.querySelector("main h1");
    if (!anchor || !("IntersectionObserver" in window)) {
        return;
    }
    new IntersectionObserver(function (entries) {
        var entry = entries[0];
        var passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        document.documentElement.classList.toggle("bar-visible", passed);
    }).observe(anchor);
})();
