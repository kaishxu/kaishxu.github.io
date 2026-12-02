(function () {
    const navbar = document.querySelector('[data-scroll-navbar]');
    if (!navbar) return;

    const menuToggle = navbar.querySelector('.navbar-toggler');
    const menu = document.getElementById(menuToggle.getAttribute('aria-controls'));
    const mobile = window.matchMedia('(max-width: 575.98px)');
    const focusSelector = window.CSS?.supports('selector(:focus-visible)') ? ':focus-visible' : ':focus';
    const page = document.scrollingElement;
    const minimumTravel = 12;
    let lastY = scrollPosition();
    let frameQueued = false;

    function scrollPosition() {
        const bottom = page.scrollHeight - page.clientHeight;
        return Math.max(0, Math.min(window.scrollY, bottom));
    }

    function showNavbar() {
        navbar.classList.remove('navbar-is-hidden');
        lastY = scrollPosition();
    }

    function isMenuOpen() {
        return menuToggle.getAttribute('aria-expanded') === 'true';
    }

    function setMenuOpen(open) {
        menuToggle.setAttribute('aria-expanded', String(open));
        navbar.classList.toggle('navbar-menu-open', open);
        menu.toggleAttribute('inert', mobile.matches && !open);
        if (open) showNavbar();
    }

    function updateNavbar() {
        frameQueued = false;
        const y = scrollPosition();
        const travel = y - lastY;
        if (y <= navbar.offsetHeight || isMenuOpen() || navbar.querySelector(focusSelector)) {
            navbar.classList.remove('navbar-is-hidden');
            lastY = y;
        } else if (Math.abs(travel) >= minimumTravel) {
            navbar.classList.toggle('navbar-is-hidden', travel > 0);
            lastY = y;
        }
    }

    setMenuOpen(false);
    menuToggle.addEventListener('click', function () {
        setMenuOpen(!isMenuOpen());
    });
    menu.addEventListener('click', function (event) {
        if (event.target.closest('a[href]')) setMenuOpen(false);
    });
    document.addEventListener('click', function (event) {
        if (isMenuOpen() && !menu.contains(event.target) && !menuToggle.contains(event.target)) {
            setMenuOpen(false);
        }
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && isMenuOpen()) {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });
    if (mobile.addEventListener) {
        mobile.addEventListener('change', () => setMenuOpen(false));
    } else {
        mobile.addListener(() => setMenuOpen(false));
    }

    window.addEventListener('scroll', function () {
        if (frameQueued) return;
        frameQueued = true;
        requestAnimationFrame(updateNavbar);
    }, { passive: true });

    navbar.addEventListener('focusin', showNavbar);
    window.addEventListener('hashchange', showNavbar);
    window.addEventListener('pageshow', function (event) {
        if (event.persisted) setMenuOpen(false);
        showNavbar();
    });
})();
