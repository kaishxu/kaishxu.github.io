(function () {
    const root = document.documentElement;
    const systemTheme = window.matchMedia?.('(prefers-color-scheme: dark)');
    let choice = readTheme();

    function readTheme(fallback = null) {
        try {
            const saved = sessionStorage.getItem('theme');
            return saved === 'dark' || saved === 'light' ? saved : null;
        } catch {
            return fallback;
        }
    }

    function render() {
        const dark = choice === 'dark' || (choice === null && systemTheme?.matches);
        if (dark) {
            root.setAttribute('data-theme', 'dark');
        } else {
            root.removeAttribute('data-theme');
        }

        const button = document.querySelector('[data-theme-toggle]');
        if (button) {
            const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
            button.setAttribute('aria-label', label);
            button.title = label;
        }
    }

    // Apply the theme in the head before the body is painted.
    root.classList.add('js');
    render();

    document.addEventListener('DOMContentLoaded', render, { once: true });
    document.addEventListener('click', function (event) {
        if (!event.target.closest?.('[data-theme-toggle]')) return;

        choice = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        render();
        try {
            sessionStorage.setItem('theme', choice);
        } catch {
            // The current page can still be toggled if storage is unavailable.
        }
    });

    function followSystem() {
        if (choice === null) render();
    }

    if (systemTheme?.addEventListener) {
        systemTheme.addEventListener('change', followSystem);
    } else if (systemTheme?.addListener) {
        systemTheme.addListener(followSystem);
    }

    window.addEventListener('pageshow', function (event) {
        if (event.persisted) {
            choice = readTheme(choice);
            render();
        }
    });
})();
