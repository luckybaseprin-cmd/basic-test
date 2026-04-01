/**
 * Lucky Studios - Main Javascript
 * Handles Scroll Animations, Custom Cursor, and Form Validation
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. CUSTOM CURSOR
    const cursor = document.querySelector('.cursor-glow');
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, select, .interactive-hover');

    // Only enable if device uses a pointer (mouse)
    if (window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
        });

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover-active'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover-active'));
        });
    }

    // 2. STICKY HEADER
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. SCROLL REVEAL ANIMATIONS (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial load animations (hero)
    const heroElements = document.querySelectorAll('.hero-content .fade-up');
    setTimeout(() => {
        heroElements.forEach(el => el.classList.add('visible'));
    }, 100);

    // Scroll reveal sections
    const scrollRevealSections = document.querySelectorAll('.scroll-reveal');
    scrollRevealSections.forEach(sec => revealObserver.observe(sec));


    // 4. FORM VALIDATION & HANDLING
    const form = document.getElementById('leadForm');
    const formSuccessmsg = document.getElementById('formSuccess');
    const submitBtn = form.querySelector('.submit-btn');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload
            
            let isValid = true;
            
            // Validate Name
            const name = document.getElementById('name');
            if(name.value.trim() === '') {
                showError(name);
                isValid = false;
            } else {
                hideError(name);
            }

            // Validate Email (Basic RegEx)
            const email = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(!emailRegex.test(email.value.trim())) {
                showError(email);
                isValid = false;
            } else {
                hideError(email);
            }

            // Validate Select
            const interest = document.getElementById('interest');
            if(interest.value === '') {
                showError(interest);
                isValid = false;
            } else {
                hideError(interest);
            }

            // Validate Message
            const message = document.getElementById('message');
            if(message.value.trim() === '') {
                showError(message);
                isValid = false;
            } else {
                hideError(message);
            }

            // If valid, simulate sending (Lead Management)
            if(isValid) {
                // UI state: Loading
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;

                // Simulate network request (2 seconds)
                setTimeout(() => {
                    submitBtn.classList.remove('loading');
                    form.style.display = 'none'; // Hide form
                    formSuccessmsg.classList.remove('hidden'); // Show success Message
                    
                    // Here we would normally send data to a backend or save to localStorage
                    const leadData = {
                        name: name.value,
                        email: email.value,
                        interest: interest.value,
                        message: message.value,
                        date: new Date().toISOString()
                    };
                    console.log('✔ Lead successfully captured:', leadData);
                    
                }, 2000);
            }
        });
    }

    function showError(inputElement) {
        inputElement.parentElement.classList.add('has-error');
    }

    function hideError(inputElement) {
        inputElement.parentElement.classList.remove('has-error');
    }

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================================================
    // LUCKYBASE BASIC PLAN - IMMERSIVE TOUR LOGIC
    // ==========================================================================
    
    const tourSteps = [
        {
            sel: '.hero-content',
            title: 'Bienvenido al Plan Basic',
            text: 'Diseño ultra-premium y copy magnético. Una portada preparada para lograr conversiones desde el primer segundo que un cliente entra a tu web.'
        },
        {
            sel: '.about-section',
            title: 'Retención de Usuarios',
            text: 'Animaciones de texto sutiles que aparecen mediante scroll. Ayuda a que el visitante lea toda la historia de tu marca sin aburrirse.'
        },
        {
            sel: '.services-section',
            title: 'Servicios Destacados',
            text: 'Arquitectura Glassmorphism interactiva. Al destacar tus servicios de esta manera, te separas automáticamente del 90% de tu competencia local.'
        },
        {
            sel: '.portfolio-section',
            title: 'Muestra tu Trabajo',
            text: 'El portafolio definitivo construido sobre rejillas responsivas. Listo para mostrar tus mejores proyectos con imágenes en alta resolución.'
        },
        {
            sel: '.contact-section',
            title: 'Tu Máquina de Ventas',
            text: 'Canal de captación funcional. Validación en tiempo real y protección antispam visual. Los leads volarán a tu bandeja de entrada.'
        }
    ];

    let currentStep = 0;
    const tourOverlay = document.getElementById('tourOverlay');
    const tourTooltip = document.getElementById('tourTooltip');
    const tourTitle = document.getElementById('tourTitle');
    const tourText = document.getElementById('tourText');
    const tourPrevBtn = document.getElementById('tourPrevBtn');
    const tourNextBtn = document.getElementById('tourNextBtn');
    const tourCloseBtn = document.getElementById('tourCloseBtn');
    const tourDotsContainer = document.getElementById('tourDots');
    const startTourBtn = document.getElementById('startTourBtn');
    let highlightedElement = null;

    // Create dots
    tourSteps.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'tour-dot';
        tourDotsContainer.appendChild(dot);
    });
    const tourDots = document.querySelectorAll('.tour-dot');

    function startTour() {
        currentStep = 0;
        document.body.style.overflow = 'hidden'; // Prevent global scroll temporarily
        tourOverlay.classList.remove('hidden');
        tourTooltip.classList.remove('hidden');
        
        // Slight delay to allow CSS to display:block before fading in
        setTimeout(() => {
            tourOverlay.classList.add('visible');
            renderStep();
        }, 50);
    }

    function renderStep() {
        const step = tourSteps[currentStep];
        
        // Remove highlight from previous
        if(highlightedElement) {
            highlightedElement.classList.remove('tour-highlight');
        }
        
        // Setup new highlight
        highlightedElement = document.querySelector(step.sel);
        if(highlightedElement) {
            highlightedElement.classList.add('tour-highlight');
            // Scroll to element gently
            highlightedElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // Update Tooltip Content
        tourTitle.textContent = step.title;
        tourText.textContent = step.text;
        
        // Update Dots
        tourDots.forEach((d, i) => d.classList.toggle('active', i === currentStep));

        // Update Buttons
        tourPrevBtn.disabled = currentStep === 0;
        if(currentStep === tourSteps.length - 1) {
            tourNextBtn.textContent = 'Terminar';
        } else {
            tourNextBtn.textContent = 'Siguiente';
        }

        // Position tooltip (Simple centered above/below logic could be added, but fixed is more stable)
        // We will keep tooltip fixed center-bottom for mobile, and near the object on desktop
        positionTooltip();
    }

    function positionTooltip() {
        if(!highlightedElement) return;
        tourTooltip.style.top = '';
        tourTooltip.style.left = '';
        tourTooltip.classList.add('visible');
    }

    function nextStep() {
        if(currentStep === tourSteps.length - 1) {
            closeTour();
        } else {
            tourTooltip.classList.remove('visible');
            setTimeout(() => {
                currentStep++;
                renderStep();
            }, 300); // Wait for fade out
        }
    }

    function prevStep() {
        if(currentStep > 0) {
            tourTooltip.classList.remove('visible');
            setTimeout(() => {
                currentStep--;
                renderStep();
            }, 300);
        }
    }

    function closeTour() {
        tourOverlay.classList.remove('visible');
        tourTooltip.classList.remove('visible');
        if(highlightedElement) {
            highlightedElement.classList.remove('tour-highlight');
        }
        document.body.style.overflow = ''; // Restore global scroll
        
        setTimeout(() => {
            tourOverlay.classList.add('hidden');
            tourTooltip.classList.add('hidden');
        }, 400); // Wait for transition
    }

    if(startTourBtn) startTourBtn.addEventListener('click', startTour);
    if(tourNextBtn) tourNextBtn.addEventListener('click', nextStep);
    if(tourPrevBtn) tourPrevBtn.addEventListener('click', prevStep);
    if(tourCloseBtn) tourCloseBtn.addEventListener('click', closeTour);
    
    // START AUTOMATICALLY FOR ONBOARDING
    setTimeout(() => {
        startTour();
    }, 500);

    // Recalculate positions on scroll or resize during tour
    window.addEventListener('resize', () => {
        if(tourOverlay.classList.contains('visible')) positionTooltip();
    });
    window.addEventListener('scroll', () => {
        if(tourOverlay.classList.contains('visible')) positionTooltip();
    });

});
