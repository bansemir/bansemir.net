// Setzt das Theme vor dem ersten Rendern. Die Seite ist dunkel zuerst
// (Graphit); "light" gilt nur, wenn jemand es ueber den Schalter gewaehlt hat.
(function () {
    var theme = null;
    try {
        theme = localStorage.getItem("bansemir.theme");
    } catch (e) {
        theme = null;
    }
    document.documentElement.setAttribute("data-theme", theme === "light" ? "light" : "dark");
    document.documentElement.classList.add("js");
})();
