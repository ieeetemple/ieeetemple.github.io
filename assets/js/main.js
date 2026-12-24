/* =====================================================
   Temple IEEE - Main JavaScript
   ===================================================== */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    initSiteFooter();
    initNavigation();
    initPillNavigation();
    initBoardDirectory();
    initDropdowns();
    initAnimations();
    initChapterPalette();
});

/* =====================================================
   Shared Site Footer
   ===================================================== */
async function initSiteFooter() {
    const footer = document.querySelector('[data-site-footer]');
    if (!footer) return;

    footer.setAttribute('aria-busy', 'true');

    try {
        const response = await fetch('/assets/data/footer.json?v=2');
        if (!response.ok) throw new Error('Unable to load footer (' + response.status + ')');

        const data = await response.json();
        if (!data.primaryText || !data.creditText) {
            throw new Error('Footer data is incomplete');
        }

        const primaryText = document.createElement('p');
        const chapter = document.body.dataset.chapterTheme;
        const name = data.chapters?.[chapter] || data.primaryText;
        primaryText.textContent = data.year ? `${data.year} ${name}` : name;

        const creditText = document.createElement('p');
        creditText.className = 'credit';
        creditText.textContent = data.creditText;

        footer.replaceChildren(primaryText, creditText);
    } catch (error) {
        console.error('Unable to load site footer:', error);
    } finally {
        footer.removeAttribute('aria-busy');
    }
}

/* =====================================================
   Chapter Hub Palette
   ===================================================== */
function initChapterPalette() {
    const page = document.querySelector('.chapters-page');
    if (!page) return;

    let active;
    function preview(card) {
        active?.classList.remove('is-previewed');
        active = card;
        active?.classList.add('is-previewed');
        page.dataset.chapterPalette = card?.dataset.palette || 'ieee';
    }

    page.querySelectorAll('[data-chapter-card]').forEach(card => {
        card.addEventListener('pointerenter', event => {
            if (event.pointerType !== 'touch') preview(card);
        });
        card.addEventListener('pointerleave', () => {
            if (active === card) preview(page.querySelector('[data-chapter-card]:focus-visible'));
        });
        card.addEventListener('focus', () => preview(card));
        card.addEventListener('blur', () => {
            if (active === card) preview(page.querySelector('[data-chapter-card]:hover'));
        });
    });
}

/* =====================================================
   Pill Navigation
   Shared-page adaptation of React Bits PillNav.
   ===================================================== */
function initPillNavigation() {
    const nav = document.querySelector('nav');
    const logo = nav?.querySelector('.logo');
    const navLinks = nav?.querySelector('.nav-links');
    if (!nav || !logo || !navLinks) return;

    const chapter = logo.dataset.chapter;
    if (chapter) initChapterHeader(nav, navLinks, chapter);

    nav.classList.add('pill-nav-shell');
    navLinks.classList.add('pill-nav-list');
    logo.classList.add('pill-nav-logo');

    if (!chapter) {
        const icon = document.createElement('img');
        icon.src = '/assets/images/logos/ieee.png';
        icon.alt = '';
        icon.draggable = false;

        const mark = document.createElement('span');
        mark.className = 'pill-nav-mark';
        mark.appendChild(icon);
        logo.replaceChildren(mark);
    }

    navLinks.querySelectorAll(':scope > li > a').forEach(function(link) {
        const labelNode = Array.from(link.childNodes).find(function(node) {
            return node.nodeType === Node.TEXT_NODE && node.textContent.trim();
        });
        if (!labelNode) return;

        const label = labelNode.textContent.trim();
        const stack = document.createElement('span');
        stack.className = 'pill-nav-label';

        const face = document.createElement('span');
        face.className = 'pill-nav-face';
        face.textContent = label;

        const alternateFace = document.createElement('span');
        alternateFace.className = 'pill-nav-face pill-nav-face-alt';
        alternateFace.textContent = label;
        alternateFace.setAttribute('aria-hidden', 'true');

        stack.append(face, alternateFace);
        labelNode.replaceWith(stack);
    });

    requestAnimationFrame(function() {
        nav.classList.add('pill-nav-ready');
    });
}

function initChapterHeader(nav, links, chapter) {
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
                <img src="../../../assets/images/logos/${image}" width="36" height="36" alt="">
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
    document.addEventListener('click', event => {
        if (!switcher.contains(event.target)) switcher.open = false;
        if (!nav.contains(event.target)) setOpen(false);
    });
    switcher.addEventListener('focusout', event => {
        if (event.relatedTarget && !switcher.contains(event.relatedTarget)) switcher.open = false;
    });
    nav.addEventListener('focusout', event => {
        if (event.relatedTarget && !nav.contains(event.relatedTarget)) setOpen(false);
    });
}

// Each board page keeps its own semesters in descending order.
// The visible roster is current. Earlier entries are upcoming, later ones are past.
function initBoardDirectory() {
    const directory = document.querySelector('.board-directory');
    if (!directory) return;

    const rosters = Array.from(directory.querySelectorAll('[data-board-term]'));
    const current = rosters.findIndex(roster => !roster.hidden);
    if (current < 0) return;

    const picker = document.createElement('details');
    picker.className = 'board-picker';
    picker.innerHTML = `
        <summary><span class="board-term"></span><span class="board-status"></span></summary>
        <div class="board-options" role="group" aria-label="Choose a semester"></div>`;
    const trigger = picker.querySelector('summary');
    const options = picker.querySelector('.board-options');
    const buttons = rosters.map((roster, index) => {
        const term = roster.dataset.boardTerm;
        const status = index === current ? 'Current' : index < current ? 'Upcoming' : 'Past E-Board';
        roster.setAttribute('aria-label', term + ' executive board');
        const button = document.createElement('button');
        button.type = 'button';
        const label = document.createElement('span');
        label.textContent = status;
        button.append(term, label);
        button.addEventListener('click', () => {
            selectSemester(index);
            picker.open = false;
            trigger.focus({ preventScroll: true });
        });
        options.append(button);
        return button;
    });

    function selectSemester(index) {
        const term = rosters[index].dataset.boardTerm;
        rosters.forEach((roster, i) => {
            roster.hidden = i !== index;
            buttons[i].setAttribute('aria-pressed', String(i === index));
        });
        picker.querySelector('.board-term').textContent = term;
        picker.querySelector('.board-status').textContent = buttons[index].lastElementChild.textContent;
    }

    selectSemester(current);
    directory.querySelector('.section-header').append(picker);
    picker.addEventListener('keydown', event => {
        if (event.key === 'Escape' && picker.open) {
            picker.open = false;
            trigger.focus();
        }
    });
    // A tap can blur the summary before the option receives its click on iOS.
    // The document click listener handles taps without a new focus target.
    picker.addEventListener('focusout', event => {
        if (event.relatedTarget && !picker.contains(event.relatedTarget)) picker.open = false;
    });
    document.addEventListener('click', event => {
        if (!picker.contains(event.target)) picker.open = false;
    });
}

/* =====================================================
   Navigation
   ===================================================== */
function initNavigation() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            
            // Toggle icon
            const icon = this.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navLinks.contains(e.target) && !mobileToggle.contains(e.target)) {
                navLinks.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }

    // Navbar scroll effect
    const nav = document.querySelector('nav');

    if (nav) {
        const updateNavState = function() {
            nav.classList.toggle('is-scrolled', window.pageYOffset > 24);
        };

        updateNavState();
        window.addEventListener('scroll', updateNavState, { passive: true });
    }
}

/* =====================================================
    Dropdown Navigation
    ===================================================== */
function initDropdowns() {
    const dropdowns = document.querySelectorAll('.nav-dropdown');
    
    if (dropdowns.length === 0) return;
    
    dropdowns.forEach(function(dropdown) {
        const trigger = dropdown.querySelector(':scope > a');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        if (!trigger || !menu) return;
        
        // Only placeholder dropdown triggers open on mobile. Real links navigate.
        trigger.addEventListener('click', function(e) {
            if (window.innerWidth <= 992 && trigger.getAttribute('href') === '#') {
                e.preventDefault();
                dropdown.classList.toggle('open');
            }
        });
        
        // Close dropdown when clicking a menu item
        menu.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                dropdown.classList.remove('open');
                // Also close mobile nav
                const navLinks = document.querySelector('.nav-links');
                if (navLinks) {
                    navLinks.classList.remove('active');
                    const icon = document.querySelector('.mobile-toggle i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            });
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        dropdowns.forEach(function(dropdown) {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('open');
            }
        });
    });
}

/* =====================================================
    Scroll Animations
    ===================================================== */
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optionally stop observing after animation
                // fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(function(el) {
        fadeObserver.observe(el);
    });

    // Staggered animations for cards
    const cardObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry, index) {
            if (entry.isIntersecting) {
                // Add delay based on data attribute or index
                const delay = entry.target.dataset.delay || 0;
                setTimeout(function() {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, delay * 100);
            }
        });
    }, observerOptions);

    // Semester changes should show the roster immediately, including on touch devices.
    const animatedCards = document.querySelectorAll('.card, .card-dark');
    
    animatedCards.forEach(function(card, index) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.5s ease ' + (index % 4) * 0.1 + 's';
        card.dataset.delay = index % 4;
        cardObserver.observe(card);
    });

    // Floating animation for hero cards
    document.querySelectorAll('.floating-card').forEach(function(card, index) {
        card.classList.add('float-animation');
        card.classList.add('delay-' + ((index % 3) + 1));
    });

    // Hero content animations
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        const heroElements = heroContent.children;
        Array.from(heroElements).forEach(function(el, index) {
            el.style.opacity = '0';
            el.style.animation = 'fadeInUp 0.8s ease ' + (index * 0.1) + 's forwards';
        });
    }
}

/* =====================================================
   Utility Functions
   ===================================================== */

// Smooth scroll to element
function scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            func.apply(context, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Add loading state to buttons
function setButtonLoading(button, isLoading) {
    if (isLoading) {
        button.dataset.originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
        button.disabled = true;
    } else {
        button.innerHTML = button.dataset.originalText;
        button.disabled = false;
    }
}

/* =====================================================
   Touch/Mobile Optimizations
   ===================================================== */

// Detect touch device
function isTouchDevice() {
    return (('ontouchstart' in window) ||
        (navigator.maxTouchPoints > 0) ||
        (navigator.msMaxTouchPoints > 0));
}

// Add touch class to body
if (isTouchDevice()) {
    document.body.classList.add('touch-device');
}

// Prevent 300ms delay on touch devices
document.addEventListener('touchstart', function() {}, { passive: true });

/* =====================================================
   Performance: Lazy load images (if needed)
   ===================================================== */
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(function(img) {
        imageObserver.observe(img);
    });
}

// Initialize lazy loading if there are lazy images
if (document.querySelectorAll('img[data-src]').length > 0) {
    lazyLoadImages();
}
