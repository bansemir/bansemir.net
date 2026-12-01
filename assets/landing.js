// Seitenverhalten der statischen Seiten: Theme, Demo-Clips, Navigation,
// Toolkit-Umschaltung und die Aktionsleiste am Phone.
(function () {
    var root = document.documentElement;

    // Demo-Clips und Vorschaubilder gibt es je Sprache hell und dunkel.
    var DEMO_PATH = "../assets/toolkit-demo/";
    var thumbs = Array.prototype.slice.call(document.querySelectorAll(".kit-thumb[data-clip]"));
    var videos = Array.prototype.slice.call(document.querySelectorAll(".demo-video[data-clip]"));

    function syncDemoTheme(theme) {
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

    var theme = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    syncDemoTheme(theme);

    var toggle = document.getElementById("themeToggle");
    if (toggle) {
        toggle.addEventListener("click", function () {
            theme = theme === "dark" ? "light" : "dark";
            root.setAttribute("data-theme", theme);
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

// Schiene: markiert den Abschnitt, der gerade im Blickfeld liegt.
(function () {
    var links = Array.prototype.slice.call(document.querySelectorAll('#railNav a[href^="#"]'));
    if (!links.length || !("IntersectionObserver" in window)) {
        return;
    }
    var byId = {};
    links.forEach(function (link) { byId[link.getAttribute("href").slice(1)] = link; });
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
    Object.keys(byId).forEach(function (id) {
        var section = document.getElementById(id);
        if (section) {
            observer.observe(section);
        }
    });
})();

// Toolkit: Liste links waehlt die Anwendung, die rechts im Detail erscheint.
// Ohne JavaScript stehen alle Anwendungen untereinander.
(function () {
    var list = document.querySelector(".kit-list");
    if (!list) {
        return;
    }
    var tabs = Array.prototype.slice.call(list.querySelectorAll(".kit-tab"));
    var panels = tabs.map(function (tab) { return document.getElementById(tab.getAttribute("data-panel")); });
    if (panels.some(function (panel) { return !panel; })) {
        return;
    }
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-orientation", "vertical");

    function select(index, focus) {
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
        panels[index].classList.remove("enter");
        void panels[index].offsetWidth;
        panels[index].classList.add("enter");
        if (focus) {
            tabs[index].focus();
        }
    }
    var narrow = window.matchMedia("(max-width:56rem)");

    tabs.forEach(function (tab, i) {
        tab.parentNode.setAttribute("role", "presentation");
        tab.setAttribute("role", "tab");
        tab.id = tab.id || "kit-tab-" + i;
        tab.setAttribute("aria-controls", panels[i].id);
        panels[i].setAttribute("role", "tabpanel");
        panels[i].setAttribute("tabindex", "0");
        tab.addEventListener("click", function (event) {
            event.preventDefault();
            select(i, false);
            // Am Phone steht das Detail unter der Liste: dorthin springen.
            if (narrow.matches) {
                panels[i].scrollIntoView({ block: "start" });
            }
        });
        tab.addEventListener("keydown", function (event) {
            var next = null;
            if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                next = (i + 1) % tabs.length;
            } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                next = (i - 1 + tabs.length) % tabs.length;
            } else if (event.key === "Home") {
                next = 0;
            } else if (event.key === "End") {
                next = tabs.length - 1;
            }
            if (next !== null) {
                event.preventDefault();
                select(next, true);
            }
        });
    });
    select(0, false);
    panels[0].classList.remove("enter");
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

// Phone: Sobald der Statusblock weggescrollt ist, erscheint unten die
// Aktionsleiste mit dem Termin-Button.
(function () {
    var anchor = document.getElementById("statusBlock") || document.querySelector(".read-head");
    if (!anchor || !document.querySelector(".action-bar") || !("IntersectionObserver" in window)) {
        return;
    }
    new IntersectionObserver(function (entries) {
        var entry = entries[0];
        var passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        document.documentElement.classList.toggle("bar-visible", passed);
    }).observe(anchor);
})();
