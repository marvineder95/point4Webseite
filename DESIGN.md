# Design System: Point4 Studios

> Single source of truth for generating Point4 Studios screens in Google Stitch.
> Paste this whole file as context, then prompt screen by screen.
> Brand voice: clear, honest, no buzzwords ("Klarheit statt Hype").
> UI copy language: German.

**Dials:** Variance 8 (offset / asymmetric, editorial) · Motion 4 (restrained, purposeful) · Density 3 (gallery-airy).

---

## 1. Visual Theme & Atmosphere

A calm, high-trust engineering studio rendered as a dark editorial one-pager. The mood is confident and quiet, not loud or salesy: think a well-lit architecture studio at night rather than a neon SaaS landing page. Deep near-black canvas, off-white type, a single restrained blue used sparingly. Structure is built from hairline rules and generous negative space, not heavy boxes or glow. Layouts are deliberately asymmetric and editorial — every section reads differently so the page never feels like a templated stack of identical blocks. The blue accent is the only color event on the page; everything else is a disciplined neutral.

---

## 2. Color Palette & Roles

- **Obsidian** (#0B0C0E) — Primary canvas / page background. Never pure black.
- **Graphite Surface** (#121316) — Elevated surfaces, cards when elevation is earned.
- **Graphite Raised** (#17191D) — Hover / active surface lift.
- **Bone** (#F3F3F1) — Primary text, headlines. Warm off-white, never pure white.
- **Ash** (#A6A8AC) — Secondary text, body copy, descriptions.
- **Slate Mute** (#6C6F74) — Metadata, captions, muted labels, step numbers.
- **Hairline** (rgba(255,255,255,0.10)) — 1px structural dividers and borders.
- **Cobalt Signal** (#3B6FD4) — THE single accent. CTAs, active nav, focus rings, one-word headline highlights, small markers. Saturation kept below 80% so it reads considered, not neon.
- **Cobalt Deep** (#2F59B0) — Solid fill behind white button text (ensures WCAG AA contrast).

One palette, cool-neutral throughout. No warm/cool gray fluctuation. The accent appears identically in every section — if it shows up once, it shows up everywhere with the same hue.

---

## 3. Typography Rules

- **Display:** `Space Grotesk` — geometric grotesk for headlines. Track-tight (letter-spacing about -0.03em), controlled scale via `clamp()`, hierarchy driven by weight and color, not raw size. Headlines feel deliberate, not screaming.
- **Body:** `Satoshi` — relaxed leading (1.6), max line length about 65 characters, rendered in Ash for secondary copy.
- **Mono:** `JetBrains Mono` — small uppercase labels, step indicators, stat figures, metadata. Wide tracking (0.2em) for micro-labels.
- **Emphasis:** to highlight a word inside a headline, use the accent color or italic of the SAME family. Never inject a foreign serif into a sans headline.
- **Banned:** `Inter`, system defaults, and all generic serifs (`Times New Roman`, `Georgia`, `Garamond`). Sentence case for everything except deliberate micro-labels.

---

## 4. Hero Section (signature treatment)

Asymmetric, never centered. Oversized display headline anchored to the left and allowed to breathe into large empty space on the upper right; the supporting visual is anchored bottom-right in its own clean zone — text never overlaps it.

- **Headline:** "Prozesse automatisieren. Effizienter arbeiten." with the second line in Cobalt Signal.
- **Inline-image typography (signature):** embed one small, rounded, type-height image inline within the headline as visual punctuation — for example a tiny rounded photo/visual sitting between "Prozesse" and "automatisieren", aligned to the cap height. It is punctuation, not decoration, and never overlaps the letters. On mobile it stacks below the headline.
- **Subline:** one short sentence about replacing manual work with smart systems (max ~16 words), in Ash.
- **CTA restraint:** exactly ONE primary CTA — "Erstgespräch buchen" (Cobalt Signal fill, white text). No secondary "Mehr erfahren" link in the hero.
- **Below the hero:** a single thin hairline strip of 4 short feature highlights (label + one-line desc), evenly spaced, no boxes.
- **Banned in hero:** scroll arrows, "Scroll", bouncing chevrons, version badges, trust micro-strips, any centered layout.

---

## 5. Component Stylings

- **Buttons:** Pill or 10px-radius, flat, no outer glow. Primary = Cobalt Deep fill + Bone text + tactile `-1px` translate on active. Secondary (outside hero only) = ghost with a Hairline border. If a button carries a trailing arrow, the icon sits in its own small circular wrapper flush to the right padding.
- **Cards:** Used ONLY where elevation communicates real hierarchy. Graphite Surface fill, 1px Hairline border, generous radius (about 1rem). Shadows are diffused and tinted to Obsidian, never pure black, never glow. In airy sections prefer hairline dividers and negative space over card containers.
- **Inputs / Forms:** Label above, optional helper text, error text below in a desaturated red. Focus ring in Cobalt Signal. No placeholder-as-label, no floating labels. Inputs on the page background with a Hairline border.
- **Loading:** Skeletal shimmer matching the final layout shape. No circular spinners.
- **Empty / Error states:** Composed and inline — a clear sentence and a next action, never a bare "No data" or a blocking alert dialog.

---

## 6. Layout Principles — break the one-pager template

This is the most important section. The default rhythm "centered heading → paragraph → image-on-the-side → button" repeated for every section is BANNED. It may appear at most once on the whole page. Every section uses a DIFFERENT layout family; no two adjacent sections share a composition. Build on a 12-column CSS grid contained to max-width 1280px, with deliberate asymmetry, dramatic type-scale contrast, and generous negative space. Elements occupy their own clean spatial zones — no overlapping text, no absolute-stacked content.

**Navigation:** a horizontal top bar that floats slightly detached from the top edge as a rounded "island" (logo left; links Home, Leistungen, Über uns, Warum mit uns, Prozess, Kunden, Kontakt; DE/EN toggle and one "Erstgespräch buchen" button on the right). Condenses on scroll, collapses to a hamburger / full-screen overlay on mobile. **No left sidebar.**

**Per-section composition (each distinct):**
1. **Hero** — asymmetric left-anchored split with inline-image typography (see section 4).
2. **Leistungen** — bento grid: one large featured tile ("Moderne Webseiten für KMUs") plus four smaller tiles of mixed sizes (Prozessautomatisierung, KI-gestützte Workflows, Interne Tools, Langfristige Betreuung). Never an equal 4-column row. At least two tiles carry a real visual or tint, not text-only.
3. **Über uns** — editorial: a very large left-aligned section title, the two founder cards offset vertically (staggered), portraits in tall rounded frames that break the grid baseline.
4. **Warum mit uns** — split-screen: the four differentiators stacked as a hairline-divided list on one half; the proof stats rendered as huge display figures (10+, 100%, 0, Wien) on the other.
5. **Prozess** — a horizontal / stepped path for the four steps (Analyse, Potenziale erkennen, Lösung umsetzen, Weiterentwickeln), with the numbers 01–04 as oversized faint ghost figures in Slate Mute behind each step's text.
6. **Kunden** — staggered masonry cards at varying heights with one highlighted; closes with a single full-width CTA bar. Not a tidy equal row.
7. **Kontakt** — asymmetric split: an oversized "Kontakt" treatment and contact details as a clean vertical list on one side; the form (Name, E-Mail, Unternehmen, Nachricht, privacy consent, "Erstgespräch anfragen") offset on the other.
8. **Footer** — editorial and large: prominent wordmark, minimal navigation, legal links (Impressum, Datenschutz).

**Hard rules:** CSS Grid over flexbox percentage math. Full-height sections use `min-h-[100dvh]`, never `h-screen`. One full dark theme top to bottom — no section flips to light.

---

## 7. Responsive Rules

- Below 768px every multi-column layout collapses to a single column. No exceptions, no horizontal scroll.
- Headlines scale via `clamp()`; body text never below 1rem.
- All tap targets minimum 44px.
- Inline hero images stack below the headline on mobile.
- Top nav collapses to a clean hamburger / full-screen overlay.
- Vertical section gaps scale with `clamp(3rem, 8vw, 6rem)`.

---

## 8. Motion & Interaction (restrained — Motion 4)

Motion is purposeful, never decorative — it communicates hierarchy, sequence, or feedback. Spring-based easing (`stiffness 100, damping 20`), never linear. Staggered cascade reveals as sections enter the viewport (translate-Y + opacity). Tactile press feedback on buttons. Hardware-accelerated `transform` and `opacity` only; never animate `top/left/width/height`. Honor `prefers-reduced-motion`. No infinite-loop animations on every element — the brand is calm; restraint is the point.

---

## 9. Anti-Patterns (Banned)

- No emojis anywhere.
- No `Inter`; no generic serifs.
- No pure black (#000000).
- No neon or outer-glow shadows; no AI purple/blue gradient aesthetic.
- No oversaturated accents; no gradient text on large headlines.
- No custom mouse cursors.
- No overlapping text/elements — clean spatial separation always.
- No 3-or-4 equal cards in a row; no repeated "text + image + button" section rhythm.
- No centered hero.
- No scroll cues ("Scroll to explore", arrows, bouncing chevrons), no version badges, no atmospheric locale/time strips.
- No generic names ("John Doe", "Max Mustermann", "Acme", "Nexus") — use real, plausible names.
- No fake-precise or fake-round numbers unless they are real brand metrics.
- No AI copy clichés ("Elevate", "Seamless", "Unleash", "Next-Gen"); no exclamation marks in success messages.
- No broken image links — use real assets or `picsum.photos` seeds.
- Maximum one eyebrow label per three sections; the headline alone usually categorizes a section.
