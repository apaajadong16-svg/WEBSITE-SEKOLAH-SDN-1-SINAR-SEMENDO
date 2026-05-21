document.addEventListener('DOMContentLoaded', () => {

    const navLinks = document.querySelectorAll('.nav-link, .cta-button');
    const sections = document.querySelectorAll('section');
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('hamburger');

    /* =========================
       SMOOTH SCROLL (AMAN)
    ========================= */
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {

            const targetId = link.getAttribute('href');

            // hanya untuk anchor (#)
            if (!targetId || !targetId.startsWith('#')) return;

            e.preventDefault();

            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 70,
                    behavior: 'smooth'
                });
            }

            if (navMenu) {
                navMenu.classList.remove('show');
            }
        });
    });

    /* =========================
       ACTIVE MENU SCROLL
    ========================= */
    window.addEventListener('scroll', () => {

        let current = "";

        sections.forEach(section => {
            if (!section.id) return;

            const sectionTop = section.offsetTop;

            if (window.scrollY >= sectionTop - 150) {
                current = section.id;
            }
        });

        navLinks.forEach(link => {

            const href = link.getAttribute('href');

            link.classList.remove('active');

            if (current && href === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* =========================
       HAMBURGER MENU
    ========================= */
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('show');
        });
    }

    /* =========================
       SCROLL ANIMATION
    ========================= */
    if ('IntersectionObserver' in window) {

        const elements = document.querySelectorAll(
            '.profil-card, .guru-card, .galeri-item, .stats-card'
        );

        if (elements.length > 0) {

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            elements.forEach(el => observer.observe(el));
        }
    }

    /* =========================
       GALERI FILTER
    ========================= */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galeriItems = document.querySelectorAll('.galeri-item');

    if (filterBtns.length > 0 && galeriItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class dari semua button
                filterBtns.forEach(b => b.classList.remove('active'));
                
                // Add active class ke button yang diklik
                btn.classList.add('active');
                
                // Get filter value
                const filterValue = btn.getAttribute('data-filter');
                
                // Filter items
                galeriItems.forEach(item => {
                    if (filterValue === 'all') {
                        item.style.display = 'block';
                    } else {
                        const category = item.getAttribute('data-category');
                        if (category === filterValue) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    }
                });
            });
        });
    }

    /* =========================
       BODY LOADED SAFE
    ========================= */
    document.body.classList.add('loaded');
});