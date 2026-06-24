# Point4 Studios Website - Agent Guide

## Project Overview

This is the company website for **Point4 Studios GmbH** (legally operated under *Eder & Steiner GmbH*), a Vienna-based digital agency specializing in AI adoption, software development, and growth support for Austrian SMEs. It is a premium, single-page website built with pure HTML, CSS, JavaScript, and PHP — intentionally using no external frameworks or build tools for maximum performance and simplicity.

**Key Characteristics:**
- Single-page application with anchor-based navigation (`index.html`)
- Additional static legal pages (`imprint.html`, `privacy.html`)
- Vanilla stack (no React, Vue, Angular, npm, or build tools)
- Bilingual support (German/English) via JavaScript translation system
- Fully responsive design with mobile-first approach
- Desktop sidebar navigation (fixed 240px left sidebar at viewport widths >= 1025px)
- PHP contact form with security features
- Progressive Web App manifest (`site.webmanifest`)

**No configuration files** like `package.json`, `pyproject.toml`, or `Cargo.toml` exist — this is intentional as the project uses zero dependencies.

---

## File Structure

```
point4-studios/
├── index.html                   # Main single-page website (~1074 lines)
├── style.css                    # Complete stylesheet (~4024 lines) with CSS variables
├── script.js                    # JavaScript (~1233 lines) - interactions & translations
├── contact.php                  # PHP form handler (~364 lines) with validation
├── email-templates.php          # Bilingual HTML email templates for confirmation emails
├── test-mail.php                # PHP mail() diagnostics script
├── imprint.html                 # Legal imprint page (~251 lines) - Austrian law compliance
├── privacy.html                 # Privacy policy page (~341 lines) - DSGVO/GDPR compliance
├── site.webmanifest             # PWA manifest for installability
├── README.md                    # Human-readable documentation
├── AGENTS.md                    # This file
└── assets/
    ├── Point4DesignOhneSlogan.png        # Logo variant without slogan (header/footer)
    ├── Point4DesignOhneHintergrund.png   # Logo with transparent background
    ├── logo-small.png                    # Small logo variant
    ├── point4LaptopDE.png                # Services visual (German)
    ├── point4LaptopEN.png                # Services visual (English)
    ├── point4WarumMitUnsGrafik.png       # Trust section visual (German)
    ├── point4WhyWithUsGrafik.png         # Trust section visual (English)
    ├── point4KundenImg.png               # Clients section visual
    ├── point4GuideImg.png                # Resource/guide section visual
    ├── point4Bommerrang.mp4              # Hero background video
    ├── point4Bommerrang-poster.jpg       # Hero video poster frame
    ├── point4-ai-guide-de.pdf            # Downloadable AI guide (German)
    ├── point4-ai-guide-en.pdf            # Downloadable AI guide (English)
    ├── android-chrome-192.png            # PWA icon (192x192)
    ├── android-chrome-512.png            # PWA icon (512x512)
    ├── apple-touch-icon.png              # iOS home screen icon (180x180)
    ├── favicon-16.png                    # Browser favicon (16x16)
    ├── favicon-32.png                    # Browser favicon (32x32)
    └── favicon.ico                       # Legacy favicon
```

---

## Technology Stack

### Frontend
- **HTML5**: Semantic markup, accessibility attributes (`aria-label`), inline SVG icons
- **CSS3**:
  - CSS Custom Properties (variables) for theming in `:root`
  - Flexbox and CSS Grid for layouts
  - Media queries for responsive design (breakpoints: 1024px, 768px, 480px)
  - Intersection Observer for scroll-triggered animations
  - `backdrop-filter` and radial gradients for ambient glow effects
  - `@media (prefers-reduced-motion: reduce)` and `@media (prefers-contrast: high)` for accessibility
- **Vanilla JavaScript (ES6+)**:
  - DOM manipulation with `querySelector`/`getElementById`
  - Fetch API for AJAX form submission to `contact.php`
  - `localStorage` for language persistence (`p4s-language`)
  - Event delegation pattern
  - `IntersectionObserver` for scroll animations
  - Mouse-move parallax effect on hero section (desktop only)
  - Card glow effects that follow cursor position

### Backend
- **PHP 7.4+**: Server-side form handling
  - Native `mail()` function for email delivery (multipart/alternative: plain text + HTML)
  - Session-based rate limiting (max 3 submissions per 5 minutes)
  - Input sanitization with `htmlspecialchars()` and `filter_var()`
  - Honeypot field (`website`) for bot detection
  - CORS origin whitelist
  - Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`)

### External Resources
- **Google Fonts**: `Inter` (weights 400-700) and `Space Grotesk` (weights 400-700), loaded with `preconnect`
- **Inline SVG icons**: No icon library dependencies — all icons are inline `<svg>` elements

---

## Architecture Details

### HTML Structure (`index.html`)

The page is organized into semantic sections:

1. **Header** (`<header class="header" id="header">`): Fixed top navigation on mobile/tablet; transforms into a 240px fixed left sidebar on desktop (>=1025px). Contains logo, nav links with SVG icons, language toggle (DE/EN), and mobile hamburger menu.
2. **Hero** (`<section class="hero" id="hero">`): Full-viewport intro with ambient glow, grid floor texture, floating particles, badge, headline, subtitle, dual CTAs, and a cinematic video sculpture. Bottom bar with 4 feature highlights.
3. **Services** (`<section class="services" id="services">`): Asymmetric layout with headline + featured card (Webseiten) on top, 4 service cards below (Automation, KI, Tools, Support), and a footer CTA bar.
4. **About** (`<section class="about" id="about">`): Two-column layout with value cards (Verständlich, Direkt, Pragmatisch, Langfristig) and a sticky "How we work" card.
5. **Trust** (`<section class="trust" id="trust">`): Editorial layout with statements on the left, visual on the right, and a proof strip (10+ Jahre, 100% KMU-Fokus, 0 Buzzwords, Wien/Österreich).
6. **Process** (`<section class="process" id="process">`): 4-step timeline (Analyse, Potenziale, Lösung, Weiterentwickeln) with alternating left/right layout and center connecting line.
7. **Outcomes** (`<section class="outcomes" id="outcomes">`): Before/After comparison blocks showing concrete improvements.
8. **Clients** (`<section class="clients" id="clients">`): Hero row with headline + visual, 4 client pain-point cards, and a bottom CTA bar.
9. **Resource** (`<section class="resource" id="resource">`): Lead magnet section promoting a free AI Readiness Guide with download link to PDF.
10. **Contact** (`<section class="contact" id="contact">`): Two-column layout with contact info/methods and AJAX-powered form.
11. **Footer** (`<footer class="footer">`): 4-column grid with brand info, navigation, legal links, and language toggle.

**Translation System:**
All translatable elements have a `data-i18n` attribute matching a key in the JavaScript `translations` object:
```html
<h2 data-i18n="services.title">Lösungen, die mit Ihrem Unternehmen mitwachsen.</h2>
```
Additionally, image sources and hrefs can be translated via `data-i18n-src` and `data-i18n-href` attributes.

### CSS Architecture (`style.css`)

**CSS Variables (Dark Mode Only):**
- `:root` — Dark mode variables (default and only mode on the main site)
- Variables cover colors, typography, spacing, shadows, transitions, border radius

**Key Variable Categories:**
```css
--color-primary: #0a0f1a;           /* Main background */
--color-accent: #3b82f6;             /* Primary accent (blue) */
--color-accent-light: #60a5fa;       /* Light accent */
--color-accent-cyan: #7EEDEB;        /* Secondary accent (cyan) */
--color-text: #f8fafc;               /* Main text */
--font-primary: 'Inter', sans-serif;
--font-display: 'Space Grotesk', sans-serif;
```

**Desktop Sidebar Navigation:**
At viewports >= 1025px, the header becomes a fixed left sidebar (`width: 240px`), and the body receives `margin-left: 240px`. This is a defining layout characteristic of the site.

**Responsive Breakpoints:**
- `1024px`: Tablet — grids collapse to single column, sidebar reverts to top header, footer becomes 2-column
- `768px`: Mobile — hamburger menu appears, nav becomes full-screen overlay, hero CTAs stack vertically, process timeline simplifies to left-aligned, values grid becomes single column, footer stacks
- `480px`: Small mobile — service/client grids become single column, further font size reductions, hero badge hidden

### JavaScript Architecture (`script.js`)

**Main Components:**

1. **Translation System** (`translations` object):
   - Flat structure with dot notation: `translations.de['key.subkey']`
   - ~200+ translation keys per language covering all sections
   - `updateContent()` applies translations to all `[data-i18n]`, `[data-i18n-href]`, and `[data-i18n-src]` elements
   - Default language: German (`de`)

2. **State Management** (`state` object):
   ```javascript
   const state = {
       language: localStorage.getItem('p4s-language') || 'de'
   };
   ```

3. **Feature Modules:**
   - `initLanguage()` / `toggleLanguage()` — Language switching with DOM text updates
   - `toggleMobileMenu()` / `closeMobileMenu()` — Mobile navigation toggle
   - `handleFormSubmit()` — AJAX form submission with client-side validation
   - `initScrollAnimations()` — Intersection Observer setup with multiple animation types
   - `initSmoothScroll()` — Anchor link smooth scrolling
   - `initHeroParallax()` — Mouse-tracking parallax on hero content (desktop only)
   - `initCardGlows()` — Cursor-following glow effects on interactive cards
   - `handleScroll()` — Header background change on scroll + active nav highlighting
   - `animateCounter()` — Animated number counting for stat cards

**Scroll Animation Types:**
- `.animate-on-scroll.fade-up` — Fade in from below
- `.animate-on-scroll.fade-left` — Fade in from left
- `.animate-on-scroll.fade-right` — Fade in from right
- `.animate-on-scroll.fade-scale` — Scale + fade entrance
- `.stagger-children` — Staggered children animation with 90ms delays
- `.section-label` — Slide in from left
- `.hero-stagger` — Hero load animation with sequential delays
- `.img-reveal` — Clip-path image reveal animation
- `.line-reveal` — Decorative line scale animation

### PHP Architecture (`contact.php`)

**Configuration (edit before deployment):**
```php
$recipientEmail = 'hello@point4studios.at';   // Current recipient
$companyName = 'Point4 Studios GmbH';
$companyWebsite = 'https://point4studios.at';
$debugMode = false;                            // Set true for testing
```

**Security Features:**
- Input sanitization with `htmlspecialchars()` (name, company, message)
- Email validation with `filter_var()` and `FILTER_VALIDATE_EMAIL`
- Honeypot field (`website`) — bots filling it get a fake success response
- Rate limiting: max 3 submissions per 5 minutes per PHP session
- CORS origin whitelist (`https://point4studios.at`, localhost for dev)
- Security headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-XSS-Protection: 1; mode=block`
- Request method restriction (POST only)

**Email Delivery:**
- Sends both plain text and HTML (multipart/alternative with boundary)
- Subject: "Neue Kontaktanfrage von {name} - Point4 Studios"
- Includes sender IP, timestamp, and all form fields
- Reply-To header set to sender's email
- Confirmation email sent to user via `email-templates.php` (bilingual German/English)

### Legal Pages (`imprint.html`, `privacy.html`)

These pages are **standalone** and do not use `script.js`. They contain inline `<script>` blocks with minimal functionality:
- Theme toggle (reads/writes same `localStorage` key `p4s-theme`) — **Note: No light mode CSS is defined in `style.css`, so this toggle has no visual effect**
- Mobile menu toggle
- Current year in footer
- No translation system — content is hardcoded in German

**Important**: The legal pages have duplicated inline JavaScript. Changes to the main site's behavior must be manually mirrored in these files if consistency is desired.

---

## Development Workflow

### Local Development

**Option 1: PHP Built-in Server (Recommended — full functionality)**
```bash
php -S localhost:8000
# Open http://localhost:8000
# Contact form will work if PHP mail() is configured
```

**Option 2: Static Preview (No PHP functionality)**
```bash
python -m http.server 8000
# or
npx serve .
```

**Option 3: MAMP/XAMPP**
Copy files to `htdocs/` and access via `http://localhost/point4-studios`

### Making Changes

**Adding a New Section:**
1. Add HTML to `index.html` with appropriate `id` and semantic class names
2. Add corresponding styles to `style.css` using existing CSS variables
3. Add translation keys to both `de` and `en` objects in `script.js`
4. Apply `data-i18n` attributes to all translatable elements
5. Add navigation link in header if needed
6. Update scroll animation initialization in `initScrollAnimations()` if animations are desired

**Adding Translations:**
1. Add key-value pairs to both `translations.de` and `translations.en` in `script.js`
2. Use dot notation for nesting: `'section.element.property': 'value'`
3. Apply to HTML: `data-i18n="section.element.property"`
4. For translatable image sources: `data-i18n-src="section.image"`
5. For translatable links: `data-i18n-href="section.link"`
6. Test both languages thoroughly

**Modifying Styles:**
- Edit CSS variables in `:root` for global changes
- Use existing spacing variables (`--space-md`, `--space-lg`, etc.)
- Follow mobile-first approach (base styles, then media queries at 1024px, 768px, 480px)
- Remember the desktop sidebar navigation at >=1025px (`margin-left: 240px` on body)

**Modifying Form Behavior:**
- Client-side: Edit `handleFormSubmit()` in `script.js`
- Server-side: Edit validation and processing in `contact.php`
- Email template: Modify `$emailBody` and `$emailBodyHtml` in `contact.php`
- Confirmation email: Modify `email-templates.php`
- Remember to update validation error messages in both languages in `script.js`

**Updating Legal Pages:**
- `imprint.html`: Update company details, contact info, legal registrations
- `privacy.html`: Update data processing information, contact details
- Both pages use inline styles for `.legal-page`, `.legal-content`, `.legal-section`, and `.back-link`
- Both pages have inline JavaScript for theme toggling and mobile menu

---

## Testing Checklist

Before deployment, manually test:
- [ ] Both languages (DE/EN) display correctly on all sections
- [ ] Language preference persists across page reloads
- [ ] Contact form validation works (empty fields, invalid email, short message)
- [ ] Contact form submission shows success message
- [ ] Mobile menu opens/closes smoothly at < 768px viewport
- [ ] All anchor links scroll smoothly
- [ ] Scroll animations trigger correctly (fade-up, fade-left, blur-in, stagger)
- [ ] Responsive layout at 320px, 768px, 1024px, 1440px
- [ ] Desktop sidebar navigation works correctly at >=1025px
- [ ] Form rate limiting works (3 submissions per 5 minutes)
- [ ] Print styles hide unnecessary elements
- [ ] Reduced motion preference disables animations
- [ ] Hero parallax effect works on desktop (non-touch devices)
- [ ] Card glow effects follow cursor on hover

**Note**: There are no automated tests in this project. All testing is manual.

---

## Deployment

### Requirements
- PHP 7.4+ enabled web server
- `mail()` function configured OR SMTP access (consider PHPMailer if `mail()` is unreliable)
- Write permissions for session storage (rate limiting)
- SSL certificate (HTTPS strongly recommended)

### Deployment Steps
1. Upload all files to web server document root
2. Update `$recipientEmail` in `contact.php` to the correct business email
3. Set `$debugMode = false` in `contact.php`
4. Update CORS origins in `contact.php` if deploying to a different domain
5. Set file permissions:
   ```bash
   chmod 644 *.html *.css *.js *.php
   chmod 755 assets/
   ```
6. Configure SSL certificate (HTTPS)
7. Test contact form submission end-to-end

### DNS/Email Recommendations
- Set SPF record for domain
- Configure DKIM signing for better deliverability
- Monitor spam folder for test submissions
- The `From` header in emails is `hello@point4studios.at` — ensure this domain has proper DNS records

---

## Code Style Guidelines

### HTML
- Use semantic elements (`section`, `article`, `nav`, `header`, `footer`, `main`)
- All interactive elements must have accessible names (`aria-label`)
- Use `data-i18n` attributes for all user-facing text (except legal pages which are German-only)
- Indent with 4 spaces
- Inline SVG icons use `viewBox`, `fill="none"`, `stroke="currentColor"` for theme compatibility

### CSS
- Use CSS variables for all colors, spacing, typography, shadows, transitions
- Mobile-first media queries
- Group related properties together
- Comment section headers with `/* ============================================ */`
- Use `var(--transition-base)` and `var(--transition-fast)` for consistency
- Prefer `cubic-bezier(0.16, 1, 0.3, 1)` for premium-feel easing on animations

### JavaScript
- Use `const` and `let`, avoid `var`
- Prefer arrow functions for callbacks
- Use template literals for string concatenation
- Comment sections with `// ============================================`
- Handle errors in fetch requests with `.catch()`
- Use `localStorage` keys: `p4s-language`

### PHP
- Use `<?php` opening tags only (no short tags)
- Sanitize all user input before use with `htmlspecialchars()` and `filter_var()`
- Return JSON responses for AJAX endpoints
- Use `sendResponse()` helper for consistent API responses

---

## Security Considerations

**Implemented:**
- XSS protection via `htmlspecialchars()` on output
- CSRF protection via honeypot field (`website`)
- Rate limiting via PHP sessions (3 per 5 minutes)
- CORS whitelist for AJAX requests
- Security headers (`X-Frame-Options: DENY`, `X-XSS-Protection`, `X-Content-Type-Options: nosniff`)
- Input length limits (name: 2-100 chars, email: max 254 chars, message: 10-5000 chars)
- Email format validation with `FILTER_VALIDATE_EMAIL`

**Recommendations:**
- Add CAPTCHA (reCAPTCHA v3 or hCaptcha) if spam becomes an issue
- Consider using PHPMailer for SMTP instead of `mail()` for better reliability
- Implement proper CSP (Content Security Policy) header
- Add HTTPS redirect on server level
- Regularly review and update privacy policy (`privacy.html`) for legal compliance
- Keep imprint (`imprint.html`) information current with actual company registrations

---

## Known Issues & Technical Debt

1. **Orphaned Theme Toggle on Legal Pages**: `imprint.html` and `privacy.html` contain inline JavaScript that toggles a `data-theme` attribute and saves to `localStorage` as `p4s-theme`. However, `style.css` no longer contains any `[data-theme="light"]` rules, and `index.html`/`script.js` have no theme system at all. The toggle on legal pages has no visual effect.

2. **Legal Page JavaScript Duplication**: `imprint.html` and `privacy.html` contain duplicated inline JavaScript for theme toggling and mobile menu. Changes to the main site's mobile menu behavior in `script.js` must be manually mirrored in these files.

3. **No Build Process**: There is no asset minification, image optimization, or critical CSS extraction. For production performance gains, consider adding a simple build step.

4. **PHP mail() Reliability**: The contact form uses PHP's native `mail()` function, which can be unreliable on some shared hosting environments. Use `test-mail.php` to diagnose mail configuration issues on the server.

---

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- iOS Safari 13+
- Chrome Android 80+

Features used that may need polyfills for older browsers:
- CSS Custom Properties (widely supported)
- Intersection Observer API (widely supported)
- Fetch API (widely supported)
- `backdrop-filter` (supported in all modern browsers)

---

## Troubleshooting

**Form not sending:**
- Check PHP `mail()` configuration on server using `test-mail.php`
- Verify `$recipientEmail` is set correctly in `contact.php`
- Check server error logs
- Enable `$debugMode = true` temporarily to see submission data in error logs
- Test with `php -S localhost:8000` locally

**Translations not working:**
- Verify `data-i18n` attribute matches translation key exactly (case-sensitive)
- Check browser console for JavaScript errors
- Clear `localStorage` and reload
- Ensure key exists in BOTH `translations.de` and `translations.en`

**Styles not applying:**
- Ensure CSS file is not cached (hard refresh: Ctrl+F5 or Cmd+Shift+R)
- Check for CSS syntax errors in recent changes
- Verify HTML element selectors match

**Legal pages not matching main site:**
- Legal pages do not share `script.js` — they use inline scripts
- Any style or behavior changes to the main site may need to be manually copied to legal pages

---

## Version History

- **v1.0** (2026-04-10): Initial release
  - Single-page website with sidebar navigation
  - German/English language switch
  - PHP contact form with validation and confirmation emails
  - Premium scroll animations and hero parallax
  - Responsive design with mobile hamburger menu
  - Legal pages (imprint, privacy) for Austrian compliance
  - PWA manifest
