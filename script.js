/**
 * Point4 Studios - Main JavaScript
 * Handles language switching, mobile menu, and form interactions
 */

// ============================================
// Translation Data
// ============================================

const translations = {
    de: {
        // Navigation
        'nav.home': 'Home',
        'a11y.skip': 'Zum Inhalt springen',
        'nav.services': 'Leistungen',
        'nav.about': 'Über uns',
        'nav.why': 'Warum mit uns',
        'nav.process': 'Prozess',
        'nav.clients': 'Kunden',
        'nav.contact': 'Kontakt',
        
        // Hero
        'hero.badge': 'Point4 Studios GmbH',
        'hero.title1': 'Prozesse automatisieren.',
        'hero.title2': 'Effizienter arbeiten.',
        'hero.subtitle': 'Wir helfen KMUs, manuelle Arbeit durch intelligente Systeme zu ersetzen.',
        'hero.tagline': 'Von Webseiten bis zu internen Tools und Automatisierungen.',
        'hero.ctaPrimary': 'Erstgespräch buchen',
        'hero.ctaSecondary': 'Mehr erfahren',
        'hero.feature1.title': 'Weniger manuelle Arbeit',
        'hero.feature1.desc': 'Wiederkehrende Aufgaben automatisieren',
        'hero.feature2.title': 'Klare digitale Abläufe',
        'hero.feature2.desc': 'Tools und Prozesse, die zusammenarbeiten',
        'hero.feature3.title': 'Verständliche Technologie',
        'hero.feature3.desc': 'Lösungen, die Ihr Team wirklich nutzt',
        'hero.feature4.title': 'Langfristige Unterstützung',
        'hero.feature4.desc': 'Weiterentwicklung statt Projektende',
        
        // Services
        'services.laptop.imgSrc': 'assets/point4LaptopDE.png',
        'services.tag': 'LEISTUNGEN',
        'services.title': 'Lösungen, die mit Ihrem Unternehmen ',
        'services.titleHighlight': 'mitwachsen.',
        'services.subtitle': 'Von der professionellen Webseite bis zu internen Tools und Automatisierungen. Wir bauen digitale Systeme, die Ihren Alltag vereinfachen.',
        'services.claim': 'Kein Projekt zu klein. Nur Lösungen, die Sinn machen.',
        
        'services.web.tag': '',
        'services.web.title': 'Moderne Webseiten für KMUs',
        'services.web.desc': 'Schnelle, professionelle Webseiten, die Vertrauen schaffen und Ihr Unternehmen modern präsentieren.',
        'services.web.l1': 'Unternehmenswebseiten',
        'services.web.l2': 'Landingpages',
        'services.web.l3': 'Wartung & Betreuung',
        'services.web.link': 'Mehr erfahren',
        
        'services.auto.tag': 'PROZESSAUTOMATISIERUNG',
        'services.auto.title': 'Prozessautomatisierung',
        'services.auto.desc': 'Wiederkehrende Aufgaben automatisieren und Abläufe effizienter gestalten.',
        'services.auto.link': 'Mehr erfahren',
        
        'services.ki.tag': 'Intelligente Workflows',
        'services.ki.title': 'KI-gestützte Workflows',
        'services.ki.desc': 'Weniger suchen. Weniger kopieren. Mehr Übersicht im Alltag.',
        'services.ki.link': 'Mehr erfahren',
        
        'services.tools.tag': 'INTERNE TOOLS',
        'services.tools.title': 'Interne Tools',
        'services.tools.desc': 'Software, die zu Ihren Abläufen passt, statt Prozesse an Tools anzupassen.',
        'services.tools.link': 'Mehr erfahren',
        
        'services.support.tag': 'LANGFRISTIGE BETREUUNG',
        'services.support.title': 'Langfristige Betreuung',
        'services.support.desc': 'Weiterentwicklung statt Projektende. Wir bleiben langfristig an Ihrer Seite.',
        'services.support.link': 'Mehr erfahren',
        
        'services.footer.title': 'Kein Projekt zu klein. Keine unnötige Komplexität.',
        'services.footer.text': 'Kleine Projekte. Große Sorgfalt. Klare Lösungen.',
        'services.footer.link': 'Sprechen wir über Ihr Projekt',
        
        // About
        'about.label': 'ÜBER UNS',
        'about.titleLine1': 'Wir bauen digitale Systeme,',
        'about.titleLine2': 'die Unternehmen wirklich',
        'about.titleAccent': 'Arbeit abnehmen.',
        'about.subtitle1': 'Wir sind ein kleines Team mit einer klaren Mission:',
        'about.subtitle2': 'Technologie sinnvoll einsetzen, Prozesse vereinfachen und Menschen befähigen.',
        'about.team.marvin.name': 'Marvin Eder',
        'about.team.marvin.role': 'Co-Founder · Kundenkontakt & Strategie',
        'about.team.marvin.bio1': 'Bevor ich eine Zeile Code schreibe, frage ich erst einmal. Fast zehn Jahre Selbstständigkeit in verschiedenen Branchen haben mir gezeigt: Die beste Lösung entsteht, wenn man versteht, wie ein Unternehmen wirklich tickt.',
        'about.team.marvin.bio2': 'Ich pflege den direkten Kontakt, höre zu und entwickle dann das, das auch im Alltag funktioniert.',
        
        'about.team.max.name': 'Damian Kawalec',
        'about.team.max.role': 'Co-Founder · Entwicklung & Systeme',
        'about.team.max.bio1': 'Gute Software merkt man nicht daran, wie komplex sie ist, sondern daran, wie einfach sie den Alltag macht.',
        'about.team.max.bio2': 'Ich liebe saubere Architektur, durchdachte Systeme und Lösungen, die skalieren.',
        
        // Trust
        'trust.label': 'Vertrauen',
        'trust.title1': 'Das',
        'trust.titleAccent': 'unterscheidet',
        'trust.title2': 'uns.',
        'trust.lead': 'Konkrete Vorteile statt vager Versprechen.',
        'trust.statement1.title': 'Direkter Kontakt mit Entwicklern',
        'trust.statement1.desc': 'Keine Account Manager, keine Outsourcing-Ketten. Sie sprechen mit den Menschen, die Ihre Lösung bauen.',
        'trust.statement2.title': 'Keine Enterprise-Komplexität',
        'trust.statement2.desc': 'Kurze Wege, schnelle Entscheidungen, direkte Kommunikation. So funktioniert Partnerschaft.',
        'trust.statement3.title': 'Wir kennen Ihre Realität',
        'trust.statement3.desc': 'Österreichischer Markt, KMU-Strukturen, praktische Anforderungen. Keine Theorie, sondern Erfahrung.',
        'trust.statement4.title': 'Technologie, die verständlich bleibt',
        'trust.statement4.desc': 'Wir erklären, was wir tun, ohne Fachchinesisch. Sie verstehen Ihre Lösung und können sie selbst steuern.',
        'trust.proof.years': 'Jahre Erfahrung',
        'trust.proof.focus': 'Fokus auf KMU',
        'trust.proof.buzzwords': 'Buzzwords',
        'trust.proof.locationNum': 'Wien',
        'trust.proof.location': 'Österreich',
        'trust.imageSrc': 'assets/point4WarumMitUnsGrafik.png',
        
        // Process
        'process.label': 'Prozess',
        'process.title': 'So läuft ein Projekt mit uns ab.',
        'process.subtitle': 'Klare Kommunikation, pragmatische Umsetzung und Lösungen, die im Alltag funktionieren.',
        
        'process.step1.title': 'Analyse',
        'process.step1.desc': 'Wir schauen uns Ihre aktuellen Abläufe gemeinsam an und verstehen Ihre Herausforderungen.',
        'process.step2.title': 'Potenziale erkennen',
        'process.step2.desc': 'Wir identifizieren manuelle Arbeit, doppelte Prozesse und unnötige Zeitfresser.',
        'process.step3.title': 'Lösung umsetzen',
        'process.step3.desc': 'Wir entwickeln Webseiten, interne Tools oder Automatisierungen, passend zu Ihrem Unternehmen.',
        'process.step4.title': 'Weiterentwickeln',
        'process.step4.desc': 'Nach dem Launch begleiten wir Sie weiter und optimieren gemeinsam Schritt für Schritt.',
        
        // Clients
        'clients.label': 'Kunden',
        'clients.title1': 'Weniger manuelle Arbeit.',
        'clients.titleAccent': 'Mehr Zeit',
        'clients.title2': 'fürs Wesentliche.',
        'clients.lead': 'Weniger manuelle Arbeit. Mehr Zeit für das, was wirklich zählt.',
        
        'clients.card1.title': 'Zu viele administrative Aufgaben',
        'clients.card1.desc': 'Angebote, E-Mails, Dokumentation und manuelle Abläufe kosten täglich wertvolle Zeit.',
        'clients.card1.link': 'Mehr erfahren',
        'clients.card2.title': 'Wiederkehrende Prozesse ohne Struktur',
        'clients.card2.desc': 'Informationen gehen verloren, Aufgaben werden doppelt gemacht und Abläufe bremsen das Wachstum.',
        'clients.card2.link': 'Mehr erfahren',
        'clients.card3.title': 'Teams mit zu wenig Zeit',
        'clients.card3.desc': 'Mitarbeiter verbringen Stunden mit Aufgaben, die längst automatisiert werden könnten.',
        'clients.card3.link': 'Mehr erfahren',
        'clients.card4.title': 'Unternehmen im Wachstum',
        'clients.card4.desc': 'Mit steigender Auslastung braucht es Prozesse, die skalierbar und effizient funktionieren.',
        'clients.card4.link': 'Mehr erfahren',
        
        'clients.cta.line1': 'Unser Fokus liegt nicht auf Tools.',
        'clients.cta.line2a': 'Sondern auf Lösungen, die ',
        'clients.cta.line2b': 'wirklich entlasten',
        'clients.cta.line2c': '.',
        'clients.cta.desc': 'Wir analysieren Ihre Prozesse, identifizieren Potenziale und setzen Lösungen um, die messbar Zeit sparen.',
        'clients.cta.button': 'Erstgespräch buchen',
        
        // Resource
        'resource.badge': 'Kostenloser Guide',
        'resource.title1': 'Wo AI in Unternehmen',
        'resource.titleAccent': 'wirklich',
        'resource.title2': 'Sinn macht.',
        'resource.desc': 'Ein kompakter Leitfaden mit 10 Fragen, die Ihnen helfen, Potenziale zu erkennen, Prioritäten zu setzen und AI praktisch im Unternehmen einzusetzen.',
        'resource.feature1': '10 strategische Fragen',
        'resource.feature2': 'Praxisnah & verständlich',
        'resource.feature3': 'Für KMUs in Österreich',
        'resource.cta': 'Guide herunterladen',
        'resource.ctaHref': 'assets/point4-ai-guide-de.pdf',
        'resource.trust': 'Kein Spam. Nur wertvolle Inhalte.',
        
        // Contact
        'contact.label': 'Kontakt',
        'contact.title1': 'Starten wir',
        'contact.titleAccent': 'gemeinsam.',
        'contact.lead': 'Ein unverbindliches Gespräch über Ihre Herausforderungen und konkrete Potenziale.',
        
        'contact.emailLabel': 'E-Mail',
        'contact.locationLabel': 'Standort',
        'contact.locationValue': 'Wien, Österreich',
        'contact.responseLabel': 'Antwortzeit',
        'contact.responseValue': 'In der Regel innerhalb von 24h',
        'contact.promise.title': 'Klarheit statt Hype.',
        'contact.promise.desc': 'Wir analysieren Ihre Situation und zeigen Ihnen konkrete, umsetzbare Möglichkeiten auf, transparent und auf Augenhöhe.',
        
        // Form
        'form.name': 'Name *',
        'form.email': 'E-Mail *',
        'form.company': 'Unternehmen',
        'form.message': 'Ihre Herausforderung oder Ziel *',
        'form.security': 'Ihre Daten werden vertraulich behandelt und nicht an Dritte weitergegeben.',
        'form.privacy1': 'Ich stimme der Verarbeitung meiner Daten gemäß der ',
        'form.privacyLink': 'Datenschutzerklärung',
        'form.privacy2': ' zu. *',
        'form.submit': 'Erstgespräch anfragen',
        'form.trust': 'Unverbindlich. Kostenfrei. Keine Verpflichtung.',
        'form.successTitle': 'Anfrage gesendet',
        'form.successText': 'Vielen Dank für Ihre Anfrage. Wir melden uns innerhalb von 24 Stunden bei Ihnen, um ein Erstgespräch zu vereinbaren.',
        
        // Footer
        'footer.tagline': 'Strategy. Software. Growth.',
        'footer.description': 'Ihr Partner für praktische KI-Adoption und digitale Transformation in Wien.',
        'footer.navTitle': 'Navigation',
        'footer.legalTitle': 'Rechtliches',
        'footer.imprint': 'Impressum',
        'footer.privacy': 'Datenschutz',
        'footer.language': 'Sprache:',

        'footer.rights': 'Alle Rechte vorbehalten.'
    },
    
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.services': 'Services',
        'nav.about': 'About',
        'nav.why': 'Why us',
        'nav.process': 'Process',
        'nav.clients': 'Clients',
        'nav.contact': 'Contact',
        
        // Hero
        'hero.badge': 'Point4 Studios GmbH',
        'hero.title1': 'Automate processes.',
        'hero.title2': 'Work efficiently.',
        'hero.subtitle': 'We help SMEs replace manual work with intelligent systems.',
        'hero.tagline': 'From websites to internal tools and automations.',
        'hero.ctaPrimary': 'Book a call',
        'hero.ctaSecondary': 'Learn more',
        'hero.feature1.title': 'Less Manual Work',
        'hero.feature1.desc': 'Automate recurring tasks',
        'hero.feature2.title': 'Clear Digital Workflows',
        'hero.feature2.desc': 'Tools and processes that work together',
        'hero.feature3.title': 'Understandable Technology',
        'hero.feature3.desc': 'Solutions your team actually uses',
        'hero.feature4.title': 'Long-term Support',
        'hero.feature4.desc': 'Continuous development instead of project end',
        
        // Services
        'services.laptop.imgSrc': 'assets/point4LaptopEN.png',
        'services.tag': 'SERVICES',
        'services.title': 'Solutions that ',
        'services.titleHighlight': 'grow with your business.',
        'services.subtitle': 'From professional websites to internal tools and automations. We build digital systems that simplify your day-to-day.',
        'services.claim': 'No project too small. Only solutions that make sense.',
        
        'services.web.tag': '',
        'services.web.title': 'Modern Websites for SMEs',
        'services.web.desc': 'Fast, professional websites that build trust and present your company in a modern light.',
        'services.web.l1': 'Corporate Websites',
        'services.web.l2': 'Landing Pages',
        'services.web.l3': 'Maintenance & Support',
        'services.web.link': 'Learn more',
        
        'services.auto.tag': 'PROCESS AUTOMATION',
        'services.auto.title': 'Process Automation',
        'services.auto.desc': 'Automate recurring tasks and make workflows more efficient.',
        'services.auto.link': 'Learn more',
        
        'services.ki.tag': 'Intelligent Workflows',
        'services.ki.title': 'AI-Assisted Workflows',
        'services.ki.desc': 'Less searching. Less copying. More clarity in your day-to-day.',
        'services.ki.link': 'Learn more',
        
        'services.tools.tag': 'INTERNAL TOOLS',
        'services.tools.title': 'Internal Tools',
        'services.tools.desc': 'Software that fits your workflows, instead of adapting processes to tools.',
        'services.tools.link': 'Learn more',
        
        'services.support.tag': 'LONG-TERM SUPPORT',
        'services.support.title': 'Long-Term Support',
        'services.support.desc': 'Continuous improvement instead of project end. We stay by your side for the long run.',
        'services.support.link': 'Learn more',
        
        'services.footer.title': 'No project too small. No unnecessary complexity.',
        'services.footer.text': 'Small projects. Great care. Clear solutions.',
        'services.footer.link': 'Let\'s talk about your project',
        
        // About
        'about.label': 'ABOUT US',
        'about.titleLine1': 'We build digital systems',
        'about.titleLine2': 'that actually take work off',
        'about.titleAccent': 'your plate.',
        'about.subtitle1': 'We are a small team with a clear mission:',
        'about.subtitle2': 'Use technology meaningfully, simplify processes, and empower people.',
        'about.team.marvin.name': 'Marvin Eder',
        'about.team.marvin.role': 'Co-Founder · Customer Relations & Strategy',
        'about.team.marvin.bio1': 'Before I write a single line of code, I ask first. Nearly ten years of self-employment across different industries have shown me: the best solution comes from understanding how a business actually works.',
        'about.team.marvin.bio2': 'I maintain direct contact, listen carefully, and then develop what truly works in day-to-day operations.',
        
        'about.team.max.name': 'Damian Kawalec',
        'about.team.max.role': 'Co-Founder · Development & Systems',
        'about.team.max.bio1': 'Good software is not measured by how complex it is, but by how simple it makes everyday life.',
        'about.team.max.bio2': 'I love clean architecture, thoughtful systems, and solutions that scale.',
        
        // Trust
        'trust.label': 'Trust',
        'trust.title1': 'What sets us',
        'trust.titleAccent': 'apart.',
        'trust.title2': '',
        'trust.lead': 'Concrete advantages instead of vague promises.',
        'trust.statement1.title': 'Direct contact with developers',
        'trust.statement1.desc': 'No account managers, no outsourcing chains. You speak to the people building your solution.',
        'trust.statement2.title': 'No enterprise complexity',
        'trust.statement2.desc': 'Short paths, fast decisions, direct communication. That\'s how partnership works.',
        'trust.statement3.title': 'We know your reality',
        'trust.statement3.desc': 'Austrian market, SME structures, practical requirements. No theory, just experience.',
        'trust.statement4.title': 'Technology that stays understandable',
        'trust.statement4.desc': 'We explain what we do, without jargon. You understand your solution and can control it yourself.',
        'trust.proof.years': 'Years experience',
        'trust.proof.focus': 'SME focus',
        'trust.proof.buzzwords': 'Buzzwords',
        'trust.proof.locationNum': 'Vienna',
        'trust.proof.location': 'Austria',
        'trust.imageSrc': 'assets/point4WhyWithUsGrafik.png',
        
        // Process
        'process.label': 'Process',
        'process.title': 'How projects work with us.',
        'process.subtitle': 'Clear communication, practical implementation and solutions that work in everyday business.',
        
        'process.step1.title': 'Analysis',
        'process.step1.desc': 'We review your current workflows together and understand your challenges.',
        'process.step2.title': 'Identify potential',
        'process.step2.desc': 'We identify manual work, duplicated processes and unnecessary inefficiencies.',
        'process.step3.title': 'Build the solution',
        'process.step3.desc': 'We develop websites, internal tools or automations tailored to your business.',
        'process.step4.title': 'Improve continuously',
        'process.step4.desc': 'After launch, we continue improving and optimizing together step by step.',
        
        // Clients
        'clients.label': 'Clients',
        'clients.title1': 'Less manual work.',
        'clients.titleAccent': 'More time',
        'clients.title2': 'for what matters.',
        'clients.lead': 'Less manual work. More time for what really matters.',
        
        'clients.card1.title': 'Too many administrative tasks',
        'clients.card1.desc': 'Quotes, emails, documentation and manual workflows cost valuable time every day.',
        'clients.card1.link': 'Learn more',
        'clients.card2.title': 'Recurring processes without structure',
        'clients.card2.desc': 'Information gets lost, tasks are duplicated and workflows slow down growth.',
        'clients.card2.link': 'Learn more',
        'clients.card3.title': 'Teams with too little time',
        'clients.card3.desc': 'Employees spend hours on tasks that could have been automated long ago.',
        'clients.card3.link': 'Learn more',
        'clients.card4.title': 'Companies in growth',
        'clients.card4.desc': 'With increasing workload, processes are needed that are scalable and efficient.',
        'clients.card4.link': 'Learn more',
        
        'clients.cta.line1': 'Our focus is not on tools.',
        'clients.cta.line2a': 'But on solutions that ',
        'clients.cta.line2b': 'really relieve',
        'clients.cta.line2c': '.',
        'clients.cta.desc': 'We analyze your processes, identify potential and implement solutions that measurably save time.',
        'clients.cta.button': 'Book a call',
        
        // Resource
        'resource.badge': 'Free Guide',
        'resource.title1': 'Where AI',
        'resource.titleAccent': 'actually',
        'resource.title2': 'makes sense for businesses.',
        'resource.desc': 'A compact guide with 10 questions to help you identify potential, set priorities, and implement AI practically in your business.',
        'resource.feature1': '10 strategic questions',
        'resource.feature2': 'Practical & understandable',
        'resource.feature3': 'For SMEs in Austria',
        'resource.cta': 'Download guide',
        'resource.ctaHref': 'assets/point4-ai-guide-en.pdf',
        'resource.trust': 'No spam. Only valuable content.',
        
        // Contact
        'contact.label': 'Contact',
        'contact.title1': 'Let\'s start',
        'contact.titleAccent': 'together.',
        'contact.lead': 'A no-obligation conversation about your challenges and concrete potential.',
        
        'contact.emailLabel': 'Email',
        'contact.locationLabel': 'Location',
        'contact.locationValue': 'Vienna, Austria',
        'contact.responseLabel': 'Response time',
        'contact.responseValue': 'Usually within 24h',
        'contact.promise.title': 'Clarity instead of hype.',
        'contact.promise.desc': 'We analyze your situation and show you concrete, actionable possibilities, transparent and on equal terms.',
        
        // Form
        'form.name': 'Name *',
        'form.email': 'Email *',
        'form.company': 'Company',
        'form.message': 'Your challenge or goal *',
        'form.security': 'Your data will be treated confidentially and not passed on to third parties.',
        'form.privacy1': 'I agree to the processing of my data according to the ',
        'form.privacyLink': 'Privacy Policy',
        'form.privacy2': '. *',
        'form.submit': 'Request consultation',
        'form.trust': 'Non-binding. Free of charge. No obligation.',
        'form.successTitle': 'Request sent',
        'form.successText': 'Thank you for your inquiry. We will contact you within 24 hours to arrange an initial consultation.',
        
        // Footer
        'footer.tagline': 'Strategy. Software. Growth.',
        'footer.description': 'Your partner for practical AI adoption and digital transformation in Vienna.',
        'footer.navTitle': 'Navigation',
        'footer.legalTitle': 'Legal',
        'footer.imprint': 'Imprint',
        'footer.privacy': 'Privacy',
        'footer.language': 'Language:',

        'footer.rights': 'All rights reserved.'
    }
};

// ============================================
// Application State
// ============================================

const state = {
    language: localStorage.getItem('p4s-language') || 'de'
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
    footerLangToggle: document.getElementById('footerLangToggle'),
    contactForm: document.getElementById('contactForm'),
    formSuccess: document.getElementById('formSuccess'),
    currentYear: document.getElementById('currentYear')
};

// ============================================
// Language Management
// ============================================

function initLanguage() {
    // Apply saved language
    elements.html.setAttribute('lang', state.language);
    updateContent();
    updateLanguageUI();

    // Sync hidden form language field
    const formLang = document.getElementById('formLang');
    if (formLang) formLang.value = state.language;
}

function toggleLanguage() {
    state.language = state.language === 'de' ? 'en' : 'de';
    elements.html.setAttribute('lang', state.language);
    localStorage.setItem('p4s-language', state.language);
    updateContent();
    updateLanguageUI();

    // Sync hidden form language field
    const formLang = document.getElementById('formLang');
    if (formLang) formLang.value = state.language;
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
    
    // Update all elements with data-i18n-href attribute
    document.querySelectorAll('[data-i18n-href]').forEach(el => {
        const key = el.getAttribute('data-i18n-href');
        if (t[key]) {
            el.href = t[key];
        }
    });
    
    // Update all elements with data-i18n-src attribute
    document.querySelectorAll('[data-i18n-src]').forEach(el => {
        const key = el.getAttribute('data-i18n-src');
        if (t[key]) {
            el.src = t[key];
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
// Header Scroll Effect & Active Nav (Intersection Observer)
// ============================================

let scrollRafId = null;
let lastScrollY = 0;

function handleScroll() {
    lastScrollY = window.scrollY;
    
    if (scrollRafId) return;
    
    scrollRafId = requestAnimationFrame(() => {
        scrollRafId = null;
        
        if (lastScrollY > 50) {
            elements.header.classList.add('header-scrolled');
        } else {
            elements.header.classList.remove('header-scrolled');
        }
        
        updateActiveNav();
    });
}

// ============================================
// Scroll Spy - Active Navigation
// ============================================

let cachedSections = [];
let cachedNavLinks = [];

function cacheNavData() {
    cachedSections = Array.from(document.querySelectorAll('section[id]')).map(s => ({
        id: s.id,
        top: s.offsetTop
    }));
    cachedNavLinks = Array.from(document.querySelectorAll('.nav-list a[href^="#"]'));
}

function updateActiveNav() {
    if (!cachedSections.length || !cachedNavLinks.length) return;
    
    const scrollPos = window.scrollY + 150;
    let activeId = null;
    
    for (let i = cachedSections.length - 1; i >= 0; i--) {
        if (scrollPos >= cachedSections[i].top) {
            activeId = cachedSections[i].id;
            break;
        }
    }
    
    if (!activeId && window.scrollY < 100) {
        activeId = 'hero';
    }
    
    cachedNavLinks.forEach(link => {
        const linkId = (link.getAttribute('href') || '').replace('#', '');
        link.classList.toggle('active', linkId === activeId);
    });
}

// ============================================
// Form Handling
// ============================================

// Inline form error (replaces window.alert — accessible, non-blocking)
function getFormError() {
    let el = document.getElementById('formError');
    if (!el && elements.contactForm) {
        el = document.createElement('div');
        el.id = 'formError';
        el.className = 'form-error';
        el.setAttribute('role', 'alert');
        el.setAttribute('aria-live', 'assertive');
        const submitBtn = elements.contactForm.querySelector('.contact-submit');
        elements.contactForm.insertBefore(el, submitBtn);
    }
    return el;
}

function showFormError(message) {
    const el = getFormError();
    if (!el) return;
    el.textContent = message;
    el.classList.add('visible');
}

function clearFormError() {
    const el = document.getElementById('formError');
    if (el) el.classList.remove('visible');
}

function handleFormSubmit(e) {
    e.preventDefault();
    clearFormError();

    const formData = new FormData(elements.contactForm);

    // Basic client-side validation
    const name = formData.get('name')?.trim();
    const email = formData.get('email')?.trim();
    const message = formData.get('message')?.trim();
    const privacy = formData.get('privacy');

    if (!name || !email || !message || !privacy) {
        showFormError(state.language === 'de' ?
            'Bitte füllen Sie alle Pflichtfelder aus.' :
            'Please fill in all required fields.');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showFormError(state.language === 'de' ?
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
            showFormError(data.message || (state.language === 'de' ?
                'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.' :
                'An error occurred. Please try again later.'));
        }
    })
    .catch(error => {
        console.error('Form submission error:', error);
        showFormError(state.language === 'de' ?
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
// Scroll Animations, Premium Edition
// ============================================

function initScrollAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        /* Base, all animated elements start invisible */
        .animate-on-scroll {
            opacity: 0;
        }
        
        /* Fade up, standard */
        .fade-up {
            transform: translateY(50px);
        }
        
        /* Fade up, subtle (for smaller elements) */
        .fade-up-sm {
            transform: translateY(24px);
        }
        
        /* Fade in from left */
        .fade-left {
            transform: translateX(-50px);
        }
        
        /* Fade in from right */
        .fade-right {
            transform: translateX(50px);
        }
        
        /* Scale + fade */
        .fade-scale {
            transform: scale(0.92) translateY(20px);
        }
        
        /* Active state, triggered by .animated class */
        .animate-on-scroll.animated {
            opacity: 1;
            transform: translate(0) scale(1);
        }
        
        /* ============================================
           Stagger children
           ============================================ */
        .stagger-children > * {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1),
                        transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .stagger-children.animated > * {
            opacity: 1;
            transform: translateY(0);
        }
        
        .stagger-children.animated > *:nth-child(1) { transition-delay: 0ms; }
        .stagger-children.animated > *:nth-child(2) { transition-delay: 90ms; }
        .stagger-children.animated > *:nth-child(3) { transition-delay: 180ms; }
        .stagger-children.animated > *:nth-child(4) { transition-delay: 270ms; }
        .stagger-children.animated > *:nth-child(5) { transition-delay: 360ms; }
        .stagger-children.animated > *:nth-child(6) { transition-delay: 450ms; }
        
        /* ============================================
           Section label
           ============================================ */
        .section-label {
            opacity: 0;
            transform: translateX(-20px);
            transition: opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1),
                        transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .section-label.animated {
            opacity: 1;
            transform: translateX(0);
        }
        
        /* ============================================
           Line reveal (for dividers / decorative lines)
           ============================================ */
        .line-reveal {
            opacity: 0;
            transform: scaleX(0);
            transform-origin: left center;
            transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
                        transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .line-reveal.animated {
            opacity: 1;
            transform: scaleX(1);
        }
        
        .line-reveal-center {
            transform-origin: center center;
        }
        
        /* ============================================
           Image reveal (clip-path)
           ============================================ */
        .img-reveal {
            opacity: 0;
            clip-path: inset(8% 8% 8% 8%);
            transform: scale(1.04);
            transition: opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1),
                        clip-path 0.9s cubic-bezier(0.16, 1, 0.3, 1),
                        transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .img-reveal.animated {
            opacity: 1;
            clip-path: inset(0% 0% 0% 0%);
            transform: scale(1);
        }
        
        /* ============================================
           Hero load stagger
           ============================================ */
        .hero-stagger {
            opacity: 0;
            transform: translateY(16px);
            transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
                        transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .hero-stagger.animated {
            opacity: 1;
            transform: translateY(0);
        }
        
        .hero-stagger-1 { transition-delay: 0.15s; }
        .hero-stagger-2 { transition-delay: 0.30s; }
        .hero-stagger-3 { transition-delay: 0.45s; }
        .hero-stagger-4 { transition-delay: 0.60s; }
        .hero-stagger-5 { transition-delay: 0.75s; }
        
        /* ============================================
           Smooth default timing
           ============================================ */
        .animate-on-scroll {
            transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
                        transform 0.75s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .animate-on-scroll-slow {
            transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1),
                        transform 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
    `;
    document.head.appendChild(style);
    
    // ============================================================
    // Observer factory
    // ============================================================
    const createObserver = (threshold = 0.15, rootMargin = '0px') => {
        return new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold, rootMargin });
    };
    
    const earlyObserver = createObserver(0.05, '60px');
    const standardObserver = createObserver(0.15, '0px');
    const lateObserver = createObserver(0.25, '0px');
    
    // ============================================================
    // Helper: observe single element
    // ============================================================
    const observe = (selector, animClass, observer = standardObserver) => {
        const el = document.querySelector(selector);
        if (el) {
            el.classList.add('animate-on-scroll', animClass);
            observer.observe(el);
        }
    };
    
    const observeAll = (selector, animClass, observer = standardObserver) => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('animate-on-scroll', animClass);
            observer.observe(el);
        });
    };
    
    // ============================================================
    // HERO, load stagger (auto-trigger on page load)
    // ============================================================
    const heroBadge = document.querySelector('.hero-badge');
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroCta = document.querySelector('.hero-cta');
    const heroVisual = document.querySelector('.hero-visual');
    
    if (heroBadge) {
        heroBadge.classList.add('hero-stagger', 'hero-stagger-1');
        setTimeout(() => heroBadge.classList.add('animated'), 100);
    }
    if (heroTitle) {
        heroTitle.classList.add('hero-stagger', 'hero-stagger-2');
        setTimeout(() => heroTitle.classList.add('animated'), 100);
    }
    if (heroSubtitle) {
        heroSubtitle.classList.add('hero-stagger', 'hero-stagger-3');
        setTimeout(() => heroSubtitle.classList.add('animated'), 100);
    }
    if (heroCta) {
        heroCta.classList.add('hero-stagger', 'hero-stagger-4');
        setTimeout(() => heroCta.classList.add('animated'), 100);
    }
    if (heroVisual) {
        heroVisual.classList.add('hero-stagger', 'hero-stagger-5');
        setTimeout(() => heroVisual.classList.add('animated'), 100);
    }
    
    // ============================================================
    // HERO BOTTOM BAR, features stagger
    // ============================================================
    const heroFeatures = document.querySelector('.hero-features');
    if (heroFeatures) {
        heroFeatures.classList.add('stagger-children');
        earlyObserver.observe(heroFeatures);
    }
    
    // ============================================================
    // SERVICES
    // ============================================================
    const servicesHeadline = document.querySelector('.services-headline');
    const servicesFeatured = document.querySelector('.services-featured-card');
    const servicesCards = document.querySelector('.services-cards-row');
    const servicesFooter = document.querySelector('.services-footer-bar');
    
    if (servicesHeadline) {
        servicesHeadline.classList.add('animate-on-scroll', 'fade-up');
        standardObserver.observe(servicesHeadline);
    }
    if (servicesFeatured) {
        servicesFeatured.classList.add('animate-on-scroll', 'fade-scale');
        standardObserver.observe(servicesFeatured);
    }
    if (servicesCards) {
        servicesCards.classList.add('stagger-children');
        standardObserver.observe(servicesCards);
    }
    if (servicesFooter) {
        servicesFooter.classList.add('animate-on-scroll', 'fade-up-sm');
        earlyObserver.observe(servicesFooter);
    }
    
    // ============================================================
    // ABOUT
    // ============================================================
    observe('.about-header', 'fade-up');
    
    const aboutTeam = document.querySelector('.about-team');
    if (aboutTeam) {
        aboutTeam.classList.add('stagger-children');
        standardObserver.observe(aboutTeam);
    }
    

    
    // Stats with counter
    const statCards = document.querySelectorAll('.about-metric-card');
    if (statCards.length > 0) {
        statCards.forEach((stat, index) => {
            stat.style.opacity = '0';
            stat.style.transform = 'translateY(30px)';
            stat.style.transition = `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 100}ms, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 100}ms`;
        });
        
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const stat = entry.target;
                    stat.style.opacity = '1';
                    stat.style.transform = 'translateY(0)';
                    animateCounter(stat.querySelector('.about-stat'));
                    statsObserver.unobserve(stat);
                }
            });
        }, { threshold: 0.3 });
        
        statCards.forEach(stat => statsObserver.observe(stat));
    }
    
    // ============================================================
    // TRUST
    // ============================================================
    observe('.trust-editorial-text', 'fade-left');
    observe('.trust-editorial-visual', 'fade-right');
    
    const trustStatements = document.querySelector('.trust-statements');
    if (trustStatements) {
        trustStatements.classList.add('stagger-children');
        standardObserver.observe(trustStatements);
    }
    
    observe('.trust-proof-strip', 'fade-up');
    
    // ============================================================
    // PROCESS
    // ============================================================
    observe('.process-header', 'fade-up');
    
    const processTimeline = document.querySelector('.process-timeline');
    if (processTimeline) {
        processTimeline.classList.add('stagger-children');
        standardObserver.observe(processTimeline);
    }
    
    
    // ============================================================
    // CLIENTS
    // ============================================================
    observe('.clients-hero-content', 'fade-left');
    observe('.clients-hero-visual', 'fade-right');
    
    const clientsCards = document.querySelector('.clients-cards');
    if (clientsCards) {
        clientsCards.classList.add('stagger-children');
        standardObserver.observe(clientsCards);
    }
    
    observe('.clients-cta', 'fade-up');
    
    // ============================================================
    // RESOURCE
    // ============================================================
    observe('.resource-content', 'fade-left');
    observe('.resource-visual', 'fade-right');
    observe('.resource-image', 'img-reveal');
    
    const resourceFeatures = document.querySelector('.resource-features');
    if (resourceFeatures) {
        resourceFeatures.classList.add('stagger-children');
        standardObserver.observe(resourceFeatures);
    }
    
    // ============================================================
    // CONTACT
    // ============================================================
    observe('.contact-info', 'fade-left');
    observe('.contact-form-wrapper', 'fade-right');
    
    // ============================================================
    // SECTION LABELS (global)
    // ============================================================
    observeAll('.section-label', 'fade-left', earlyObserver);
    
    // ============================================================
    // FOOTER
    // ============================================================
    observe('.footer', 'fade-up', earlyObserver);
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
// Hero Parallax & Motion
// ============================================

function initHeroParallax() {
    // Only on desktop, non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.innerWidth < 1025) return;
    
    const heroContent = document.querySelector('.hero-content');
    const hero = document.querySelector('.hero');
    
    if (!hero) return;
    
    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    let rafId = null;
    let isHovering = false;
    
    function animate() {
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
        
        const px = currentX.toFixed(2);
        const py = currentY.toFixed(2);
        
        if (heroContent) {
            heroContent.style.setProperty('--parallax-x', `${(currentX * 0.3).toFixed(2)}px`);
            heroContent.style.setProperty('--parallax-y', `${(currentY * 0.2).toFixed(2)}px`);
        }
        
        rafId = requestAnimationFrame(animate);
    }
    
    hero.addEventListener('mouseenter', () => { isHovering = true; });
    hero.addEventListener('mouseleave', () => { isHovering = false; targetX = 0; targetY = 0; });
    
    document.addEventListener('mousemove', (e) => {
        if (!isHovering) return;
        const rect = hero.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        targetX = ((e.clientX - rect.left) - centerX) / centerX * 20;
        targetY = ((e.clientY - rect.top) - centerY) / centerY * 20;
    });
    
    animate();
}

// ============================================
// Service Card Glow Effect
// ============================================

function initCardGlows() {
    const glowPairs = [
        { card: '.service-card', glow: '.service-card-glow' },
        { card: '.about-value-card', glow: '.about-value-glow' },
        { card: '.about-metric-card', glow: '.about-metric-glow' },

        { card: '.client-card', glow: '.client-card-glow' },
        { card: '.clients-cta', glow: '.clients-cta-glow' }
    ];
    
    glowPairs.forEach(({ card: cardSelector, glow: glowSelector }) => {
        const cards = document.querySelectorAll(cardSelector);
        
        cards.forEach(card => {
            const glow = card.querySelector(glowSelector);
            if (!glow) return;
            
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                glow.style.setProperty('--mouse-x', `${x}%`);
                glow.style.setProperty('--mouse-y', `${y}%`);
            });
        });
    });
}

// ============================================
// Initialize
// ============================================

function init() {
    // Set current year
    if (elements.currentYear) {
        elements.currentYear.textContent = new Date().getFullYear();
    }
    
    // Initialize language
    initLanguage();
    
    // Event listeners
    elements.langToggle.addEventListener('click', toggleLanguage);
    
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
    cacheNavData();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', () => {
        cacheNavData();
        handleScroll();
    }, { passive: true });
    window.addEventListener('hashchange', updateActiveNav);
    handleScroll(); // Initial check
    
    // Form handling
    if (elements.contactForm) {
        elements.contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Smooth scroll
    initSmoothScroll();
    
    // Scroll animations (purposeful reveals, kept)
    initScrollAnimations();

    // Decorative motion disabled for the "Klare Kante" overhaul
    // (MOTION_INTENSITY 4, anti-hype): no cursor parallax, no card glows.
    // initHeroParallax();
    // initCardGlows();
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Re-initialize on page show (for back button)
window.addEventListener('pageshow', () => {
    initLanguage();
});

