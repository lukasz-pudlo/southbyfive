// Keeps a results table's column titles in view while the page scrolls.
//
// With scrollX, DataTables splits a table in two: a strip that holds the titles
// and a body that scrolls sideways alone. The stylesheet sticks the strip to the
// top of the window. That only works once the .table-responsive wrapper around
// the table stops being a scroll container, so its job (a region the keyboard
// can scroll) moves to the body here.
window.sx5PinTableHead = function (api) {
    var container = api.table().container();
    var head = container.querySelector('.dataTables_scrollHead');
    var body = container.querySelector('.dataTables_scrollBody');
    if (!head || !body) { return; }

    var wrapper = container.closest('.table-responsive');
    if (wrapper) {
        body.setAttribute('tabindex', '0');
        body.setAttribute('role', 'region');
        body.setAttribute('aria-label', wrapper.getAttribute('aria-label') || 'Table');
        wrapper.classList.remove('table-responsive');
        if (!wrapper.classList.length) { wrapper.removeAttribute('class'); }
        ['tabindex', 'role', 'aria-label'].forEach(function (name) { wrapper.removeAttribute(name); });
    }

    // The strip's table is a copy of the real one, name and all. One name is enough.
    var headTable = head.querySelector('table');
    if (headTable) { headTable.removeAttribute('aria-label'); }

    // Focus and in-page links stop below the strip, not under it. The titles
    // wrap on a narrow screen, so its height is measured, not assumed.
    function measure() {
        document.documentElement.style.setProperty('--sx5-pinned', head.offsetHeight + 'px');
    }
    measure();
    if (window.ResizeObserver) { new ResizeObserver(measure).observe(head); }

    // The columns were measured in the fallback font if Montserrat was late.
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { api.columns.adjust(); });
    }
};
