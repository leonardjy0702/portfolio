(function () {
    var root = document.documentElement;

    function button() {
        return document.getElementById("theme-toggle");
    }

    function currentTheme() {
        return root.getAttribute("data-theme") === "light" ? "light" : "dark";
    }

    function applyTheme(theme) {
        var next = theme === "light" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try {
            localStorage.setItem("theme", next);
        } catch (error) {
            /* ignore quota / private-mode errors */
        }

        var toggle = button();
        if (!toggle) return;
        var dark = next === "dark";
        toggle.setAttribute("aria-pressed", dark ? "true" : "false");
        toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
        toggle.setAttribute("title", dark ? "Light mode" : "Dark mode");
    }

    applyTheme(currentTheme());

    document.addEventListener(
        "click",
        function (event) {
            var toggle = event.target.closest ? event.target.closest("#theme-toggle") : null;
            if (!toggle) return;
            event.preventDefault();
            event.stopPropagation();
            applyTheme(currentTheme() === "dark" ? "light" : "dark");
        },
        true
    );
})();
