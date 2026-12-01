(function () {
    const navbar = document.querySelector('[data-scroll-navbar]');
    if (!navbar) return;

    const menuToggle = navbar.querySelector('.navbar-toggler');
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

    function updateNavbar() {
        frameQueued = false;
        const y = scrollPosition();
        const travel = y - lastY;
        const menuIsOpen = menuToggle?.getAttribute('aria-expanded') === 'true';

        if (y <= navbar.offsetHeight || menuIsOpen || navbar.querySelector(focusSelector)) {
            navbar.classList.remove('navbar-is-hidden');
            lastY = y;
        } else if (Math.abs(travel) >= minimumTravel) {
            navbar.classList.toggle('navbar-is-hidden', travel > 0);
            lastY = y;
        }
    }

    window.addEventListener('scroll', function () {
        if (frameQueued) return;
        frameQueued = true;
        requestAnimationFrame(updateNavbar);
    }, { passive: true });

    navbar.addEventListener('focusin', showNavbar);
    window.addEventListener('hashchange', showNavbar);
    window.addEventListener('pageshow', showNavbar);
})();
