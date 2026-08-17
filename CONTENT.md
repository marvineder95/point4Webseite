# Point4 — Inhalte vor Layout (Arbeitsdokument)

> Erst Texte, dann Design. Dieses Dokument ist die Textgrundlage für die neue One-Page-Struktur
> (Stand: 2026-08-06, nach Feedback „zu editorial" + Brainstorming-Spec).
> Alles in `[ECKIGEN KLAMMERN]` muss mit echten bzw. ehrlich geschätzten Werten gefüllt werden, BEVOR das Layout gebaut wird.

---

## 0. Schreibregeln (gelten für jede Zeile)

- Zahlen statt Adjektive. „~4 Stunden pro Woche" schlägt „viel Zeit".
- Schätzungen klingen wie Schätzungen: „ok.", „~", „im Testbetrieb". Keine erfundene Präzision —
  „87 % Zeitersparnis" aus einem Projekt, das noch nicht live ist, wäre genau der Hype, den wir nicht machen.
- „KI"/„AI" nur, wenn es etwas Konkretes bezeichnet. Nie als Verkaufsargument.
- Verboten: „unlock", „Revolution", „digitale Transformation", „Potenzial entfesseln",
  Bescheidenheits-Deklarationen („wir sind bodenständig") — Bescheidenheit zeigt sich im Ton, nicht als Behauptung.
- Pro Abschnitt max. 3–4 sichtbare Sätze. Der Rest hinter „Mehr lesen".
- Kein Formulierung, die nach „bevor Sie viel Geld ausgeben" klingt. Transparenz ≠ Billigkeit.
- Keine Preis-GARANTIEN („fixer Preis", „Festpreis-Garantie"). Es ist Software — konkret und
  nachvollziehbar ja, Garantie nein. Formel: „ein klares Angebot", nicht „der Preis steht fest".
- Wir beurteilen nie, was jemand BRAUCHT — das steht uns nicht zu. Wir beurteilen, ob sich etwas
  rechnet, ob es Overkill ist oder ob die Idee trägt. Also: „Das rechnet sich nicht“, nie „Das braucht ihr nicht“.

---

## 1. Hero — „Was ist das?"

**H1 (Marke):**
> Auf den Punkt.

**Subline (die drei Anker: MVP / Produkte / Automatisierung):**
> Point4 ist ein Studio für Web-Software aus Österreich. Wir bauen MVPs, fertige Produkte
> und Automatisierungen für kleine und mittlere Betriebe — Software, die sich rechnet.

**Transparenz-Zeile:**
> Ein klares Angebot, bevor Sie irgendetwas unterschreiben.

*Alternative H1, falls „Auf den Punkt." als zu wenig informativ empfunden wird:*
> Software, die sich rechnet.

---

## 2. Wege — „Ist das was für mich?" (Wahl der Ausgangslage)

Drei Einstiege nach Situation des Besuchers, nicht nach Leistungskatalog.
**Mechanik (beschlossen):** Klick = Deklaration. Effekt: passender Case wird im Grid nach oben
gestellt und visuell hervorgehoben (KEIN Filter — die anderen bleiben sichtbar), CTA-Text wechselt.
Zustand über URL-Param (`?weg=idee|bau|ablauf`), kein Cookie, kein Tracking.
Ohne Wahl funktioniert die Seite vollständig (neutrale Default-Version).

### Weg 1 — „Ich habe eine Idee."
> **MVP in Wochen.** Erst prüfen, ob der Markt es will — dann ausbauen.
> Klein anfangen heißt: schneller wissen, ob es trägt. Nicht: billiger bauen.

Argument: Risiko und Tempo, nicht Geld.
**CTA-Variante:** „Erzählen Sie uns die Idee — wir sagen ehrlich, ob ein MVP der richtige erste Schritt ist."
Hebt hervor: Case **MyMove**.

### Weg 2 — „Ich will etwas bauen lassen."
> **Produkt oder Website, bis zum laufenden Betrieb.** Entwurf, Entwicklung, Wartung —
> Sie sprechen immer mit dem, der baut.

Deckt ab: Web-Apps UND Websites (Entscheidung 2026-08-06: Websites bleiben im Angebot).
**CTA-Variante:** „Reden wir über Ihr Projekt."
Hebt hervor: Case **Diese Website** (bis der erste Kunden-Produktcase existiert).

### Weg 3 — „Bei uns passiert dieselbe Arbeit jede Woche wieder."
> **Automatisierung.** Daten von Hand von einem System ins andere übertragen?
> Berichte, Rechnungen, Bestände — das kann von selbst laufen.

Sprache der Probleme, nicht der Technologie.
**CTA-Variante:** „Zeigen Sie uns den Ablauf, der die meiste Zeit frisst."
Hebt hervor: Case **Verska**.

---

## 3. Arbeit — „Funktioniert das?" (Case-Grid, stärkste Sektion)

Grid, komplett sichtbar, KEIN Carousel (NN/g: Interaktion mit Slides ab dem zweiten ist marginal).
Karte = 3 Zeilen: Problem (1 Satz) / Lösung (1 Satz) / Ergebnis (Zahl).
„Mehr lesen" klappt den Langtext auf (150–200 ms). Demo nur, wenn sie ohne Login und ohne Pflege läuft.

### Case 1 — SoundX *(Typ: Website)* — NEU 2026-08-10, vom Main übernommen

| | sichtbar |
|---|---|
| Problem | Eine Musik-Investment-Plattform mit einem Konzept, das man beim ersten Besuch verstehen muss — sonst registriert sich niemand. |
| Lösung | Eine Website mit klarem Markenauftritt: Konzept, Ablauf, Registrierung — ohne Umwege. |
| Ergebnis | [KENNZAHL oder ehrliche Aussage — Main hatte nur „Klar, schnell, bezahlbar"] |

**Langtext (Entwurf 2026-08-11, nach Besuch von soundx.at):**
> SoundX ist eine junge Plattform aus Österreich: Fans beteiligen sich früh an Musikprojekten,
> Artists finanzieren Produktion und Tour, ohne die Kontrolle abzugeben. Ein Konzept, das es so
> noch nicht gibt — die Website muss es in Sekunden erklären.
> Wir haben den Auftritt dafür gebaut: das Modell in vier Schritten, eine klare Marke,
> Registrierung für den Early Access — auf Deutsch und Englisch.

**Demo:** die Website selbst — **soundx.at** (live).
**Assets:** `assets/soundx-hero.jpg`, `assets/SoundXReferenz.png`.
*(Kontext: SoundX ist in der Early-Access-Phase — Firma „Flexible Kapitalgesellschaft" in Baden/AT.
Für die Ergebnis-Zeile bietet sich später eine Zahl aus dem Early Access an, z. B. Registrierungen.)*

### Case 2 — MyMove *(Typ: MVP)*

| | sichtbar |
|---|---|
| Problem | Umzüge wurden mit Zetteln, Anrufen und Excel geplant — Termine, Aufgaben, Übergaben an zehn Orten. |
| Lösung | Eine Web-App, die alles in eine Liste bringt: wer, was, bis wann. |
| Ergebnis | [ZAHL aus dem Testbetrieb — z. B. „~X Umzüge geplant" oder „aus X Telefonaten wurden Y". Falls es noch keine gibt: Status ehrlich benennen, Zeile „in Arbeit seit Frühjahr 2026".] |

**Langtext:** [2–3 Sätze: für wen, was das MVP bewusst NICHT kann, was Validierung hier heißt,
gleicher Stack, gleicher Ansatz: klein anfangen.]
**Demo:** [offen — nur falls ohne Login machbar.]

**ENTFERNT (Entscheidung Damian, 2026-08-10):** Verska und „Diese Website" sind VORERST raus.
Aktuelle Karten: **MyMove (MVP, Weg 1)** + **SoundX (Website, Weg 2)**.

**Mix-Check (Spec: min. 1× MVP, 1× Produkt/Website, 1× Automatisierung):** aktuell NICHT erfüllt —
**Weg 3 (Automatisierung) hat keinen Case.** Kandidaten aus §7 (E-Mail-Kategorisierung 70 % /
Projektcontrolling −50 %) — sobald die Zahlen verifiziert sind. Bis dahin zeigt Weg 3 im Prototyp
den ehrlichen Hinweis „Referenz folgt in Kürze". Auch Point4 Spin (§7) ist Kandidat für Weg 2/Produkt.

---

## 3b. Förderungen — „Zahlt das wer mit?" (NEU 2026-08-13, aus dem Design-Projekt „Evolution Struktur")

Kurzes Zwischenwort zwischen Arbeit und Wir, kein voller Screen. Kein Anspruch auf Vollständigkeit,
keine Programm-Namen (Töpfe ändern sich laufend — Namen würden veralten).

> ## Software, die sich doppelt rechnet.
> Viele Digitalisierungsprojekte in Österreich sind förderfähig — über Bundes- und Landesprogramme.
> Welche Töpfe gerade offen sind, ändert sich laufend. Wir prüfen mit Ihnen im Erstgespräch,
> welche Förderung für Ihr Projekt in Frage kommt, und der Antrag wird vor Projektstart gestellt —
> so, wie es die Programme verlangen.
>
> Kein Anspruch, keine Garantie — aber eine ehrliche Einschätzung, ob und wo es sich lohnt.

## 4. Wir — „Wer steckt dahinter?"

Kurz, am Ende. [FOTOS: ja/nein klären — Spec sagt „Twarze"; bisherige Version war rein typografisch.]

> **Marvin Eder** — Ich höre zuerst zu, dann bauen wir. Fast zehn Jahre Selbstständigkeit in verschiedenen Branchen.
>
> **Damian Kawalec** — Gute Software merkt man nicht an Komplexität, sondern daran, wie einfach sie den Alltag macht.

*(David Schwarz steht auf Main als Co-Founder · Entwicklung, ist aber laut Damian [2026-08-10] VORERST NICHT auf der neuen Seite. Markup bleibt skalierbar — falls er später dazukommt, eine Zeile ergänzen.)*

**Vertrauenssatz (Pflicht laut Spec — das Eingeständnis):**
> Manchmal ist unsere Einschätzung nach dem ersten Gespräch: „Das rechnet sich nicht.“
> Auch das sagen wir — es kostet Sie nichts, es zu hören.

*(Nicht „Das braucht ihr nicht" — was jemand braucht, beurteilen wir nicht. Ob es sich rechnet, schon.)*

**Schlusszeile:**
> Sie sprechen immer mit dem, der baut.

---

## 5. Kontakt / CTA

**Neutral (Default):**
> ## Kommen wir zum Punkt.
> Kein Formular. Eine E-Mail genügt — wir antworten innerhalb von 48 Stunden.
> **kontakt@point4studios.at**
> Erstgespräch: 30 Minuten, kostenlos. Danach eine ehrliche Einschätzung und ein klares Angebot — bevor Sie sich festlegen.

**Kontextuelle Button-/Zeilen-Varianten** (folgen dem gewählten Weg, siehe Abschnitt 2):
- Weg 1: „Erzählen Sie uns die Idee …"
- Weg 2: „Reden wir über Ihr Projekt."
- Weg 3: „Zeigen Sie uns den Ablauf, der die meiste Zeit frisst."

[OFFEN: nur Mail, oder Mail + Calendly-Link? Kein klassisches Formular zum Start — Annahme, bestätigen.]

---

## 6. Ausfüllliste (vor dem Layout!)

- [ ] SoundX: Ergebnis-Zeile (Kennzahl oder ehrliche Aussage) — **Marvin** *(Langtext-Entwurf + Live-Link soundx.at: erledigt 2026-08-11)*
- [ ] MyMove: eine belastbare Zahl aus dem Testbetrieb ODER ehrlicher „in Arbeit"-Status
- [ ] Weg 3 (Automatisierung): Case aus §7 verifizieren (sind 70 % / −50 % echt?) und übernehmen
- [ ] Fotos im „Wir"-Abschnitt: ja/nein
- [ ] Kontakt: Calendly ja/nein
- [ ] Offene Design-Entscheidungen (separat vom Text): Serif-Akzent vs. ohne Serifen · Sprachen (Annahme: DE zuerst, EN später) · Typo-Details

---

## 7. Material vom Main-Branch (Import 2026-08-10, Commit `0a18c95`)

Marvins Stand der alten Seite enthält REALE Referenzen — Kandidaten für das Case-Grid
(ersetzen/ergänzen vermutlich Abschnitt 3; Entscheidung mit Damian ausständig, seine Anmerkung
„die Case-Beschreibungen sind falsch" bezieht sich wohl hierauf):

| Case | Typ / Weg | Ergebnis (laut Main) | Assets |
|---|---|---|---|
| **SoundX** — Website für eine Musik-Investment-Plattform | Website → Weg 2 | ohne Zahl („Klar, schnell, bezahlbar") | `assets/soundx-hero.jpg`, `assets/SoundXReferenz.png` |
| **E-Mail-Kategorisierung** für einen Online-Händler (Anfragen automatisch klassifiziert, priorisiert, zugewiesen) | Automatisierung → Weg 3 | **70 % schnellere Reaktionszeit** | (kein echtes Bild — auf Main Platzhalter) |
| **Projektcontrolling** für eine Beratungsagentur (Dashboard: Projekte, Stundenbudgets, Deadlines; Reports automatisch) | Internes Tool → Weg 3 | **−50 % Zeit für Reports** | (kein echtes Bild — auf Main Platzhalter) |
| **Point4 Spin** — interaktives Event-Glücksrad (Buzzer-Hardware, Branding, kontrollierte Gewinnverteilung, Live-Statistik) | Eigenprodukt → Weg 2 | ohne Zahl („Spielerisch Leads generieren") | `assets/point4spin-hero.jpg`, `assets/Point4Spin.png` |

**VOR ÜBERNAHME PRÜFEN:** Sind 70 % / −50 % echte Kundenzahlen oder Schätzungen? (Schreibregel:
Schätzungen als Schätzungen kennzeichnen.) Sind Online-Händler/Beratungsagentur reale, nennbare Projekte?

**Team laut Main: DREI Personen** — Marvin Eder (Co-Founder · Kundenkontakt & Strategie),
Damian Kawalec (Co-Founder · Finanzen & Entwicklung), **David Schwarz (Co-Founder · Entwicklung)**.
Achtung: „Teamfotos" auf Main sind Nintendo-Renders (Mario/Luigi/Yoshi) — Platzhalter-Witz,
rechtlich NICHT verwendbar. Bis echte Porträts da sind: Initialen (so im Prototyp C umgesetzt).

**Wiederverwendbares Copy vom Main:**
- Erstgespräch, 3 Schritte: Kurzes Gespräch („was Sie im Alltag wirklich nervt") → Prozess-Check
  (wo Automatisierung/Tool den größten Impact hat) → Nächste Schritte („klare Handlungsempfehlung —
  ob mit uns oder ohne, ganz unverbindlich"). Passt 1:1 zur CTA-Note.
- FAQ (5 Fragen) — v. a. die Kosten-Antwort ist gut kalibriert: „Kleine Automatisierungen starten
  im unteren vierstelligen Bereich, größere interne Tools bei mittleren vierstelligen Beträgen" —
  konkret ohne Garantie. Dauer: „Wochen" bzw. „6–12 Wochen". DSGVO/EU-Server-Antwort ebenfalls brauchbar.
- Kandidat für die neue Seite: FAQ als kompakte Sektion ODER die Kosten-/Dauer-Antworten in die
  Case-Langtexte bzw. CTA-Note einweben (Spec: max 3–4 sichtbare Sätze pro Abschnitt).

---

*Quellen: Brainstorming-Spec 2026-08-06 · Prototyp `prototypes/variant-b/index.html` (Ton & einzelne Zeilen übernommen, Scroll-Choreografie entfällt) · Main-Branch `0a18c95` (Referenzen, Team, FAQ).*
