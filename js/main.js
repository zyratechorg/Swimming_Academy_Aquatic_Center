/**
 * AQUARIA Premium Swimming Academy
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle
    const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
    const htmlElement = document.documentElement;
    
    // Check local storage or system preference
    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlElement.classList.add('dark');
    }

    if (themeToggleBtns.length > 0) {
        themeToggleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                htmlElement.classList.toggle('dark');
                if (htmlElement.classList.contains('dark')) {
                    localStorage.setItem('theme', 'dark');
                } else {
                    localStorage.setItem('theme', 'light');
                }
            });
        });
    }

    // 2. RTL Toggle
    const rtlToggleBtns = document.querySelectorAll('.rtl-toggle-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    const updateMenuForRtl = (isRtl, disableTransition = false) => {
        if (!mobileMenu) return;
        const isOpen = mobileMenu.classList.contains('translate-x-0');
        if (!isOpen) {
            if (disableTransition) {
                mobileMenu.classList.remove('transition-transform', 'duration-300');
            }
            if (isRtl) {
                mobileMenu.classList.remove('translate-x-full');
                mobileMenu.classList.add('-translate-x-full');
            } else {
                mobileMenu.classList.remove('-translate-x-full');
                mobileMenu.classList.add('translate-x-full');
            }
            if (disableTransition) {
                void mobileMenu.offsetWidth; // Force reflow
                mobileMenu.classList.add('transition-transform', 'duration-300');
            }
        }
    };

    if (rtlToggleBtns.length > 0) {
        rtlToggleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const currentDir = htmlElement.getAttribute('dir');
                if (currentDir === 'rtl') {
                    htmlElement.setAttribute('dir', 'ltr');
                    localStorage.setItem('dir', 'ltr');
                    updateMenuForRtl(false, true);
                } else {
                    htmlElement.setAttribute('dir', 'rtl');
                    localStorage.setItem('dir', 'rtl');
                    updateMenuForRtl(true, true);
                }
            });
        });
    }

    // Set initial dir
    if (localStorage.getItem('dir') === 'rtl') {
        htmlElement.setAttribute('dir', 'rtl');
        updateMenuForRtl(true, true);
    }

    // 3. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const overlay = document.getElementById('menu-overlay');

    if (mobileMenuBtn && mobileMenu) {
        const toggleMenu = () => {
            const isOpen = mobileMenu.classList.contains('translate-x-0') || mobileMenu.classList.contains('rtl:translate-x-0');
            
            if (isOpen) {
                // Close
                if (htmlElement.getAttribute('dir') === 'rtl') {
                    mobileMenu.classList.remove('translate-x-0');
                    mobileMenu.classList.add('-translate-x-full');
                } else {
                    mobileMenu.classList.remove('translate-x-0');
                    mobileMenu.classList.add('translate-x-full');
                }
                overlay.classList.add('hidden');
                document.body.style.overflow = '';
            } else {
                // Open
                mobileMenu.classList.remove('translate-x-full', '-translate-x-full');
                mobileMenu.classList.add('translate-x-0');
                overlay.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            }
        };

        mobileMenuBtn.addEventListener('click', toggleMenu);
        if (mobileMenuClose) mobileMenuClose.addEventListener('click', toggleMenu);
        if (overlay) overlay.addEventListener('click', toggleMenu);
    }

    // 4. Sticky Navbar Glass Effect on Scroll
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('glass', 'text-slate-900', 'dark:text-white');
                navbar.classList.remove('bg-transparent', 'text-white');
                
                // Fix icon buttons for light mode glass
                document.querySelectorAll('#navbar button.rounded-full, #navbar a.rounded-full').forEach(btn => {
                    btn.classList.remove('text-white', 'bg-white/10', 'border-white/20');
                    btn.classList.add('text-primary', 'dark:text-white', 'bg-primary/10', 'dark:bg-white/10', 'border-primary/20', 'dark:border-white/20');
                });

                // Fix hamburger menu for light mode glass
                const hamburger = document.getElementById('mobile-menu-btn');
                if (hamburger) {
                    hamburger.classList.remove('text-white');
                    hamburger.classList.add('text-primary', 'dark:text-white');
                }

                // Fix brand text
                const brandText = document.querySelector('#navbar .font-black');
                if (brandText) {
                    brandText.classList.remove('text-white');
                    brandText.classList.add('text-primary', 'dark:text-white');
                }
            } else {
                navbar.classList.remove('glass', 'text-slate-900', 'dark:text-white');
                navbar.classList.add('bg-transparent', 'text-white');
                
                // Revert icon buttons to white for transparent bg
                document.querySelectorAll('#navbar button.rounded-full, #navbar a.rounded-full').forEach(btn => {
                    btn.classList.remove('text-primary', 'dark:text-white', 'bg-primary/10', 'dark:bg-white/10', 'border-primary/20', 'dark:border-white/20');
                    btn.classList.add('text-white', 'bg-white/10', 'border-white/20');
                });

                // Revert hamburger menu to white
                const hamburger = document.getElementById('mobile-menu-btn');
                if (hamburger) {
                    hamburger.classList.remove('text-primary', 'dark:text-white');
                    hamburger.classList.add('text-white');
                }

                // Revert brand text
                const brandText = document.querySelector('#navbar .font-black');
                if (brandText) {
                    brandText.classList.remove('text-primary', 'dark:text-white');
                    brandText.classList.add('text-white');
                }
            }
        });
        // Trigger once on load to ensure correct initial state if scrolled
        window.dispatchEvent(new Event('scroll'));
    }

    // 5. Initialize GSAP ScrollTrigger
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Common animations
        const fadeUpElements = document.querySelectorAll('.gsap-fade-up');
        fadeUpElements.forEach(el => {
            gsap.fromTo(el, 
                { y: 50, opacity: 0 },
                {
                    y: 0, opacity: 1,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
        
        // Premium Image Reveal
        const imgReveals = document.querySelectorAll('.gsap-img-reveal');
        imgReveals.forEach(container => {
            const img = container.querySelector('img');
            gsap.fromTo(container,
                { clipPath: 'inset(100% 0 0 0)' },
                {
                    clipPath: 'inset(0% 0 0 0)',
                    duration: 1.5,
                    ease: 'power4.inOut',
                    scrollTrigger: {
                        trigger: container,
                        start: 'top 80%',
                    }
                }
            );
            if (img) {
                gsap.fromTo(img,
                    { scale: 1.2 },
                    {
                        scale: 1,
                        duration: 1.5,
                        ease: 'power4.inOut',
                        scrollTrigger: {
                            trigger: container,
                            start: 'top 80%',
                        }
                    }
                );
            }
        });
    }

    // 6. Initialize AOS (Backup for simpler animations)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: false,
            offset: 100,
            easing: 'ease-out-cubic'
        });
    }

    // 7. Enrollment Modal
    const enrollModal = document.getElementById('enroll-modal');
    const enrollBtns = document.querySelectorAll('.enroll-btn');
    const closeEnrollBtns = document.querySelectorAll('.close-enroll-modal');
    const modalOverlays = document.querySelectorAll('.modal-overlay');
    const modalContent = document.getElementById('enroll-modal-content');

    if (enrollModal) {
        const toggleEnrollModal = () => {
            if (enrollModal.classList.contains('hidden')) {
                // Open
                enrollModal.classList.remove('hidden');
                // Trigger reflow for transition
                void enrollModal.offsetWidth;
                enrollModal.classList.remove('opacity-0');
                if (modalContent) {
                    modalContent.classList.remove('scale-95');
                    modalContent.classList.add('scale-100');
                }
                document.body.style.overflow = 'hidden';
            } else {
                // Close
                enrollModal.classList.add('opacity-0');
                if (modalContent) {
                    modalContent.classList.remove('scale-100');
                    modalContent.classList.add('scale-95');
                }
                setTimeout(() => {
                    enrollModal.classList.add('hidden');
                    document.body.style.overflow = '';
                }, 300); // match transition duration
            }
        };

        enrollBtns.forEach(btn => btn.addEventListener('click', toggleEnrollModal));
        closeEnrollBtns.forEach(btn => btn.addEventListener('click', toggleEnrollModal));
        modalOverlays.forEach(overlay => overlay.addEventListener('click', toggleEnrollModal));
    }

    // 8. Back to Top Button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path></svg>';
    backToTopBtn.className = 'fixed bottom-8 right-8 w-12 h-12 bg-secondary text-primary rounded-full flex items-center justify-center shadow-[0_10px_25px_rgba(0,242,254,0.4)] opacity-0 invisible translate-y-4 transition-all duration-300 z-50 hover:-translate-y-2 hover:shadow-[0_15px_35px_rgba(0,242,254,0.6)] cursor-pointer outline-none border-none';
    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.remove('opacity-0', 'invisible', 'translate-y-4');
            backToTopBtn.classList.add('opacity-100', 'visible', 'translate-y-0');
        } else {
            backToTopBtn.classList.remove('opacity-100', 'visible', 'translate-y-0');
            backToTopBtn.classList.add('opacity-0', 'invisible', 'translate-y-4');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});
