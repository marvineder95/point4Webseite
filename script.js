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
        'nav.services': 'Leistungen',
        'nav.about': 'Über uns',
        'nav.why': 'Warum mit uns',
        'nav.process': 'Prozess',
        'nav.clients': 'Kundenstimmen',
        'nav.work': 'Referenzen',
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
        'services.subtitle': 'Von der professionellen Webseite bis zu internen Tools und Automatisierungen – wir bauen digitale Systeme, die Ihren Alltag vereinfachen.',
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
        'services.tools.desc': 'Software, die zu Ihren Abläufen passt – statt Prozesse an Tools anzupassen.',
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
        'about.team.marvin.bio1': 'Als Schnittstelle zwischen Kunde und Entwicklung übersetze ich geschäftliche Anforderungen in klare technische Ziele.',
        'about.team.marvin.bio2': 'Ich begleite Projekte von der ersten Idee bis zur fertigen Lösung und sorge dafür, dass am Ende echte Entlastung im Alltag steht.',

        'about.team.damian.name': 'Damian Kawalec',
        'about.team.damian.role': 'Co-Founder · Finanzen & Entwicklung',
        'about.team.damian.bio1': 'Ich kenne beide Seiten eines Projekts: technische Entwicklung und betriebswirtschaftliche Planung.',
        'about.team.damian.bio2': 'Mein Fokus liegt auf sauberem Code, skalierbaren Architekturen und realistischen Budgets – so entstehen Lösungen, die mit Ihrem Unternehmen wachsen.',

        'about.team.david.name': 'David Schwarz',
        'about.team.david.role': 'Co-Founder · Entwicklung',
        'about.team.david.bio1': 'Für mich zählt das Ergebnis im Alltag. Ich entwickle interne Tools, Automatisierungen und KI-Workflows, die sich nahtlos in Ihre bestehenden Prozesse einfügen – ohne unnötige Komplexität.',
        'about.team.david.bio2': 'Dabei lege ich besonderen Wert auf Bedienbarkeit: Technologie sollte Ihre Arbeit nicht komplizierter machen, sondern klarer, schneller und nachvollziehbarer.',
        
        // Trust
        'trust.label': 'Vertrauen',
        'trust.title1': 'Das unterscheidet',
        'trust.titleAccent': 'uns.',
        'trust.lead': 'Konkrete Vorteile statt vager Versprechen.',
        'trust.statement1.title': 'Direkter Kontakt mit Entwicklern',
        'trust.statement1.desc': 'Keine Account Manager, keine Outsourcing-Ketten. Sie sprechen mit den Menschen, die Ihre Lösung bauen.',
        'trust.statement2.title': 'Keine Enterprise-Komplexität',
        'trust.statement2.desc': 'Kurze Wege, schnelle Entscheidungen, direkte Kommunikation. So funktioniert Partnerschaft.',
        'trust.statement3.title': 'Wir kennen Ihre Realität',
        'trust.statement3.desc': 'Österreichischer Markt, KMU-Strukturen, praktische Anforderungen. Keine Theorie, sondern Erfahrung.',
        'trust.statement4.title': 'Technologie, die verständlich bleibt',
        'trust.statement4.desc': 'Wir erklären, was wir tun – ohne Fachchinesisch. Sie verstehen Ihre Lösung und können sie selbst steuern.',
        'trust.proof.years': 'Köpfe statt Abteilungen',
        'trust.proof.focus': 'Fokus auf KMU',
        'trust.proof.buzzwords': 'Klare Sprache',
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
        'process.step3.desc': 'Wir entwickeln Webseiten, interne Tools oder Automatisierungen — passend zu Ihrem Unternehmen.',
        'process.step4.title': 'Weiterentwickeln',
        'process.step4.desc': 'Nach dem Launch begleiten wir Sie weiter und optimieren gemeinsam Schritt für Schritt.',
        
        // Clients / Testimonials
        'clients.label': 'Kundenstimmen',
        'clients.title1': 'Was unsere Kunden',
        'clients.titleAccent': 'sagen',
        'clients.title2': '.',
        'clients.lead': 'Echte Rückmeldungen von österreichischen KMUs, die ihre Abläufe effizienter gemacht haben.',

        'clients.testimonial1.quote': '„Endlich verstehen wir unsere eigenen Prozesse. Das spart jede Woche mehrere Stunden Büroarbeit."',
        'clients.testimonial1.name': 'Markus Eder',
        'clients.testimonial1.role': 'Geschäftsführer',
        'clients.testimonial1.company': 'Musterbau GmbH',

        'clients.testimonial2.quote': '„Die Kommunikation war direkt und unkompliziert. Kein Fachchinesisch, sondern Lösungen, die funktionieren."',
        'clients.testimonial2.name': 'Daniela Krammer',
        'clients.testimonial2.role': 'Office Management',
        'clients.testimonial2.company': 'Krammer Handel',

        'clients.testimonial3.quote': '„Unser internes Tool ist heute unser täglicher Begleiter. Es passt perfekt zu unserem Workflow."',
        'clients.testimonial3.name': 'David Schuster',
        'clients.testimonial3.role': 'Prokurist',
        'clients.testimonial3.company': 'Schuster Consulting',

        'clients.cta.desc': 'Wir analysieren Ihre Prozesse, identifizieren Potenziale und setzen Lösungen um, die messbar Zeit sparen.',
        'clients.cta.button': 'Erstgespräch buchen',

        // Meeting / Intro Call
        'meeting.label': 'Erstgespräch',
        'meeting.title': 'So funktioniert das Erstgespräch.',
        'meeting.subtitle': 'Kein Verkaufsgespräch. Drei klare Schritte, um herauszufinden, wo wir Sie entlasten können.',

        'meeting.step1.title': 'Kurzes Gespräch',
        'meeting.step1.desc': 'Wir verstehen Ihre Situation, Ihre Herausforderungen und das, was Sie im Alltag wirklich nervt.',
        'meeting.step2.title': 'Prozess-Check',
        'meeting.step2.desc': 'Gemeinsam schauen wir, wo Automatisierung, KI oder ein internes Tool den größten Impact hat.',
        'meeting.step3.title': 'Nächste Schritte',
        'meeting.step3.desc': 'Sie bekommen eine klare Handlungsempfehlung – ob mit uns oder ohne, ganz unverbindlich.',

        // Work
        'work.label': 'REFERENZEN',
        'work.title1': 'Lösungen, die',
        'work.titleAccent': 'messbar wirken.',
        'work.subtitle': 'Ein Auszug aus Projekten, die wir für österreichische KMUs umgesetzt haben.',

        'work.case1.imgAlt': 'SoundX Webseite',
        'work.case1.tag': 'Webseite',
        'work.case1.title': 'SoundX – Webseite für eine Musik-Investment-Plattform',
        'work.case1.desc': 'Klare Struktur, modernes Design und optimale mobile Darstellung – alles aus einer Hand. Perfekt für Startups und KMUs, die schnell und unkompliziert professionell online wirken wollen.',
        'work.case1.resultValue': 'Webseite',
        'work.case1.resultLabel': 'Klar, schnell, bezahlbar',

        'work.case2.imgAlt': 'E-Mail-Kategorisierung für einen Online-Händler',
        'work.case2.tag': 'KI-Workflow',
        'work.case2.title': 'E-Mail-Kategorisierung für einen Online-Händler',
        'work.case2.desc': 'Eingehende Kundenanfragen werden automatisch klassifiziert, priorisiert und an den zuständigen Mitarbeiter weitergeleitet. Wichtige Anliegen landen nicht mehr unter anderen E-Mails.',
        'work.case2.resultValue': '70 %',
        'work.case2.resultLabel': 'schnellere Reaktionszeit',

        'work.case3.imgAlt': 'Projektcontrolling für eine Beratungsagentur',
        'work.case3.tag': 'Internes Tool',
        'work.case3.title': 'Projektcontrolling für eine Beratungsagentur',
        'work.case3.desc': 'Ein maßgeschneidertes Dashboard zeigt alle laufenden Projekte, Stundenbudgets und Deadlines auf einen Blick. Berichte, die früher manuell zusammengestellt wurden, werden automatisch generiert.',
        'work.case3.resultValue': '-50 %',
        'work.case3.resultLabel': 'weniger Zeit für Reports',

        'work.case4.imgAlt': 'Point4 Spin Event-Glücksrad',
        'work.case4.tag': 'Event-Software',
        'work.case4.title': 'Point4 Spin – Interaktives Event-Glücksrad',
        'work.case4.desc': 'Ein digitales Glücksrad für Messen, Events und Promotion-Aktionen – inklusive Buzzer-Hardware, individuellem Branding und kontrollierter Gewinnverteilung. Live-Statistiken zeigen Drehungen und Gewinne in Echtzeit.',
        'work.case4.resultValue': 'Point4 Spin',
        'work.case4.resultLabel': 'Spielerisch Leads generieren',

        'work.ctaText': 'Jedes Projekt beginnt mit einem klaren Verständnis Ihrer Abläufe.',
        'work.ctaButton': 'Projekt besprechen',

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

        // FAQ
        'faq.label': 'FAQ',
        'faq.title': 'Häufige Fragen.',
        'faq.subtitle': 'Klare Antworten zu den Themen, die österreichische KMUs am meisten beschäftigen.',

        'faq.q1.question': 'Was kostet so ein Projekt?',
        'faq.q1.answer': 'Das hängt vom Umfang ab. Kleine Automatisierungen starten bereits im unteren vierstelligen Bereich, größere interne Tools bei mittleren vierstellen Beträgen. Nach einem kurzen Gespräch können wir Ihnen eine realistische Einschätzung geben.',
        'faq.q2.question': 'Wie lange dauert die Umsetzung?',
        'faq.q2.answer': 'Einfache Automatisierungen oder Website-Anpassungen sind oft innerhalb weniger Wochen live. Komplexere interne Tools dauern in der Regel 6–12 Wochen. Wir legen Wert auf realistische Zeitpläne.',
        'faq.q3.question': 'Bietet ihr auch Support nach dem Launch?',
        'faq.q3.answer': 'Ja. Wir begleiten unsere Kunden über den Launch hinaus mit Wartung, Optimierung und weiteren Entwicklungen. Technologie ist kein Einmalprojekt, sondern soll sich mit Ihrem Unternehmen weiterentwickeln.',
        'faq.q4.question': 'Entwickelt ihr alles selbst oder nutzt ihr Standardsoftware?',
        'faq.q4.answer': 'Wir entscheiden gemeinsam, was Sinn macht. Wo es sinnvoll ist, verbinden wir bestehende Tools wie Make, Notion oder Airtable. Wo nötig, entwickeln wir maßgeschneiderte Lösungen, die perfekt zu Ihren Abläufen passen.',
        'faq.q5.question': 'Wie steht es um Datenschutz und Server-Standort?',
        'faq.q5.answer': 'Wir achten darauf, dass personenbezogene Daten in der EU verarbeitet werden – idealerweise in Österreich oder Deutschland. Bei Bedarf berücksichtigen wir DSGVO-konforme Anforderungen von Beginn an.',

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
        'contact.promise.desc': 'Wir analysieren Ihre Situation und zeigen Ihnen konkrete, umsetzbare Möglichkeiten auf – transparent und auf Augenhöhe.',
        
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

        'footer.rights': 'Alle Rechte vorbehalten.'
    },
    
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.services': 'Services',
        'nav.about': 'About',
        'nav.why': 'Why us',
        'nav.process': 'Process',
        'nav.clients': 'Testimonials',
        'nav.work': 'Work',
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
        'services.subtitle': 'From professional websites to internal tools and automations – we build digital systems that simplify your day-to-day.',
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
        'services.tools.desc': 'Software that fits your workflows – instead of adapting processes to tools.',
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
        'about.team.marvin.bio1': 'As the link between clients and development, I translate business requirements into clear technical goals.',
        'about.team.marvin.bio2': 'I guide projects from the first idea to the final solution and make sure the result is real relief in everyday work.',

        'about.team.damian.name': 'Damian Kawalec',
        'about.team.damian.role': 'Co-Founder · Finance & Development',
        'about.team.damian.bio1': 'I know both sides of a project: technical development and business planning.',
        'about.team.damian.bio2': 'My focus is on clean code, scalable architecture, and realistic budgets – solutions that grow with your company.',

        'about.team.david.name': 'David Schwarz',
        'about.team.david.role': 'Co-Founder · Development',
        'about.team.david.bio1': 'For me, what matters is the result in everyday work. I develop internal tools, automations, and AI workflows that fit seamlessly into your existing processes — without unnecessary complexity.',
        'about.team.david.bio2': 'Usability is key: technology should not complicate your work, but make it clearer, faster, and easier to understand.',
        
        // Trust
        'trust.label': 'Trust',
        'trust.title1': 'What sets',
        'trust.titleAccent': 'us apart.',
        'trust.lead': 'Concrete advantages instead of vague promises.',
        'trust.statement1.title': 'Direct contact with developers',
        'trust.statement1.desc': 'No account managers, no outsourcing chains. You speak to the people building your solution.',
        'trust.statement2.title': 'No enterprise complexity',
        'trust.statement2.desc': 'Short paths, fast decisions, direct communication. That\'s how partnership works.',
        'trust.statement3.title': 'We know your reality',
        'trust.statement3.desc': 'Austrian market, SME structures, practical requirements. No theory, just experience.',
        'trust.statement4.title': 'Technology that stays understandable',
        'trust.statement4.desc': 'We explain what we do – without jargon. You understand your solution and can control it yourself.',
        'trust.proof.years': 'Heads, not departments',
        'trust.proof.focus': 'SME focus',
        'trust.proof.buzzwords': 'Plain language',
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
        
        // Clients / Testimonials
        'clients.label': 'Testimonials',
        'clients.title1': 'What our clients',
        'clients.titleAccent': 'say',
        'clients.title2': '.',
        'clients.lead': 'Real feedback from Austrian SMEs that made their workflows more efficient.',

        'clients.testimonial1.quote': '„We finally understand our own processes. It saves us several hours of office work every week."',
        'clients.testimonial1.name': 'Markus Eder',
        'clients.testimonial1.role': 'Managing Director',
        'clients.testimonial1.company': 'Musterbau GmbH',

        'clients.testimonial2.quote': '„Communication was direct and uncomplicated. No jargon, just solutions that work."',
        'clients.testimonial2.name': 'Daniela Krammer',
        'clients.testimonial2.role': 'Office Management',
        'clients.testimonial2.company': 'Krammer Handel',

        'clients.testimonial3.quote': '„Our internal tool is now part of our daily routine. It fits our workflow perfectly."',
        'clients.testimonial3.name': 'David Schuster',
        'clients.testimonial3.role': 'Authorised Officer',
        'clients.testimonial3.company': 'Schuster Consulting',

        'clients.cta.desc': 'We analyze your processes, identify potential and implement solutions that measurably save time.',
        'clients.cta.button': 'Book a call',

        // Meeting / Intro Call
        'meeting.label': 'Intro call',
        'meeting.title': 'How the intro call works.',
        'meeting.subtitle': 'No sales pitch. Three clear steps to find out where we can relieve you.',

        'meeting.step1.title': 'Short call',
        'meeting.step1.desc': 'We understand your situation, your challenges and the things that really frustrate you in everyday work.',
        'meeting.step2.title': 'Process check',
        'meeting.step2.desc': 'Together we look at where automation, AI or an internal tool will have the biggest impact.',
        'meeting.step3.title': 'Next steps',
        'meeting.step3.desc': 'You get a clear recommendation on what to do next – with us or without us, completely non-binding.',

        // Work
        'work.label': 'REFERENCES',
        'work.title1': 'Solutions with',
        'work.titleAccent': 'measurable impact.',
        'work.subtitle': 'A selection of projects we have delivered for Austrian SMEs.',

        'work.case1.imgAlt': 'SoundX website',
        'work.case1.tag': 'Website',
        'work.case1.title': 'SoundX – Website for a music investment platform',
        'work.case1.desc': 'Clear structure, modern design and full mobile optimisation – all from a single source. Perfect for startups and SMEs that want a professional online presence quickly and without hassle.',
        'work.case1.resultValue': 'Website',
        'work.case1.resultLabel': 'Clear, fast, affordable',

        'work.case2.imgAlt': 'Email categorization for an online retailer',
        'work.case2.tag': 'AI Workflow',
        'work.case2.title': 'Email categorization for an online retailer',
        'work.case2.desc': 'Incoming customer requests are automatically classified, prioritized, and routed to the right employee. Important issues no longer get buried under other emails.',
        'work.case2.resultValue': '70 %',
        'work.case2.resultLabel': 'faster response time',

        'work.case3.imgAlt': 'Project controlling for a consultancy',
        'work.case3.tag': 'Internal Tool',
        'work.case3.title': 'Project controlling for a consultancy',
        'work.case3.desc': 'A custom dashboard shows all running projects, hour budgets, and deadlines at a glance. Reports that used to be compiled manually are now generated automatically.',
        'work.case3.resultValue': '-50 %',
        'work.case3.resultLabel': 'less time for reports',

        'work.case4.imgAlt': 'Point4 Spin event prize wheel',
        'work.case4.tag': 'Event Software',
        'work.case4.title': 'Point4 Spin – Interactive event prize wheel',
        'work.case4.desc': 'A digital prize wheel for trade fairs, events and promotions – including buzzer hardware, custom branding and controlled prize distribution. Live statistics track spins and wins in real time.',
        'work.case4.resultValue': 'Point4 Spin',
        'work.case4.resultLabel': 'Generate leads playfully',

        'work.ctaText': 'Every project starts with a clear understanding of your workflows.',
        'work.ctaButton': 'Discuss your project',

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

        // FAQ
        'faq.label': 'FAQ',
        'faq.title': 'Common questions.',
        'faq.subtitle': 'Clear answers to the topics that matter most to Austrian SMEs.',

        'faq.q1.question': 'What does a project cost?',
        'faq.q1.answer': 'It depends on the scope. Small automations start in the low four figures, larger internal tools in the mid four figures. After a short conversation we can give you a realistic estimate.',
        'faq.q2.question': 'How long does implementation take?',
        'faq.q2.answer': 'Simple automations or website adjustments are often live within a few weeks. More complex internal tools usually take 6–12 weeks. We focus on realistic timelines.',
        'faq.q3.question': 'Do you offer support after launch?',
        'faq.q3.answer': 'Yes. We continue to support our customers after launch with maintenance, optimization and further development. Technology is not a one-off project; it should evolve with your business.',
        'faq.q4.question': 'Do you build everything from scratch or use off-the-shelf software?',
        'faq.q4.answer': 'We decide together what makes sense. Where it helps, we connect existing tools like Make, Notion or Airtable. Where needed, we build custom solutions that fit your workflows perfectly.',
        'faq.q5.question': 'What about data protection and server location?',
        'faq.q5.answer': 'We make sure personal data is processed in the EU – ideally in Austria or Germany. If needed, we address GDPR requirements from the very beginning.',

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
        'contact.promise.desc': 'We analyze your situation and show you concrete, actionable possibilities – transparent and on equal terms.',
        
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
    
    // Update all elements with data-i18n-alt attribute
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        const key = el.getAttribute('data-i18n-alt');
        if (t[key]) {
            el.alt = t[key];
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
                    block: 'center'
                });
            }
        });
    });
}

// ============================================
// Scroll Animations — Premium Edition
// ============================================

function initScrollAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        /* Base — all animated elements start invisible */
        .animate-on-scroll {
            opacity: 0;
        }
        
        /* Fade up — standard */
        .fade-up {
            transform: translateY(50px);
        }
        
        /* Fade up — subtle (for smaller elements) */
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
        
        /* Active state — triggered by .animated class */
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
    // HERO — load stagger (auto-trigger on page load)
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
    // HERO BOTTOM BAR — features stagger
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
    observe('.team-carousel', 'fade-up');
    
    // ============================================================
    // WORK / REFERENCES
    // ============================================================
    observe('.work-header', 'fade-up');
    observe('.work-carousel', 'fade-up');
    observe('.work-cta', 'fade-up-sm');
    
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
    // CLIENTS / TESTIMONIALS
    // ============================================================
    observe('.clients-header', 'fade-up');
    observe('.testimonials-carousel', 'fade-up');
    observe('.logo-strip', 'fade-up-sm');
    observe('.clients-cta', 'fade-up-sm');

    // ============================================================
    // MEETING / INTRO CALL
    // ============================================================
    observe('.meeting-header', 'fade-up');

    const meetingSteps = document.querySelector('.meeting-steps');
    if (meetingSteps) {
        meetingSteps.classList.add('stagger-children');
        standardObserver.observe(meetingSteps);
    }

    // ============================================================
    // FAQ
    // ============================================================
    observe('.faq-header', 'fade-up');

    const faqList = document.querySelector('.faq-list');
    if (faqList) {
        faqList.classList.add('stagger-children');
        standardObserver.observe(faqList);
    }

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
    
    // Scroll animations
    initScrollAnimations();
    
    // Hero parallax & motion
    initHeroParallax();
    
    // Card glow effects
    initCardGlows();
    
    // Cover flow carousels
    initCoverFlowCarousel(document.getElementById('teamCarousel'));
    initCoverFlowCarousel(document.getElementById('workCarousel'));
    initCoverFlowCarousel(document.getElementById('testimonialsCarousel'));
}

// ============================================
// Cover Flow Carousel
// ============================================

function initCoverFlowCarousel(carousel) {
    if (!carousel) return;
    
    const track = carousel.querySelector('.coverflow-track');
    const dotsContainer = carousel.querySelector('.coverflow-dots');
    
    if (!track || !dotsContainer) return;
    
    const slides = Array.from(track.querySelectorAll('.coverflow-slide'));
    const prevBtn = carousel.querySelector('.coverflow-prev');
    const nextBtn = carousel.querySelector('.coverflow-next');
    
    if (slides.length === 0) return;
    
    let currentIndex = 0;
    let autoPlayInterval = null;
    const autoPlayDelay = 6000;
    let touchStartX = 0;
    let touchEndX = 0;
    
    function createDots() {
        dotsContainer.innerHTML = '';
        slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = 'team-carousel-dot' + (index === currentIndex ? ' active' : '');
            dot.setAttribute('aria-label', `Slide ${index + 1}`);
            dot.setAttribute('type', 'button');
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
    }
    
    function getOffset(slideIndex, activeIndex, total) {
        let diff = slideIndex - activeIndex;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        return diff;
    }
    
    function updateSlides() {
        const total = slides.length;
        
        slides.forEach((slide, index) => {
            const isActive = index === currentIndex;
            const offset = getOffset(index, currentIndex, total);
            
            slide.classList.remove('active', 'prev-1', 'prev-2', 'next-1', 'next-2');
            slide.setAttribute('aria-hidden', (!isActive).toString());
            
            if (offset === 0) {
                slide.classList.add('active');
            } else if (offset === -1) {
                slide.classList.add('prev-1');
            } else if (offset === 1) {
                slide.classList.add('next-1');
            } else if (offset <= -2) {
                slide.classList.add('prev-2');
            } else if (offset >= 2) {
                slide.classList.add('next-2');
            }
        });
        
        const dots = dotsContainer.querySelectorAll('.team-carousel-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    function goToSlide(index) {
        if (index < 0 || index >= slides.length) return;
        currentIndex = index;
        updateSlides();
        resetAutoPlay();
    }
    
    function nextSlide() {
        if (currentIndex < slides.length - 1) {
            goToSlide(currentIndex + 1);
        } else {
            goToSlide(0);
        }
    }
    
    function prevSlide() {
        if (currentIndex > 0) {
            goToSlide(currentIndex - 1);
        } else {
            goToSlide(slides.length - 1);
        }
    }
    
    function startAutoPlay() {
        stopAutoPlay();
        autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
    }
    
    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
        }
    }
    
    function resetAutoPlay() {
        stopAutoPlay();
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            startAutoPlay();
        }
    }
    
    function handleKeyDown(e) {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            nextSlide();
        }
    }
    
    function handleTouchStart(e) {
        touchStartX = e.changedTouches[0].screenX;
    }
    
    function handleTouchEnd(e) {
        touchEndX = e.changedTouches[0].screenX;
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
    
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', resetAutoPlay);
    carousel.addEventListener('touchstart', handleTouchStart, { passive: true });
    carousel.addEventListener('touchend', handleTouchEnd, { passive: true });
    carousel.addEventListener('keydown', handleKeyDown);
    carousel.setAttribute('tabindex', '0');
    
    // Pause autoplay when not visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                resetAutoPlay();
            } else {
                stopAutoPlay();
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(carousel);
    
    createDots();
    updateSlides();
    
    // Start autoplay if user doesn't prefer reduced motion
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        startAutoPlay();
    }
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

