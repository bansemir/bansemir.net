// Setzt das Theme vor dem ersten Rendern: die gespeicherte Wahl, sonst die
// Systemeinstellung. Ohne beides gilt die helle Tagschicht.
(function () {
    var theme = null;
    try {
        theme = localStorage.getItem("bansemir.theme");
    } catch (e) {
        theme = null;
    }
    if (theme !== "light" && theme !== "dark") {
        theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.add("js");
})();
