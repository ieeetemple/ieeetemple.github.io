/* =====================================================
   Temple IEEE - Main JavaScript
   ===================================================== */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', async function() {
    initSiteFooter();
    initNavigation();
    initPillNavigation();
    initBoardDirectory();
    initDropdowns();
    initSlingControls();
    await initUpcomingEvents();
    initAnimations();
    initFilterTabs();
    initCarousel();
    initChapterPalette();
});

/* =====================================================
   Elastic Sling Scroll Control
   ===================================================== */
function initSlingControls() {
    document.querySelectorAll('[data-sling-control]').forEach(function(control) {
        const pad = control.querySelector('.sling-pad');
        const bands = control.querySelectorAll('.sling-band');
        const particles = control.querySelectorAll('.sling-particle');
        const targetSelector = control.dataset.scrollTarget;
        if (!pad || !targetSelector) return;

        const maxPull = 74;
        const triggerDistance = 42;
        let pointer = null;
        let offset = { x: 0, y: 0 };
        let moved = false;
        let suppressClick = false;

        const prefersReducedMotion = function() {
            return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        };

        const setOffset = function(x, y) {
            offset = { x: x, y: y };
            pad.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
            bands.forEach(function(band) {
                band.setAttribute('x2', String(90 + x));
                band.setAttribute('y2', String(90 + y));
            });
            control.classList.toggle('is-armed', Math.hypot(x, y) >= triggerDistance);
        };

        const scrollToTarget = function() {
            document.querySelector(targetSelector)?.scrollIntoView({
                behavior: prefersReducedMotion() ? 'auto' : 'smooth',
                block: 'start'
            });
        };

        const releaseParticles = function(x, y) {
            if (prefersReducedMotion()) return;
            const angle = Math.atan2(y || 1, x || 0);
            particles.forEach(function(particle, index) {
                const spread = (index - (particles.length - 1) / 2) * 0.18;
                const distance = 42 + index * 8;
                particle.animate([
                    { transform: 'translate(0, 0) scale(1)', opacity: 0.9 },
                    {
                        transform: 'translate(' + (Math.cos(angle + spread) * distance) + 'px, ' + (Math.sin(angle + spread) * distance) + 'px) scale(0.25)',
                        opacity: 0
                    }
                ], {
                    duration: 360,
                    delay: index * 18,
                    easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
                });
            });
        };

        const reset = function(activate) {
            const releasedOffset = offset;
            control.classList.remove('is-held', 'is-armed');
            pad.style.transition = prefersReducedMotion() ? 'none' : 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)';
            setOffset(0, 0);
            window.setTimeout(function() {
                pad.style.transition = '';
            }, 480);
            if (activate) {
                releaseParticles(releasedOffset.x, releasedOffset.y);
                scrollToTarget();
            }
        };

        const finishPointer = function(event, cancelled) {
            if (!pointer || event.pointerId !== pointer.id) return;
            const activate = !cancelled && Math.hypot(offset.x, offset.y) >= triggerDistance;
            suppressClick = moved;
            pointer = null;
            reset(activate);
        };

        pad.addEventListener('pointerdown', function(event) {
            if (event.button !== 0) return;
            pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
            moved = false;
            pad.setPointerCapture(event.pointerId);
            pad.style.transition = 'none';
            control.classList.add('is-held');
        });

        pad.addEventListener('pointermove', function(event) {
            if (!pointer || event.pointerId !== pointer.id) return;
            const deltaX = event.clientX - pointer.x;
            const deltaY = event.clientY - pointer.y;
            if (Math.hypot(deltaX, deltaY) > 5) moved = true;
            const resist = function(value) {
                return value * maxPull / (maxPull + Math.abs(value));
            };
            setOffset(resist(deltaX), resist(deltaY));
        });

        pad.addEventListener('pointerup', function(event) {
            finishPointer(event, false);
        });
        pad.addEventListener('pointercancel', function(event) {
            finishPointer(event, true);
        });
        pad.addEventListener('lostpointercapture', function(event) {
            if (pointer) finishPointer(event, true);
        });
        pad.addEventListener('click', function() {
            if (suppressClick) {
                suppressClick = false;
                return;
            }
            scrollToTarget();
        });
    });
}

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
    const cards = document.querySelectorAll('[data-chapter-card]');
    const clickCursor = document.querySelector('.chapter-click-cursor');
    if (!page || cards.length === 0) return;

    const supportsCustomCursor = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const setPalette = function(card) {
        page.dataset.chapterPalette = card.dataset.palette || 'ieee';
    };

    cards.forEach(function(card) {
        card.addEventListener('pointerenter', function(event) {
            setPalette(card);
            if (supportsCustomCursor && clickCursor) {
                clickCursor.style.left = event.clientX + 'px';
                clickCursor.style.top = event.clientY + 'px';
                clickCursor.classList.add('is-visible');
            }
        });
        card.addEventListener('pointermove', function(event) {
            if (!supportsCustomCursor || !clickCursor) return;
            clickCursor.style.left = event.clientX + 'px';
            clickCursor.style.top = event.clientY + 'px';
        });
        card.addEventListener('pointerleave', function() {
            clickCursor?.classList.remove('is-visible');
        });
        card.addEventListener('focus', function() {
            setPalette(card);
        });
    });

    document.querySelector('.chapter-map')?.addEventListener('pointerleave', function() {
        page.dataset.chapterPalette = 'ieee';
        clickCursor?.classList.remove('is-visible');
    });

    window.addEventListener('blur', function() {
        clickCursor?.classList.remove('is-visible');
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
        if (!switcher.contains(event.relatedTarget)) switcher.open = false;
    });
    nav.addEventListener('focusout', event => {
        if (!nav.contains(event.relatedTarget)) setOpen(false);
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
    picker.addEventListener('focusout', event => {
        if (!picker.contains(event.relatedTarget)) picker.open = false;
    });
    document.addEventListener('click', event => {
        if (!picker.contains(event.target)) picker.open = false;
    });
}

/* =====================================================
   Shared Upcoming Events Data
   ===================================================== */
async function initUpcomingEvents() {
    const track = document.querySelector('[data-upcoming-events]');
    if (!track) return;

    try {
        const response = await fetch('/assets/data/upcomingevent.json');
        if (!response.ok) throw new Error('Unable to load events (' + response.status + ')');
        const data = await response.json();
        const upcoming = Array.isArray(data.upcoming) ? data.upcoming : [];

        if (upcoming.length === 0) {
            track.innerHTML = '<p class="carousel-status">No upcoming events have been announced yet.</p>';
            return;
        }

        upcoming.forEach(function(event) {
            const slide = document.createElement('div');
            slide.className = 'carousel-slide';

            const poster = document.createElement('div');
            poster.className = 'carousel-poster';

            const image = document.createElement('img');
            image.src = event.image;
            image.alt = event.alt || event.title || 'Temple IEEE event';
            image.loading = 'lazy';

            const content = document.createElement('div');
            content.className = 'carousel-slide-content';

            const dateTag = document.createElement('span');
            dateTag.className = 'event-date-tag';
            dateTag.textContent = event.dateLabel || event.date || 'Date to be announced';

            const title = document.createElement('h3');
            title.textContent = event.title || 'Upcoming Event';

            const description = document.createElement('p');
            description.className = 'carousel-event-description';
            description.textContent = event.description || '';

            const meta = document.createElement('div');
            meta.className = 'carousel-event-meta';

            [
                ['fa-calendar-alt', event.date],
                ['fa-clock', event.time],
                ['fa-map-marker-alt', event.location]
            ].forEach(function(item) {
                if (!item[1]) return;
                const row = document.createElement('p');
                const icon = document.createElement('i');
                icon.className = 'fas ' + item[0];
                icon.setAttribute('aria-hidden', 'true');
                row.append(icon, document.createTextNode(item[1]));
                meta.appendChild(row);
            });

            const closing = document.createElement('p');
            closing.className = 'carousel-event-closing';
            closing.textContent = event.closing || '';

            poster.appendChild(image);
            content.append(dateTag, title, description, meta);
            if (event.closing) content.appendChild(closing);
            slide.append(poster, content);
            track.appendChild(slide);
        });
    } catch (error) {
        console.error('Unable to load upcoming events:', error);
        track.innerHTML = '<p class="carousel-status">Upcoming events are temporarily unavailable.</p>';
    }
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

    // Apply to cards, board cards, event cards
    const animatedCards = document.querySelectorAll('.card, .board-card, .event-card, .card-dark');
    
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
   Filter Tabs (Events Page)
   ===================================================== */
function initFilterTabs() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const eventCards = document.querySelectorAll('.event-card');

    if (filterTabs.length === 0 || eventCards.length === 0) return;

    filterTabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            // Update active tab
            filterTabs.forEach(function(t) {
                t.classList.remove('active');
            });
            this.classList.add('active');

            // Get filter value
            const filter = this.dataset.filter || 'all';

            // Filter cards
            eventCards.forEach(function(card) {
                const cardType = card.dataset.type || '';

                if (filter === 'all') {
                    card.classList.remove('hidden');
                    card.style.display = '';
                    // Re-trigger animation
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(30px)';
                    setTimeout(function() {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else if (cardType === filter) {
                    card.classList.remove('hidden');
                    card.style.display = '';
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(30px)';
                    setTimeout(function() {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.classList.add('hidden');
                    card.style.display = 'none';
                }
            });
        });
    });
}

/* =====================================================
   Carousel
   ===================================================== */
function initCarousel() {
    const carousel = document.querySelector('.carousel-container');
    if (!carousel) return;

    const track = carousel.querySelector('.carousel-track');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const prevBtn = carousel.querySelector('.carousel-btn.prev');
    const nextBtn = carousel.querySelector('.carousel-btn.next');
    const dotsContainer = carousel.parentElement.querySelector('.carousel-dots');

    if (!track || slides.length === 0) return;

    let currentIndex = 0;
    const hasMultipleSlides = slides.length > 1;

    if (prevBtn) prevBtn.hidden = !hasMultipleSlides;
    if (nextBtn) nextBtn.hidden = !hasMultipleSlides;
    if (dotsContainer) dotsContainer.hidden = !hasMultipleSlides;

    // Create dots
    if (dotsContainer) {
        slides.forEach(function(_, index) {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            if (index === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', 'Go to slide ' + (index + 1));
            dot.addEventListener('click', function() {
                goToSlide(index);
            });
            dotsContainer.appendChild(dot);
        });
    }

    const dots = dotsContainer ? dotsContainer.querySelectorAll('.carousel-dot') : [];

    function updateDots() {
        dots.forEach(function(dot, index) {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function goToSlide(index) {
        if (index < 0) {
            currentIndex = slides.length - 1;
        } else if (index >= slides.length) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }
        track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
        updateDots();
    }

    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    function prevSlide() {
        goToSlide(currentIndex - 1);
    }

    // Event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            prevSlide();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            nextSlide();
        });
    }

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }

    // Keyboard navigation
    carousel.setAttribute('tabindex', '0');
    carousel.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });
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
