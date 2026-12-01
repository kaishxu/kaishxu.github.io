const collapseAbstractsInitially = window.matchMedia('(hover: hover) and (min-width: 768px)').matches;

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
