const desktopHover = window.matchMedia('(hover: hover) and (min-width: 768px)').matches;

document.querySelectorAll('.disclosure-toggle').forEach(function (button) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const entry = button.closest('[data-disclosure]');

    function setExpanded(expanded) {
        button.setAttribute('aria-expanded', String(expanded));
        panel.toggleAttribute('inert', !expanded);
    }

    setExpanded(button.hasAttribute('data-open-on-mobile') && !desktopHover);
    button.hidden = false;
    button.disabled = false;

    button.addEventListener('pointerenter', function (event) {
        if (event.pointerType !== 'touch') {
            setExpanded(true);
        }
    });

    entry.addEventListener('pointerleave', function (event) {
        if (event.pointerType !== 'touch') {
            setExpanded(false);
        }
    });

    button.addEventListener('click', function () {
        setExpanded(button.getAttribute('aria-expanded') !== 'true');
    });

    entry.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            setExpanded(false);
        }
    });
});

// Resolve the initial row heights before enabling disclosure animations.
document.documentElement.getBoundingClientRect();
document.documentElement.classList.add('disclosures-ready');

window.addEventListener('load', function () {
    const fragment = window.location.hash.slice(1);
    if (fragment.startsWith('paper-')) {
        document.getElementById(fragment)?.scrollIntoView({ block: 'start' });
    }
}, { once: true });
