/**
 * Point4 Studios - Main JavaScript
 * Handles theme toggle, language switching, mobile menu, and form interactions
 */

// ============================================
// Translation Data
// ============================================

const translations = {
    de: {
        // Navigation
        'nav.services': 'Leistungen',
        'nav.about': 'Über uns',
        'nav.process': 'Prozess',
        'nav.clients': 'Kunden',
        'nav.contact': 'Erstgespräch buchen',
        
        // Hero
        'hero.badge': 'Point4 Studios GmbH',
        'hero.title1': 'KI & Software',
        'hero.title2': 'für österreichische',
        'hero.title3': 'KMUs',
        'hero.subtitle': 'Wir helfen inhabergeführten Unternehmen, KI sinnvoll einzusetzen, Prozesse zu automatisieren und digital effizienter zu arbeiten – ohne Hype, mit greifbaren Ergebnissen.',
        'hero.ctaPrimary': 'Unverbindliches Erstgespräch',
        'hero.ctaSecondary': 'Mehr erfahren',
        'hero.scroll': 'Scroll',
        
        // Services
        'services.label': 'Leistungen',
        'services.title': 'Was wir für Sie tun',
        'services.subtitle': 'Praxisnahe Lösungen für Unternehmen, die modernisieren wollen – ohne Hype, mit echtem Mehrwert.',
        
        'services.strategy.title': 'Strategie',
        'services.strategy.desc': 'KI-Effizienz-Audits und praxisnahe Strategieberatung. Wir identifizieren Potenziale und erstellen einen klaren Fahrplan.',
        'services.strategy.f1': 'KI-Potenzialanalyse',
        'services.strategy.f2': 'Prozessoptimierung',
        'services.strategy.f3': 'Implementierungsplan',
        
        'services.software.title': 'Software',
        'services.software.desc': 'Maßgeschneiderte Softwarelösungen und digitale Systeme. Von der Konzeption bis zur erfolgreichen Umsetzung.',
        'services.software.f1': 'Webentwicklung',
        'services.software.f2': 'Interne Tools',
        'services.software.f3': 'Systemintegration',
        
        'services.ai.title': 'KI-Lösungen',
        'services.ai.desc': 'Praktische KI-Integration in Ihre Arbeitsabläufe. Wir machen KI nutzbar – sicher, effizient und nachvollziehbar.',
        'services.ai.f1': 'KI-Tool-Implementierung',
        'services.ai.f2': 'Automatisierung',
        'services.ai.f3': 'Workflow-Optimierung',
        
        'services.growth.title': 'Wachstum',
        'services.growth.desc': 'Digitale Präsenz und Trainings für Ihr Team. Wir begleiten Sie auf dem Weg zu nachhaltigem Wachstum.',
        'services.growth.f1': 'Team-Trainings',
        'services.growth.f2': 'Digitale Präsenz',
        'services.growth.f3': 'Content-Strategie',
        
        // About
        'about.label': 'Über uns',
        'about.title': 'Warum Point4 Studios?',
        'about.lead': 'Wir sind Ihr lokaler Partner für praktische KI-Adoption und digitale Transformation – mit Fokus auf echte Ergebnisse statt Hype.',
        'about.p1': 'Point4 Studios verbindet technische Expertise mit pragmatischem Geschäftsverständnis. Wir sprechen keine Buzzwords – wir liefern Lösungen, die funktionieren.',
        'about.p2': 'Unser Ansatz ist partnerschaftlich: Wir bilden Ihr Team aus, statt Abhängigkeiten zu schaffen. Wir denken langfristig und bauen Beziehungen auf, die halten.',
        
        'about.values.practical.title': 'Praxisnah',
        'about.values.practical.desc': 'Was heute funktioniert, nicht was morgen vielleicht möglich ist.',
        'about.values.partnership.title': 'Partnerschaftlich',
        'about.values.partnership.desc': 'Langfristige Beziehungen statt Einmal-Projekte.',
        'about.values.competent.title': 'Kompetent',
        'about.values.competent.desc': 'Erfahrene Experten, klare Kommunikation.',
        'about.values.local.title': 'Lokal verankert',
        'about.values.local.desc': 'Wien-basiert, persönlich erreichbar.',
        
        'about.stats.years': '10+',
        'about.stats.yearsLabel': 'Jahre Erfahrung',
        'about.stats.focus': '100%',
        'about.stats.focusLabel': 'Fokus auf KMU',
        'about.stats.approach': '0',
        'about.stats.approachLabel': 'Buzzwords',
        
        // Process
        'process.label': 'Prozess',
        'process.title': 'So arbeiten wir',
        'process.subtitle': 'Ein bewährter Ansatz für erfolgreiche Projekte – von der ersten Analyse bis zur kontinuierlichen Verbesserung.',
        
        'process.step1.title': 'Verstehen',
        'process.step1.desc': 'Wir analysieren Ihre aktuellen Abläufe, identifizieren Potenziale und verstehen Ihre spezifischen Herausforderungen.',
        'process.step2.title': 'Planen',
        'process.step2.desc': 'Gemeinsam erstellen wir einen klaren Fahrplan mit definierten Zielen, Zeitrahmen und messbaren Erfolgskriterien.',
        'process.step3.title': 'Umsetzen',
        'process.step3.desc': 'Wir implementieren die Lösungen Schritt für Schritt, mit regelmäßigem Feedback und transparenter Kommunikation.',
        'process.step4.title': 'Verbessern',
        'process.step4.desc': 'Nach dem Launch optimieren wir kontinuierlich, schulen Ihr Team und sorgen für nachhaltigen Erfolg.',
        
        // Clients
        'clients.label': 'Kunden',
        'clients.title': 'Für wen wir arbeiten',
        'clients.subtitle': 'Wir sind spezialisiert auf inhabergeführte KMUs in Österreich – Unternehmen mit klaren Zielen, die praktische Lösungen suchen.',
        
        'clients.sme.title': 'Lokale Servicebetriebe',
        'clients.sme.desc': 'Reinigungsdienste, Facility Management, Sicherheitsdienste – Unternehmen, die ihre Administration effizienter gestalten wollen.',
        'clients.service.title': 'Handwerk & Gewerbe',
        'clients.service.desc': 'Elektriker, Installateure, Schreiner, Maler – Handwerksbetriebe, die digitale Prozesse für mehr Effizienz nutzen wollen.',
        'clients.growth.title': 'Umzug & Logistik',
        'clients.growth.desc': 'Umzugsunternehmen und Logistiker, die ihre Abläufe optimieren, Kundenkommunikation verbessern und wachsen wollen.',
        'clients.transform.title': 'Healthcare & Praxen',
        'clients.transform.desc': 'Ärzte, Therapeuten und kleinere medizinische Einrichtungen, die administrative Abläufe digitalisieren möchten.',
        
        // Contact
        'contact.label': 'Kontakt',
        'contact.title': 'Starten wir gemeinsam',
        'contact.lead': 'In einem unverbindlichen Erstgespräch besprechen wir Ihre aktuellen Herausforderungen und zeigen Ihnen konkrete Potenziale – ohne Verpflichtung, mit ehrlicher Einschätzung.',
        
        'contact.emailLabel': 'E-Mail',
        'contact.locationLabel': 'Standort',
        'contact.locationValue': 'Wien, Österreich',
        'contact.responseLabel': 'Antwortzeit',
        'contact.responseValue': 'In 24h',
        
        // Form
        'form.name': 'Name *',
        'form.email': 'E-Mail *',
        'form.company': 'Unternehmen',
        'form.message': 'Ihre Herausforderung oder Ziel *',
        'form.privacy1': 'Ich stimme der Verarbeitung meiner Daten gemäß der ',
        'form.privacyLink': 'Datenschutzerklärung',
        'form.privacy2': ' zu. *',
        'form.submit': 'Erstgespräch anfragen',
        'form.successTitle': 'Anfrage gesendet!',
        'form.successText': 'Vielen Dank für Ihre Anfrage. Wir melden uns innerhalb von 24 Stunden bei Ihnen, um ein Erstgespräch zu vereinbaren.',
        
        // Footer
        'footer.tagline': 'Strategy. Software. Growth.',
        'footer.description': 'Ihr Partner für praktische KI-Adoption und digitale Transformation in Wien.',
        'footer.navTitle': 'Navigation',
        'footer.legalTitle': 'Rechtliches',
        'footer.imprint': 'Impressum',
        'footer.privacy': 'Datenschutz',
        'footer.language': 'Sprache:',
        'footer.theme': 'Theme:',
        'footer.darkMode': 'Dunkel',
        'footer.lightMode': 'Hell',
        'footer.rights': 'Alle Rechte vorbehalten.'
    },
    
    en: {
        // Navigation
        'nav.services': 'Services',
        'nav.about': 'About',
        'nav.process': 'Process',
        'nav.clients': 'Clients',
        'nav.contact': 'Book a call',
        
        // Hero
        'hero.badge': 'Point4 Studios GmbH',
        'hero.title1': 'AI & Software',
        'hero.title2': 'for Austrian',
        'hero.title3': 'SMEs',
        'hero.subtitle': 'We help owner-managed businesses implement AI effectively, automate processes, and work more efficiently – no hype, tangible results.',
        'hero.ctaPrimary': 'Free initial consultation',
        'hero.ctaSecondary': 'Learn more',
        'hero.scroll': 'Scroll',
        
        // Services
        'services.label': 'Services',
        'services.title': 'What we do for you',
        'services.subtitle': 'Practical solutions for companies that want to modernize – no hype, real value.',
        
        'services.strategy.title': 'Strategy',
        'services.strategy.desc': 'AI efficiency audits and practical strategy consulting. We identify potential and create a clear roadmap.',
        'services.strategy.f1': 'AI Potential Analysis',
        'services.strategy.f2': 'Process Optimization',
        'services.strategy.f3': 'Implementation Plan',
        
        'services.software.title': 'Software',
        'services.software.desc': 'Tailored software solutions and digital systems. From concept to successful implementation.',
        'services.software.f1': 'Web Development',
        'services.software.f2': 'Internal Tools',
        'services.software.f3': 'System Integration',
        
        'services.ai.title': 'AI Solutions',
        'services.ai.desc': 'Practical AI integration into your workflows. We make AI usable – safe, efficient, and comprehensible.',
        'services.ai.f1': 'AI Tool Implementation',
        'services.ai.f2': 'Automation',
        'services.ai.f3': 'Workflow Optimization',
        
        'services.growth.title': 'Growth',
        'services.growth.desc': 'Digital presence and training for your team. We accompany you on the path to sustainable growth.',
        'services.growth.f1': 'Team Training',
        'services.growth.f2': 'Digital Presence',
        'services.growth.f3': 'Content Strategy',
        
        // About
        'about.label': 'About us',
        'about.title': 'Why Point4 Studios?',
        'about.lead': 'We are your local partner for practical AI adoption and digital transformation – focused on real results, not hype.',
        'about.p1': 'Point4 Studios combines technical expertise with pragmatic business understanding. We don\'t speak buzzwords – we deliver solutions that work.',
        'about.p2': 'Our approach is partnership-based: We train your team instead of creating dependencies. We think long-term and build relationships that last.',
        
        'about.values.practical.title': 'Practical',
        'about.values.practical.desc': 'What works today, not what might be possible tomorrow.',
        'about.values.partnership.title': 'Partnership',
        'about.values.partnership.desc': 'Long-term relationships, not one-off projects.',
        'about.values.competent.title': 'Competent',
        'about.values.competent.desc': 'Experienced experts, clear communication.',
        'about.values.local.title': 'Locally rooted',
        'about.values.local.desc': 'Vienna-based, personally accessible.',
        
        'about.stats.years': '10+',
        'about.stats.yearsLabel': 'Years experience',
        'about.stats.focus': '100%',
        'about.stats.focusLabel': 'SME focus',
        'about.stats.approach': '0',
        'about.stats.approachLabel': 'Buzzwords',
        
        // Process
        'process.label': 'Process',
        'process.title': 'How we work',
        'process.subtitle': 'A proven approach for successful projects – from initial analysis to continuous improvement.',
        
        'process.step1.title': 'Understand',
        'process.step1.desc': 'We analyze your current workflows, identify potential, and understand your specific challenges.',
        'process.step2.title': 'Plan',
        'process.step2.desc': 'Together we create a clear roadmap with defined goals, timelines, and measurable success criteria.',
        'process.step3.title': 'Build',
        'process.step3.desc': 'We implement solutions step by step, with regular feedback and transparent communication.',
        'process.step4.title': 'Improve',
        'process.step4.desc': 'After launch, we continuously optimize, train your team, and ensure sustainable success.',
        
        // Clients
        'clients.label': 'Clients',
        'clients.title': 'Who we work for',
        'clients.subtitle': 'We specialize in owner-managed SMEs in Austria – businesses with clear goals seeking practical solutions.',
        
        'clients.sme.title': 'Local Service Businesses',
        'clients.sme.desc': 'Cleaning services, facility management, security services – businesses looking to streamline administration.',
        'clients.service.title': 'Crafts & Trades',
        'clients.service.desc': 'Electricians, plumbers, carpenters, painters – craft businesses using digital processes for more efficiency.',
        'clients.growth.title': 'Moving & Logistics',
        'clients.growth.desc': 'Moving companies and logistics providers looking to optimize operations, improve customer communication, and grow.',
        'clients.transform.title': 'Healthcare & Practices',
        'clients.transform.desc': 'Doctors, therapists, and smaller medical facilities looking to digitize administrative processes.',
        
        // Contact
        'contact.label': 'Contact',
        'contact.title': 'Let\'s start together',
        'contact.lead': 'In a no-obligation initial consultation, we discuss your current challenges and show you concrete potential – no commitment, honest assessment.',
        
        'contact.emailLabel': 'Email',
        'contact.locationLabel': 'Location',
        'contact.locationValue': 'Vienna, Austria',
        'contact.responseLabel': 'Response time',
        'contact.responseValue': 'In 24h',
        
        // Form
        'form.name': 'Name *',
        'form.email': 'Email *',
        'form.company': 'Company',
        'form.message': 'Your challenge or goal *',
        'form.privacy1': 'I agree to the processing of my data according to the ',
        'form.privacyLink': 'Privacy Policy',
        'form.privacy2': '. *',
        'form.submit': 'Request consultation',
        'form.successTitle': 'Request sent!',
        'form.successText': 'Thank you for your inquiry. We will contact you within 24 hours to arrange an initial consultation.',
        
        // Footer
        'footer.tagline': 'Strategy. Software. Growth.',
        'footer.description': 'Your partner for practical AI adoption and digital transformation in Vienna.',
        'footer.navTitle': 'Navigation',
        'footer.legalTitle': 'Legal',
        'footer.imprint': 'Imprint',
        'footer.privacy': 'Privacy',
        'footer.language': 'Language:',
        'footer.theme': 'Theme:',
        'footer.darkMode': 'Dark',
        'footer.lightMode': 'Light',
        'footer.rights': 'All rights reserved.'
    }
};

// ============================================
// Application State
// ============================================

const state = {
    language: localStorage.getItem('p4s-language') || 'de',
    theme: localStorage.getItem('p4s-theme') || 'dark'
};

// ============================================
// DOM Elements
// ============================================

const elements = {
    html: document.documentElement,
    header: document.getElementById('header'),
    nav: document.getElementById('nav'),
    mobileMenuToggle: document.getElementById('mobileMenuToggle'),
    langToggle: document.getElementById('langToggle'),
    themeToggle: document.getElementById('themeToggle'),
    footerLangToggle: document.getElementById('footerLangToggle'),
    footerThemeToggle: document.getElementById('footerThemeToggle'),
    contactForm: document.getElementById('contactForm'),
    formSuccess: document.getElementById('formSuccess'),
    currentYear: document.getElementById('currentYear')
};

// ============================================
// Theme Management
// ============================================

function initTheme() {
    // Apply saved theme
    elements.html.setAttribute('data-theme', state.theme);
    updateThemeUI();
}

function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    elements.html.setAttribute('data-theme', state.theme);
    localStorage.setItem('p4s-theme', state.theme);
    updateThemeUI();
}

function updateThemeUI() {
    const themeText = state.theme === 'dark' ? 
        translations[state.language]['footer.darkMode'] : 
        translations[state.language]['footer.lightMode'];
    
    const footerThemeCurrent = document.querySelector('.footer-theme-current');
    if (footerThemeCurrent) {
        footerThemeCurrent.textContent = themeText;
    }
}

// ============================================
// Language Management
// ============================================

function initLanguage() {
    // Apply saved language
    elements.html.setAttribute('lang', state.language);
    updateContent();
    updateLanguageUI();
}

function toggleLanguage() {
    state.language = state.language === 'de' ? 'en' : 'de';
    elements.html.setAttribute('lang', state.language);
    localStorage.setItem('p4s-language', state.language);
    updateContent();
    updateLanguageUI();
    updateThemeUI(); // Update theme text in new language
}

function updateContent() {
    const t = translations[state.language];
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            el.textContent = t[key];
        }
    });
}

function updateLanguageUI() {
    const langCurrent = document.querySelector('.lang-current');
    const langAlt = document.querySelector('.lang-alt');
    const footerLangCurrent = document.querySelector('.footer-lang-current');
    
    if (langCurrent) langCurrent.textContent = state.language.toUpperCase();
    if (langAlt) langAlt.textContent = state.language === 'de' ? 'EN' : 'DE';
    if (footerLangCurrent) {
        footerLangCurrent.textContent = state.language === 'de' ? 'Deutsch' : 'English';
    }
}

// ============================================
// Mobile Menu
// ============================================

function toggleMobileMenu() {
    elements.nav.classList.toggle('active');
    elements.mobileMenuToggle.classList.toggle('active');
}

function closeMobileMenu() {
    elements.nav.classList.remove('active');
    elements.mobileMenuToggle.classList.remove('active');
}

// ============================================
// Header Scroll Effect
// ============================================

function handleScroll() {
    if (window.scrollY > 50) {
        elements.header.classList.add('header-scrolled');
    } else {
        elements.header.classList.remove('header-scrolled');
    }
}

// ============================================
// Form Handling
// ============================================

function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(elements.contactForm);
    
    // Basic client-side validation
    const name = formData.get('name')?.trim();
    const email = formData.get('email')?.trim();
    const message = formData.get('message')?.trim();
    const privacy = formData.get('privacy');
    
    if (!name || !email || !message || !privacy) {
        alert(state.language === 'de' ? 
            'Bitte füllen Sie alle Pflichtfelder aus.' : 
            'Please fill in all required fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert(state.language === 'de' ? 
            'Bitte geben Sie eine gültige E-Mail-Adresse ein.' : 
            'Please enter a valid email address.');
        return;
    }
    
    // Submit form via AJAX
    fetch('contact.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showFormSuccess();
        } else {
            alert(data.message || (state.language === 'de' ? 
                'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.' : 
                'An error occurred. Please try again later.'));
        }
    })
    .catch(error => {
        console.error('Form submission error:', error);
        alert(state.language === 'de' ? 
            'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut oder kontaktieren Sie uns direkt per E-Mail.' : 
            'An error occurred. Please try again later or contact us directly by email.');
    });
}

function showFormSuccess() {
    elements.contactForm.style.display = 'none';
    elements.formSuccess.classList.add('active');
}

// ============================================
// Smooth Scroll
// ============================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                closeMobileMenu();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// Scroll Animations
// ============================================

function initScrollAnimations() {
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        /* Base animation states */
        .animate-on-scroll {
            opacity: 0;
            will-change: opacity, transform;
        }
        
        /* Fade up animation */
        .fade-up {
            transform: translateY(40px);
        }
        
        /* Fade in from left */
        .fade-left {
            transform: translateX(-40px);
        }
        
        /* Fade in from right */
        .fade-right {
            transform: translateX(40px);
        }
        
        /* Scale up animation */
        .scale-up {
            transform: scale(0.9);
        }
        
        /* Blur in animation */
        .blur-in {
            filter: blur(10px);
            transform: scale(0.95);
        }
        
        /* Active animation state */
        .animate-on-scroll.animated {
            opacity: 1;
            transform: translate(0) scale(1);
            filter: blur(0);
        }
        
        /* Stagger children animations */
        .stagger-children > * {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .stagger-children.animated > *:nth-child(1) { transition-delay: 0ms; }
        .stagger-children.animated > *:nth-child(2) { transition-delay: 100ms; }
        .stagger-children.animated > *:nth-child(3) { transition-delay: 200ms; }
        .stagger-children.animated > *:nth-child(4) { transition-delay: 300ms; }
        .stagger-children.animated > *:nth-child(5) { transition-delay: 400ms; }
        .stagger-children.animated > *:nth-child(6) { transition-delay: 500ms; }
        
        .stagger-children.animated > * {
            opacity: 1;
            transform: translateY(0);
        }
        
        /* Stats counter animation */
        .stat-number {
            display: inline-block;
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .stat-number.animated {
            opacity: 1;
            transform: translateY(0);
        }
        
        /* Section label animation */
        .section-label {
            opacity: 0;
            transform: translateX(-20px);
            transition: opacity 0.5s ease, transform 0.5s ease;
        }
        
        .section-label.animated {
            opacity: 1;
            transform: translateX(0);
        }
        
        /* Glow pulse animation */
        @keyframes glowPulse {
            0%, 100% { opacity: 0.4; }
            50% { opacity: 0.7; }
        }
        
        .hero-glow {
            animation: glowPulse 4s ease-in-out infinite;
        }
        
        /* Gradient shift animation */
        @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        
        .btn-primary {
            background-size: 200% 200%;
        }
        
        .btn-primary:hover {
            animation: gradientShift 2s ease infinite;
        }
        
        /* Smooth transitions */
        .animate-on-scroll,
        .stagger-children > *,
        .stat-number,
        .section-label {
            transition-duration: 0.7s;
            transition-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
    `;
    document.head.appendChild(style);
    
    // Create observer with different thresholds
    const createObserver = (threshold, rootMargin = '0px') => {
        return new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    // Unobserve after animation for performance
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold, rootMargin });
    };
    
    const earlyObserver = createObserver(0.1, '50px');
    const standardObserver = createObserver(0.2);
    const lateObserver = createObserver(0.5);
    
    // Animate section headers
    document.querySelectorAll('.section-header').forEach(header => {
        header.classList.add('animate-on-scroll', 'fade-up');
        standardObserver.observe(header);
    });
    
    // Animate section labels
    document.querySelectorAll('.section-label').forEach(label => {
        label.classList.add('animate-on-scroll', 'fade-left');
        earlyObserver.observe(label);
    });
    
    // Animate service cards with stagger
    const servicesGrid = document.querySelector('.services-grid');
    if (servicesGrid) {
        servicesGrid.classList.add('stagger-children');
        standardObserver.observe(servicesGrid);
    }
    
    // Animate about content
    const aboutContent = document.querySelector('.about-content');
    if (aboutContent) {
        aboutContent.classList.add('animate-on-scroll', 'fade-left');
        standardObserver.observe(aboutContent);
    }
    
    const aboutVisual = document.querySelector('.about-visual');
    if (aboutVisual) {
        aboutVisual.classList.add('animate-on-scroll', 'fade-right');
        standardObserver.observe(aboutVisual);
    }
    
    // Animate stats
    document.querySelectorAll('.stat-card').forEach((stat, index) => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(30px)';
        stat.style.transition = `opacity 0.6s ease ${index * 100}ms, transform 0.6s ease ${index * 100}ms`;
        standardObserver.observe(stat);
        
        // Watch for animation to trigger stat counter
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    stat.style.opacity = '1';
                    stat.style.transform = 'translateY(0)';
                    animateCounter(stat.querySelector('.stat-number'));
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(stat);
    });
    
    // Animate process steps with stagger
    const processSteps = document.querySelector('.process-steps');
    if (processSteps) {
        processSteps.classList.add('stagger-children');
        standardObserver.observe(processSteps);
    }
    
    // Animate client cards with stagger
    const clientsGrid = document.querySelector('.clients-grid');
    if (clientsGrid) {
        clientsGrid.classList.add('stagger-children');
        standardObserver.observe(clientsGrid);
    }
    
    // Animate contact section
    const contactInfo = document.querySelector('.contact-info');
    const contactForm = document.querySelector('.contact-form-wrapper');
    if (contactInfo) {
        contactInfo.classList.add('animate-on-scroll', 'fade-left');
        standardObserver.observe(contactInfo);
    }
    if (contactForm) {
        contactForm.classList.add('animate-on-scroll', 'fade-right');
        standardObserver.observe(contactForm);
    }
    
    // Animate hero content with blur effect
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.classList.add('animate-on-scroll', 'blur-in');
        heroContent.style.transition = 'opacity 1s ease, transform 1s ease, filter 1s ease';
        setTimeout(() => {
            heroContent.classList.add('animated');
        }, 200);
    }
    
    // Animate footer
    const footer = document.querySelector('.footer');
    if (footer) {
        footer.classList.add('animate-on-scroll', 'fade-up');
        earlyObserver.observe(footer);
    }
}

// Counter animation for stats
function animateCounter(element) {
    if (!element) return;
    
    const text = element.textContent;
    const number = parseInt(text);
    const suffix = text.replace(/[0-9]/g, '');
    
    if (isNaN(number)) return;
    
    const duration = 2000;
    const startTime = performance.now();
    const startValue = 0;
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (easeOutQuart)
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        const currentValue = Math.floor(startValue + (number - startValue) * easeProgress);
        
        element.textContent = currentValue + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// ============================================
// Initialize
// ============================================

function init() {
    // Set current year
    if (elements.currentYear) {
        elements.currentYear.textContent = new Date().getFullYear();
    }
    
    // Initialize theme and language
    initTheme();
    initLanguage();
    
    // Event listeners
    elements.themeToggle.addEventListener('click', toggleTheme);
    elements.langToggle.addEventListener('click', toggleLanguage);
    
    if (elements.footerThemeToggle) {
        elements.footerThemeToggle.addEventListener('click', toggleTheme);
    }
    if (elements.footerLangToggle) {
        elements.footerLangToggle.addEventListener('click', toggleLanguage);
    }
    
    if (elements.mobileMenuToggle) {
        elements.mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Close mobile menu when clicking nav links
    document.querySelectorAll('.nav-list a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Scroll handler
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    
    // Form handling
    if (elements.contactForm) {
        elements.contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Smooth scroll
    initSmoothScroll();
    
    // Scroll animations
    initScrollAnimations();
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Re-initialize on page show (for back button)
window.addEventListener('pageshow', () => {
    initTheme();
    initLanguage();
});
