// Chapter pages only. The semester picker loads separately on E-Board pages.
(() => {
    const chapter = document.body.dataset.chapterTheme;
    const nav = document.querySelector('.chapter-nav');
    const links = nav.querySelector('.nav-links');
    const chapters = [
        ['wie', 'Women in Engineering', 'wie.jpg'],
        ['pes', 'Power & Energy Society', 'pes.jpg'],
        ['embs', 'Engineering in Medicine & Biology Society', 'embs.jpg'],
        ['hkn', 'Eta Kappa Nu', 'hkn.png']
    ];

    const switcher = document.createElement('details');
    switcher.className = 'chapter-switcher';
    switcher.innerHTML = '<summary>Chapters</summary><ul aria-label="Other chapters">' +
        chapters.filter(([id]) => id !== chapter).map(([id, name, image]) =>
            `<li><a href="../${id}/index.html" data-chapter-palette="${id}">
                <img loading="lazy" src="../../../assets/images/logos/${image}" width="36" height="36" alt="">
                <span><strong>${id.toUpperCase()}</strong>${name}</span>
            </a></li>`
        ).join('') + '</ul>';
    links.querySelector('[data-chapter-switcher]').replaceWith(switcher);

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'chapter-menu-toggle';
    toggle.textContent = chapter.toUpperCase() + ' menu';
    links.id = 'chapter-links';
    toggle.setAttribute('aria-controls', links.id);
    toggle.setAttribute('aria-expanded', 'false');
    links.before(toggle);

    // Keep the rolling labels on desktop. The underlying HTML works without JS.
    for (const link of links.querySelectorAll(':scope > li > a')) {
        const label = link.textContent.trim();
        link.innerHTML = `<span class="pill-nav-label">
            <span class="pill-nav-face">${label}</span>
            <span class="pill-nav-face pill-nav-face-alt" aria-hidden="true">${label}</span>
        </span>`;
    }
    nav.querySelector('.logo').classList.add('pill-nav-logo');
    links.classList.add('pill-nav-list');
    nav.classList.add('pill-nav-shell', 'pill-nav-ready');

    function setOpen(open) {
        toggle.setAttribute('aria-expanded', String(open));
        if (!open) switcher.open = false;
    }

    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        if (switcher.open) {
            switcher.open = false;
            switcher.querySelector('summary').focus();
        } else if (toggle.getAttribute('aria-expanded') === 'true') {
            setOpen(false);
            toggle.focus();
        }
    });

    function dismiss(target) {
        if (!nav.contains(target)) setOpen(false);
        else if (!switcher.contains(target)) switcher.open = false;
    }
    document.addEventListener('click', event => dismiss(event.target));
    nav.addEventListener('focusout', event => {
        if (event.relatedTarget) dismiss(event.relatedTarget);
    });

    // Use the same year, chapter names, and credit as the branch website.
    const footer = document.querySelector('[data-site-footer]');
    fetch('../../../assets/data/footer.json?v=2')
        .then(response => {
            if (!response.ok) throw new Error(response.status);
            return response.json();
        })
        .then(data => {
            const name = document.createElement('p');
            name.textContent = [data.year, data.chapters?.[chapter] || data.primaryText].filter(Boolean).join(' ');
            const credit = document.createElement('p');
            credit.className = 'credit';
            credit.textContent = data.creditText;
            footer.replaceChildren(name, credit);
        })
        .catch(error => console.error('Unable to load chapter footer', error));
})();
