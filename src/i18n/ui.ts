/**
 * Copy-Deck der Seite (Variante C „Adaptiv", Spec 2026-08-06 + Design-Projekt
 * „Evolution Struktur" 2026-08-13). Quelle der Texte: CONTENT.md — Änderungen
 * dort abstimmen, dann hier nachziehen.
 *
 * Launch: nur DE. Für EN: Eintrag in `ui`/`wege`/`cases`/`cta`/`hints`
 * ergänzen und `localeList` erweitern — Markup und Routing stehen bereit.
 */
export const localeList = ['de'] as const;
export type Lang = (typeof localeList)[number];
export const defaultLang: Lang = 'de';

export const languages: Record<Lang, string> = { de: 'Deutsch' };
export const ogLocale: Record<Lang, string> = { de: 'de_AT' };

export const ui = {
  de: {
    'meta.title': 'Point4 · Auf den Punkt',
    'meta.desc':
      'Point4 ist ein Studio für Web-Software aus Österreich. MVPs, fertige Produkte und Automatisierungen für kleine und mittlere Betriebe — Software, die sich rechnet.',
    'header.est': 'Österreich · seit 2026',
    'header.home': 'Point4 Studios – zum Seitenanfang',

    'hero.h1': 'Auf den Punkt',
    'hero.subPre': 'Point4',
    'hero.sub':
      ' ist ein Studio für Web-Software aus Österreich. Wir bauen MVPs, fertige Produkte und Automatisierungen für kleine und mittlere Betriebe — Software, die sich rechnet.',
    'hero.fair': 'Ein klares Angebot, bevor Sie irgendetwas unterschreiben.',

    'wege.kicker': 'Wo stehen Sie?',
    'wege.h2': 'Drei Ausgangslagen, drei Wege',
    'wege.lead':
      'Wählen Sie Ihre Lage: Die Seite stellt die passende Arbeit nach vorn und richtet den Kontakt darauf aus. Ein zweiter Klick macht die Auswahl rückgängig — gespeichert wird nichts.',
    'wege.select': 'Auswählen →',
    'wege.selected': 'Gewählt ✓',

    'arbeit.kicker': 'Arbeit',
    'arbeit.h2': 'Was wir gebaut haben',
    'arbeit.tag': 'Passt zu Ihrer Auswahl',
    'arbeit.problem': 'Problem',
    'arbeit.loesung': 'Lösung',
    'arbeit.ergebnis': 'Ergebnis',
    'arbeit.more': 'Mehr lesen',
    'arbeit.less': 'Weniger',
    'arbeit.note':
      'Werte mit Punktlinie sind Platzhalter aus dem Testbetrieb — sie werden vor dem Launch durch gemessene Zahlen ersetzt. Die Liste ist kurz. Wir sind neu. Beides steht hier mit Absicht.',

    'foerder.kicker': 'Förderungen',
    'foerder.h2': 'Software, die sich doppelt rechnet',
    'foerder.lead':
      'Viele Digitalisierungsprojekte in Österreich sind förderfähig — über Bundes- und Landesprogramme. Welche Töpfe gerade offen sind, ändert sich laufend. Wir prüfen mit Ihnen im Erstgespräch, welche Förderung für Ihr Projekt in Frage kommt, und der Antrag wird vor Projektstart gestellt — so, wie es die Programme verlangen.',
    'foerder.note':
      'Kein Anspruch, keine Garantie — aber eine ehrliche Einschätzung, ob und wo es sich lohnt.',

    'wir.kicker': 'Wir',
    'wir.h2': 'Wer dahintersteckt',
    'wir.mName': 'Marvin Eder',
    'wir.mBio':
      'Ich höre zuerst zu, dann bauen wir. Fast zehn Jahre Selbstständigkeit in verschiedenen Branchen.',
    'wir.dName': 'Damian Kawalec',
    'wir.dBio':
      'Gute Software merkt man nicht an Komplexität, sondern daran, wie einfach sie den Alltag macht.',
    'wir.trustPre': 'Manchmal ist unsere Einschätzung nach dem ersten Gespräch: ',
    'wir.trustQuote': '„Das rechnet sich nicht.“',
    'wir.trustPost': ' Auch das sagen wir — es kostet Sie nichts, es zu hören.',
    'wir.close': 'Sie sprechen immer mit dem, der baut',

    'kontakt.h2': 'Kommen wir zum Punkt',
    'kontakt.mailPre': 'oder direkt:',
    'kontakt.note':
      'Erstgespräch: 30 Minuten, kostenlos. Danach eine ehrliche Einschätzung und ein klares Angebot — bevor Sie sich festlegen.',

    'footer.line': 'Point4 · Studio für Web-Software · Österreich',
  },
} as const;

export type UIKey = keyof (typeof ui)['de'];

/** Die drei Einstiege nach Ausgangslage des Besuchers (Abschnitt 2 in CONTENT.md). */
export type WegKey = 'idee' | 'bau' | 'ablauf';

export const wege: Record<Lang, { key: WegKey; q: string; d: string }[]> = {
  de: [
    {
      key: 'idee',
      q: '„Ich habe eine Idee.“',
      d: 'MVP in Wochen: erst prüfen, ob der Markt es will — dann ausbauen. Klein anfangen heißt schneller wissen, ob es trägt.',
    },
    {
      key: 'bau',
      q: '„Ich will etwas bauen lassen.“',
      d: 'Produkt oder Website, bis zum laufenden Betrieb: Entwurf, Entwicklung, Wartung — Sie sprechen immer mit dem, der baut.',
    },
    {
      key: 'ablauf',
      q: '„Dieselbe Arbeit, jede Woche wieder.“',
      d: 'Daten von Hand von einem System ins andere? Berichte, Rechnungen, Bestände — das kann von selbst laufen.',
    },
  ],
};

/**
 * Case-Karten (Abschnitt 3 in CONTENT.md). `type` verbindet die Karte mit dem
 * Weg (idee→mvp, bau→website, ablauf→auto). `ergebnisHtml` darf den
 * Platzhalter-Span enthalten — Werte VOR Launch durch echte Zahlen ersetzen.
 */
export interface CaseEntry {
  type: 'mvp' | 'website' | 'auto';
  name: string;
  typeLabel: string;
  problem: string;
  loesung: string;
  ergebnisHtml: string;
  detail: string[];
  demoHtml: string;
}

export const cases: Record<Lang, CaseEntry[]> = {
  de: [
    {
      type: 'mvp',
      name: 'MyMove',
      typeLabel: 'MVP',
      problem:
        'Umzüge wurden mit Zetteln, Anrufen und Excel geplant — Termine, Aufgaben, Übergaben an zehn Orten.',
      loesung: 'Eine Web-App, die alles in eine Liste bringt: wer, was, bis wann.',
      ergebnisHtml:
        'In Arbeit seit Frühjahr 2026 — <span class="ph" title="Platzhalter — echte Zahl vor Launch">erste Zahlen aus dem Testbetrieb folgen</span>.',
      detail: [
        'Ein MVP kann bewusst nicht alles: erst die Planung, dann der Rest. So wissen wir in Wochen, was die Nutzer wirklich brauchen — nicht in Monaten.',
        'Gleicher Stack, gleicher Ansatz wie bei allen Projekten: klein anfangen, ehrlich bleiben.',
      ],
      demoHtml: 'Demo: offen — nur wenn sie ohne Login läuft.',
    },
    {
      type: 'website',
      name: 'SoundX',
      typeLabel: 'Website',
      problem:
        'Eine Musik-Investment-Plattform mit einem Konzept, das man beim ersten Besuch verstehen muss — sonst registriert sich niemand.',
      loesung:
        'Eine Website mit klarem Markenauftritt: Konzept, Ablauf, Registrierung — ohne Umwege.',
      ergebnisHtml:
        '<span class="ph" title="Platzhalter — Kennzahl oder Aussage vor Launch ergänzen">Kennzahl folgt</span> — klar, schnell, bezahlbar.',
      detail: [
        'SoundX ist eine junge Plattform aus Österreich: Fans beteiligen sich früh an Musikprojekten, Artists finanzieren Produktion und Tour, ohne die Kontrolle abzugeben. Ein Konzept, das es so noch nicht gibt — die Website muss es in Sekunden erklären.',
        'Wir haben den Auftritt dafür gebaut: das Modell in vier Schritten, eine klare Marke, Registrierung für den Early Access — auf Deutsch und Englisch.',
      ],
      demoHtml:
        'Demo: die Website selbst — <a href="https://soundx.at" target="_blank" rel="noopener">soundx.at</a>.',
    },
  ],
};

/** CTA-Varianten: folgen dem gewählten Weg (neutral = Default ohne Wahl). */
export const cta: Record<
  Lang,
  Record<'neutral' | WegKey, { line: string; btn: string; subject: string }>
> = {
  de: {
    neutral: {
      line: 'Kein Formular. Eine E-Mail genügt — wir antworten innerhalb von 48 Stunden.',
      btn: 'Schreiben Sie uns',
      subject: 'Anfrage',
    },
    idee: {
      line: 'Erzählen Sie uns die Idee — wir sagen ehrlich, ob ein MVP der richtige erste Schritt ist.',
      btn: 'Idee schildern',
      subject: 'Idee',
    },
    bau: {
      line: 'Produkt oder Website — reden wir über Ihr Projekt und was es zum Laufen braucht.',
      btn: 'Projekt besprechen',
      subject: 'Projekt',
    },
    ablauf: {
      line: 'Zeigen Sie uns den Ablauf, der die meiste Zeit frisst — wir sagen, ob er sich automatisieren lässt. Und ob es sich rechnet.',
      btn: 'Ablauf zeigen',
      subject: 'Ablauf',
    },
  },
};

/** Bestätigung unter der Wege-Liste, mit Sprung zum Ort des Effekts. */
export const hints: Record<Lang, Record<WegKey, { t: string; a: string; al: string }>> = {
  de: {
    idee: {
      t: 'Ausgewählt. MyMove steht unten jetzt vorn — und der Kontakt fragt nach Ihrer Idee.',
      a: '#arbeit',
      al: 'Ansehen ↓',
    },
    bau: {
      t: 'Ausgewählt. SoundX steht unten jetzt vorn — und der Kontakt fragt nach Ihrem Projekt.',
      a: '#arbeit',
      al: 'Ansehen ↓',
    },
    ablauf: {
      t: 'Ausgewählt. Eine Automatisierungs-Referenz folgt in Kürze — der Kontakt fragt nach Ihrem Ablauf.',
      a: '#kontakt',
      al: 'Zum Kontakt ↓',
    },
  },
};
