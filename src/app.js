// JavaScript for Bischop Car Rental Landing Page

document.addEventListener('DOMContentLoaded', () => {
    // Enable reveal animations since JavaScript is active
    document.documentElement.classList.add('js-enabled');

    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = mobileMenuBtn ? mobileMenuBtn.querySelector('i') : null;

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.toggle('is-open');
            mobileMenuBtn.setAttribute('aria-expanded', isOpen);
            
            // Switch Lucide icons (menu <-> x) dynamically if lucide is available
            if (menuIcon) {
                if (isOpen) {
                    menuIcon.setAttribute('data-lucide', 'x');
                } else {
                    menuIcon.setAttribute('data-lucide', 'menu');
                }
                if (window.lucide) {
                    window.lucide.createIcons();
                }
            }
        });

        // Close mobile menu when clicking a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('is-open');
                if (menuIcon) {
                    menuIcon.setAttribute('data-lucide', 'menu');
                    if (window.lucide) {
                        window.lucide.createIcons();
                    }
                }
                if (mobileMenuBtn) {
                    mobileMenuBtn.setAttribute('aria-expanded', 'false');
                }
            });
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
        const revealOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    if (entry.target.classList.contains('section-stats')) {
                        animateCounters();
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, revealOptions);

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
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
});
