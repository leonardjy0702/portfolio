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
        if (next === "dark") {
            root.classList.add("dark");
            root.classList.remove("light");
        } else {
            root.classList.remove("dark");
            root.classList.add("light");
        }
        try {
            localStorage.setItem("theme", next);
            localStorage.setItem("theme_v2", next);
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

    var initialTheme = "dark";
    try {
        if (localStorage.getItem("theme_v2") === null) {
            localStorage.setItem("theme", "dark");
            localStorage.setItem("theme_v2", "dark");
        }
        initialTheme = localStorage.getItem("theme") || (root.getAttribute("data-theme") === "light" ? "light" : "dark");
    } catch (e) {
        initialTheme = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    }

    applyTheme(initialTheme);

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
