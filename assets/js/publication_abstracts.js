const collapseAbstractsInitially = window.matchMedia('(hover: hover) and (min-width: 768px)').matches;
const publicationIndex = document.querySelector('.publication-index');

document.querySelectorAll('.publication-abstract-toggle').forEach(function (button) {
    const abstract = document.getElementById(button.getAttribute('aria-controls'));
    const entry = button.closest('.publication-entry');

    function setExpanded(expanded) {
        button.setAttribute('aria-expanded', String(expanded));
        abstract.toggleAttribute('inert', !expanded);
    }

    setExpanded(!collapseAbstractsInitially);
    button.hidden = false;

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

// Resolve the initial row heights before enabling summary animations.
publicationIndex.getBoundingClientRect();
publicationIndex.classList.add('publication-abstracts-ready');

window.addEventListener('load', function () {
    const fragment = window.location.hash.slice(1);
    if (fragment.startsWith('paper-')) {
        document.getElementById(fragment)?.scrollIntoView({ block: 'start' });
    }
}, { once: true });
