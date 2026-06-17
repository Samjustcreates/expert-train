// /js/main.js
// ============================================
// Elite Cosmic Clinic — Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', function () {

    // --- DOM References ---
    const mainNav = document.getElementById('mainNav');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIconOpen = document.getElementById('menuIconOpen');
    const menuIconClose = document.getElementById('menuIconClose');
    const consultationForm = document.getElementById('consultationForm');
    const formSuccess = document.getElementById('formSuccess');
    const allNavLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    // --- Determine Current Page for Active Nav ---
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    allNavLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
            link.classList.add('active-nav');
        } else {
            link.classList.remove('active-nav');
        }
    });

    // --- Mobile Menu Toggle ---
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function () {
            const isOpen = mobileMenu.classList.contains('open');
            if (isOpen) {
                // Close
                mobileMenu.classList.remove('open');
                mobileMenu.classList.add('closing');
                menuIconOpen.classList.remove('hidden');
                menuIconClose.classList.add('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                // Reset after transition
                setTimeout(() => {
                    mobileMenu.classList.remove('closing');
                }, 450);
            } else {
                // Open
                mobileMenu.classList.add('open');
                mobileMenu.classList.remove('closing');
                menuIconOpen.classList.add('hidden');
                menuIconClose.classList.remove('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'true');
            }
        });

        // Close mobile menu when a link is clicked
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function () {
                mobileMenu.classList.remove('open');
                mobileMenu.classList.add('closing');
                menuIconOpen.classList.remove('hidden');
                menuIconClose.classList.add('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                setTimeout(() => {
                    mobileMenu.classList.remove('closing');
                }, 450);
            });
        });
    }

    // --- Navbar Scroll Effect ---
    function updateNavScroll() {
        if (!mainNav) return;
        const scrollY = window.scrollY;
        if (scrollY > 50) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', updateNavScroll, { passive: true });
    updateNavScroll(); // initial check

    // --- Intersection Observer for Scroll Reveal ---
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        // Optionally unobserve after reveal for performance
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            {
                root: null,
                rootMargin: '0px 0px -60px 0px',
                threshold: 0.1,
            }
        );
        revealElements.forEach(el => revealObserver.observe(el));
    }

    // --- Smooth Anchor Scroll (fallback for older browsers) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navHeight = mainNav ? mainNav.offsetHeight : 80;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight - 10;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth',
                });
                // Update URL hash without jump
                if (history.pushState) {
                    history.pushState(null, null, targetId);
                }
            }
        });
    });

    // --- Booking Form Submission (Static Demo) ---
    if (consultationForm && formSuccess) {
        consultationForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Simple validation
            const name = document.getElementById('fullName');
            const phone = document.getElementById('phone');
            const service = document.getElementById('serviceNeeded');
            const date = document.getElementById('preferredDate');
            let isValid = true;

            // Reset styles
            [name, phone, service, date].forEach(field => {
                if (field) field.style.borderColor = '#FDF0E0';
            });

            if (!name || !name.value.trim()) {
                if (name) name.style.borderColor = '#f87171';
                isValid = false;
            }
            if (!phone || !phone.value.trim()) {
                if (phone) phone.style.borderColor = '#f87171';
                isValid = false;
            }
            if (!service || !service.value) {
                if (service) service.style.borderColor = '#f87171';
                isValid = false;
            }
            if (!date || !date.value) {
                if (date) date.style.borderColor = '#f87171';
                isValid = false;
            }

            if (!isValid) {
                // Shake the form slightly
                consultationForm.style.transition = 'transform 0.15s ease';
                consultationForm.style.transform = 'translateX(-4px)';
                setTimeout(() => {
                    consultationForm.style.transform = 'translateX(4px)';
                    setTimeout(() => {
                        consultationForm.style.transform = 'translateX(0)';
                    }, 120);
                }, 120);
                return;
            }

            // Show success message
            consultationForm.style.display = 'none';
            formSuccess.classList.remove('hidden');
            formSuccess.style.animation = 'fadeUp 0.6s ease-out forwards';

            // Scroll to success message
            setTimeout(() => {
                formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 150);

            // Log form data (in production, this would be sent to a server)
            const formData = {
                name: name.value.trim(),
                phone: phone.value.trim(),
                service: service.value,
                date: date.value,
                time: document.getElementById('preferredTime')?.value || 'Not specified',
                notes: document.getElementById('notes')?.value || '',
            };
            console.log('Booking Request:', formData);
        });
    }

    // --- Active Nav Link Update on Scroll (for single-page sections) ---
    function updateActiveNavOnScroll() {
        const sections = document.querySelectorAll('section[id]');
        if (sections.length === 0) return;
        const scrollPos = window.scrollY + 150;

        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        allNavLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.includes('#')) {
                const linkTarget = href.split('#')[1];
                if (linkTarget === currentSectionId) {
                    link.classList.add('active-nav');
                } else if (!href.includes('index.html') && linkTarget !== currentSectionId) {
                    // Only remove if we're on a page with sections
                }
            }
        });
    }
    window.addEventListener('scroll', updateActiveNavOnScroll, { passive: true });

    // --- Keyboard Accessibility: Close mobile menu on Escape ---
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('open')) {
            mobileMenu.classList.remove('open');
            mobileMenu.classList.add('closing');
            if (menuIconOpen) menuIconOpen.classList.remove('hidden');
            if (menuIconClose) menuIconClose.classList.add('hidden');
            if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
            setTimeout(() => {
                mobileMenu.classList.remove('closing');
            }, 450);
            if (mobileMenuBtn) mobileMenuBtn.focus();
        }
    });

    // --- Log initialization ---
    console.log('✨ Elite Cosmic Clinic — Site initialized successfully.');
    console.log('📍 Solapur, Maharashtra | Premium Dermatology & Cosmetic Care');
});