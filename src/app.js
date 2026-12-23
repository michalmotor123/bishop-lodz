// JavaScript for Bischop Car Rental Landing Page

document.addEventListener('DOMContentLoaded', () => {
    // Enable reveal animations since JavaScript is active
    document.documentElement.classList.add('js-enabled');

    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuCloseBtn = document.getElementById('mobile-menu-close');

    if (mobileMenuBtn && mobileMenu) {
        const setMobileMenuOpen = (isOpen) => {
            mobileMenu.classList.toggle('is-open', isOpen);
            mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
            mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Zamknij menu' : 'Otwórz menu');
            mobileMenuBtn.innerHTML = `<i data-lucide="${isOpen ? 'x' : 'menu'}"></i>`;
            if (window.lucide) {
                window.lucide.createIcons();
            }
        };

        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = !mobileMenu.classList.contains('is-open');
            setMobileMenuOpen(isOpen);
        });

        if (mobileMenuCloseBtn) {
            mobileMenuCloseBtn.addEventListener('click', () => {
                setMobileMenuOpen(false);
            });
        }

        // Close mobile menu when clicking a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                setMobileMenuOpen(false);
            });
        });

        // Close mobile menu on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
                setMobileMenuOpen(false);
            }
        });
    }

    // 2. Navigation Header Scroll Effect
    const header = document.getElementById('main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 20) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    };

    if (header) {
        window.addEventListener('scroll', handleScroll);
        // Run once on load in case page is already scrolled
        handleScroll();
    }

    // 3. Fleet Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const carCards = document.querySelectorAll('.car-card');

    if (filterButtons.length > 0 && carCards.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(b => b.classList.remove('is-active'));

                // Add active class to clicked button
                btn.classList.add('is-active');

                const category = btn.getAttribute('data-category');

                carCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (category === 'all' || cardCategory === category) {
                        card.style.display = 'flex';
                        // Trigger fade-in animation
                        card.classList.remove('animate-fade-in');
                        void card.offsetWidth; // Reflow to reset animation
                        card.classList.add('animate-fade-in');
                        card.classList.add('active'); // Ensure reveal class is active when filtering
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // 4. Smooth Anchor Scrolling
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const content = item.querySelector('.faq-content');

        if (trigger && content) {
            trigger.addEventListener('click', () => {
                const isActive = item.classList.contains('is-active');

                // Close all other FAQ items to maintain clean layout
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('is-active');
                        const otherContent = otherItem.querySelector('.faq-content');
                        const otherTrigger = otherItem.querySelector('.faq-trigger');
                        if (otherContent) otherContent.style.maxHeight = null;
                        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
                    }
                });

                // Toggle current FAQ item
                item.classList.toggle('is-active', !isActive);
                trigger.setAttribute('aria-expanded', !isActive);

                if (!isActive) {
                    content.style.maxHeight = content.scrollHeight + 'px';
                } else {
                    content.style.maxHeight = null;
                }
            });
        }
    });

    // 6. Scroll Reveal Animation & Stats Counter Animation
    const counters = document.querySelectorAll('.stat-number');
    
    // Initialize stats counters to 0 on load (if they have data-target)
    const initCounters = () => {
        counters.forEach(counter => {
            const target = counter.getAttribute('data-target');
            if (target) {
                const prefix = counter.getAttribute('data-prefix') || '';
                const suffix = counter.getAttribute('data-suffix') || '';
                counter.textContent = prefix + "0" + suffix;
            }
        });
    };
    initCounters();

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            if (isNaN(target)) return;

            const prefix = counter.getAttribute('data-prefix') || '';
            const suffix = counter.getAttribute('data-suffix') || '';
            const useSeparator = counter.getAttribute('data-use-separator') === 'true';

            let startTime = null;

            const updateCount = (timestamp) => {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / 1500, 1); // 1.5s duration
                
                // Ease out quad easing
                const easeProgress = progress * (2 - progress);
                const currentValue = Math.floor(easeProgress * target);

                let formattedValue = currentValue.toString();
                if (useSeparator) {
                    formattedValue = currentValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
                }

                counter.textContent = prefix + formattedValue + suffix;

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    let finalValue = target.toString();
                    if (useSeparator) {
                        finalValue = finalValue.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
                    }
                    counter.textContent = prefix + finalValue + suffix;
                }
            };

            requestAnimationFrame(updateCount);
        });
    };

    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length > 0) {
        // Add subtle stagger to fleet grid cards if they don't already have an explicit delay
        document.querySelectorAll('.fleet-grid, .fleet-subgrid').forEach(grid => {
            const cards = grid.querySelectorAll('.reveal');
            cards.forEach((card, index) => {
                if (!card.className.includes('reveal-delay-')) {
                    card.style.transitionDelay = `${(index % 3) * 0.08}s`;
                }
            });
        });

        const activateReveal = (el) => {
            if (el.classList.contains('active')) return;
            el.classList.add('active');
            if (el.classList.contains('section-stats')) {
                animateCounters();
            }
            el.addEventListener('transitionend', (e) => {
                if (e.propertyName === 'opacity') {
                    el.classList.add('reveal-done');
                    el.style.transitionDelay = '';
                }
            }, { once: true });
        };

        if ('IntersectionObserver' in window) {
            const revealOptions = {
                threshold: 0.08,
                rootMargin: '0px 0px -40px 0px'
            };

            const revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        activateReveal(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, revealOptions);

            revealElements.forEach(el => {
                revealObserver.observe(el);
            });
        } else {
            revealElements.forEach(activateReveal);
        }
    }

    // 7. Floating Contact Button & Pop-up
    const floatingContact = document.querySelector('.floating-contact');
    const toggleBtn = document.getElementById('toggleContactPopup');
    const contactPopup = document.getElementById('contactPopup');
    const closeBtn = document.getElementById('closeContactPopup');

    if (floatingContact && toggleBtn && contactPopup) {
        const openPopup = () => {
            floatingContact.classList.add('is-open');
            contactPopup.classList.add('is-active');
            toggleBtn.setAttribute('aria-expanded', 'true');
        };

        const closePopup = () => {
            floatingContact.classList.remove('is-open');
            contactPopup.classList.remove('is-active');
            toggleBtn.setAttribute('aria-expanded', 'false');
        };

        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = floatingContact.classList.contains('is-open');
            if (isOpen) {
                closePopup();
            } else {
                openPopup();
            }
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                closePopup();
            });
        }

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (!floatingContact.contains(e.target)) {
                closePopup();
            }
        });

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closePopup();
            }
        });
    }

    // 8. Subpage Fleet Group Filtering (flota.html)
    const subpageFilterBtns = document.querySelectorAll('.subpage-filter-btn');
    const fleetGroups = document.querySelectorAll('.fleet-group');

    if (subpageFilterBtns.length > 0 && fleetGroups.length > 0) {
        const applyGroupFilter = (groupKey) => {
            subpageFilterBtns.forEach(btn => {
                btn.classList.toggle('is-active', btn.getAttribute('data-group') === groupKey);
            });

            fleetGroups.forEach(group => {
                if (groupKey === 'all' || group.id === groupKey) {
                    group.style.display = 'block';
                    if (groupKey !== 'all') {
                        group.querySelectorAll('.reveal').forEach(el => {
                            el.classList.add('active', 'reveal-done');
                            el.style.transitionDelay = '';
                        });
                    }
                } else {
                    group.style.display = 'none';
                }
            });
        };

        subpageFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const groupKey = btn.getAttribute('data-group');
                applyGroupFilter(groupKey);
                if (groupKey !== 'all') {
                    const targetGroup = document.getElementById(groupKey);
                    if (targetGroup) {
                        const headerOffset = 90;
                        const topPos = targetGroup.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                        window.scrollTo({ top: topPos, behavior: 'smooth' });
                    }
                }
            });
        });

        // If arriving via ?kategoria=... query parameter (e.g. from nav dropdown), filter and scroll to that group
        const urlParams = new URLSearchParams(window.location.search);
        const categoryParam = urlParams.get('kategoria');
        if (categoryParam) {
            const matchingBtn = Array.from(subpageFilterBtns).find(
                btn => btn.getAttribute('data-group') === categoryParam
            );
            if (matchingBtn) {
                applyGroupFilter(categoryParam);
                const targetGroup = document.getElementById(categoryParam);
                if (targetGroup) {
                    setTimeout(() => {
                        const headerOffset = 90;
                        const topPos = targetGroup.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                        window.scrollTo({ top: topPos, behavior: 'smooth' });
                    }, 100);
                }
            }
        }

        // If arriving via hash link (e.g. flota.html#suv), scroll smoothly to that subgroup
        if (window.location.hash) {
            const hashId = window.location.hash.substring(1);
            const targetGroup = document.getElementById(hashId);
            if (targetGroup) {
                setTimeout(() => {
                    const headerOffset = 90;
                    const topPos = targetGroup.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                    window.scrollTo({ top: topPos, behavior: 'smooth' });
                }, 100);
            }
        }
    }

    // 9. Desktop Nav Dropdown ARIA State
    const navDropdowns = document.querySelectorAll('.nav-dropdown');
    navDropdowns.forEach(dropdown => {
        const trigger = dropdown.querySelector('.nav-dropdown-trigger');
        if (!trigger) return;

        dropdown.addEventListener('mouseenter', () => trigger.setAttribute('aria-expanded', 'true'));
        dropdown.addEventListener('mouseleave', () => trigger.setAttribute('aria-expanded', 'false'));
        dropdown.addEventListener('focusin', () => trigger.setAttribute('aria-expanded', 'true'));
        dropdown.addEventListener('focusout', (e) => {
            if (!dropdown.contains(e.relatedTarget)) {
                trigger.setAttribute('aria-expanded', 'false');
            }
        });
    });
});

