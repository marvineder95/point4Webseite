# Point4 Studios Website - Agent Guide

## Project Overview

This is the company website for **Point4 Studios GmbH**, a Vienna-based digital agency specializing in AI adoption, software development, and growth support for SMEs. It is a premium, single-page website built with pure HTML, CSS, JavaScript, and PHP - intentionally using no external frameworks for maximum performance and simplicity.

**Key Characteristics:**
- Single-page application with anchor-based navigation
- Vanilla stack (no React, Vue, Angular, or build tools)
- Bilingual support (German/English)
- Dark/Light theme toggle
- PHP contact form with security features
- Fully responsive design

## File Structure

```
point4-studios/
├── index.html          # Main HTML file (560 lines) - single-page structure
├── style.css           # Complete stylesheet (~1400 lines) with CSS variables
├── script.js           # JavaScript (586 lines) - interactions & translations
├── contact.php         # PHP form handler (337 lines) with validation
├── README.md           # User documentation
├── AGENTS.md           # This file
└── assets/
    └── logo.png        # Company logo (place branding assets here)
```

**No configuration files** like `package.json`, `pyproject.toml`, or `Cargo.toml` exist - this is intentional as the project uses zero dependencies.

## Technology Stack

### Frontend
- **HTML5**: Semantic markup, accessibility attributes
- **CSS3**: 
  - CSS Custom Properties (variables) for theming
  - Flexbox and CSS Grid for layouts
  - Media queries for responsive design
  - Intersection Observer for scroll animations
- **Vanilla JavaScript (ES6+)**:
  - DOM manipulation
  - Fetch API for form submission
  - localStorage for state persistence
  - Event delegation pattern

### Backend
- **PHP 7.4+**: Server-side form handling
  - Native `mail()` function for email delivery
  - Session-based rate limiting
  - Input sanitization and validation

### External Resources
- Google Fonts: `Inter` and `Space Grotesk` (loaded with `preconnect`)
- Inline SVG icons (no icon library dependencies)

## Architecture Details

### HTML Structure (index.html)

The page is organized into semantic sections:

1. **Header** (`<header>`): Fixed navigation with logo, nav links, language toggle, theme toggle
2. **Hero** (`<section id="hero">`): Full-viewport intro with animated elements
3. **Services** (`<section id="services">`): 4-column service cards grid
4. **About** (`<section id="about">`): Company info with stats cards
5. **Process** (`<section id="process">`): 4-step workflow display
6. **Clients** (`<section id="clients">`): Target audience cards
7. **Contact** (`<section id="contact">`): Contact form and info
8. **Footer** (`<footer>`): Navigation, legal links, theme/lang controls

**Translation System:**
All translatable elements have a `data-i18n` attribute matching a key in the JavaScript `translations` object:
```html
<h2 data-i18n="services.title">Was wir für Sie tun</h2>
```

### CSS Architecture (style.css)

**CSS Variables (Theming):**
- `:root` - Dark mode variables (default)
- `[data-theme="light"]` - Light mode overrides
- Variables cover colors, typography, spacing, shadows, transitions

**Key Variable Categories:**
```css
--color-primary: #0a0f1a;           /* Main background */
--color-accent: #3b82f6;             /* Primary accent (blue) */
--color-accent-cyan: #22d3ee;        /* Secondary accent */
--color-text: #f8fafc;               /* Main text */
--font-primary: 'Inter', sans-serif;
--font-display: 'Space Grotesk', sans-serif;
```

**Responsive Breakpoints:**
- `1024px`: Tablet - grids collapse to single column
- `768px`: Mobile - hamburger menu appears, layout stacks
- `480px`: Small mobile - further simplifications

### JavaScript Architecture (script.js)

**Main Components:**

1. **Translation System** (`translations` object):
   - Nested structure: `translations.de['key.subkey']`
   - ~140 translation keys per language
   - `updateContent()` applies translations to DOM

2. **State Management** (`state` object):
   ```javascript
   const state = {
       language: localStorage.getItem('p4s-language') || 'de',
       theme: localStorage.getItem('p4s-theme') || 'dark'
   };
   ```

3. **Feature Modules:**
   - `initTheme()` / `toggleTheme()` - Theme switching
   - `initLanguage()` / `toggleLanguage()` - Language switching  
   - `toggleMobileMenu()` - Mobile navigation
   - `handleFormSubmit()` - AJAX form submission
   - `initScrollAnimations()` - Intersection Observer setup
   - `initSmoothScroll()` - Anchor link smooth scrolling

### PHP Architecture (contact.php)

**Security Features:**
- Input sanitization with `htmlspecialchars()`
- Email validation with `filter_var()`
- Honeypot field (`website`) for bot detection
- Rate limiting: max 3 submissions per 5 minutes per session
- CORS origin whitelist
- Security headers (XSS protection, frame options)

**Email Delivery:**
- Sends both plain text and HTML (multipart/alternative)
- Confirmation email to user
- Reply-To header set to sender

**Configuration (edit before deployment):**
```php
$recipientEmail = 'hello@point4studios.at';  // Change this
$debugMode = false;                           // Set true for testing
```

## Development Workflow

### Local Development

**Option 1: PHP Built-in Server (Recommended)**
```bash
php -S localhost:8000
# Open http://localhost:8000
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
1. Add HTML to `index.html` with appropriate `id`
2. Add corresponding styles to `style.css`
3. Add translation keys to both `de` and `en` objects in `script.js`
4. Add `data-i18n` attributes to translatable elements
5. Add navigation link if needed

**Adding Translations:**
1. Add key-value pairs to both `translations.de` and `translations.en`
2. Use dot notation for nesting: `'section.element.property': 'value'`
3. Apply to HTML: `data-i18n="section.element.property"`

**Modifying Styles:**
- Edit CSS variables in `:root` for global changes
- Use existing spacing variables (`--space-md`, etc.)
- Follow mobile-first approach (base styles, then media queries)

**Modifying Form Behavior:**
- Client-side: Edit `handleFormSubmit()` in `script.js`
- Server-side: Edit validation and processing in `contact.php`
- Email template: Modify `$emailBody` and `$emailBodyHtml` in `contact.php`

### Testing Checklist

Before deployment, test:
- [ ] Both languages (DE/EN) display correctly
- [ ] Theme toggle persists across page reloads
- [ ] Language preference persists across page reloads
- [ ] Contact form validation works
- [ ] Mobile menu opens/closes smoothly
- [ ] All anchor links scroll smoothly
- [ ] Form submission shows success message
- [ ] Scroll animations trigger correctly
- [ ] Responsive layout at 320px, 768px, 1024px, 1440px

## Deployment

### Requirements
- PHP 7.4+ enabled web server
- `mail()` function configured OR SMTP access
- Write permissions for session storage (rate limiting)

### Deployment Steps
1. Upload all files to web server document root
2. Update `$recipientEmail` in `contact.php`
3. Set `$debugMode = false` in `contact.php`
4. Set file permissions:
   ```bash
   chmod 644 *.html *.css *.js *.php
   chmod 755 assets/
   ```
5. Configure SSL certificate (HTTPS recommended)
6. Test contact form submission

### DNS/Email Recommendations
- Set SPF record for domain
- Configure DKIM signing for better deliverability
- Monitor spam folder for test submissions

## Code Style Guidelines

### HTML
- Use semantic elements (`section`, `article`, `nav`)
- All interactive elements must have accessible names (`aria-label`)
- Use `data-i18n` attributes for all user-facing text
- Indent with 4 spaces

### CSS
- Use CSS variables for all colors, spacing, typography
- Follow BEM-like naming: `.block-element--modifier`
- Mobile-first media queries
- Group related properties together
- Comment section headers

### JavaScript
- Use `const` and `let`, avoid `var`
- Prefer arrow functions for callbacks
- Use template literals for string concatenation
- Comment sections with `// ============`
- Handle errors in fetch requests

### PHP
- Use `<?php` opening tags only (no short tags)
- Sanitize all user input before use
- Use prepared statements mentality (even though no DB is used)
- Return JSON responses for AJAX endpoints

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

## Security Considerations

**Implemented:**
- XSS protection via `htmlspecialchars()`
- CSRF protection via honeypot field
- Rate limiting via PHP sessions
- CORS whitelist for AJAX requests
- Security headers (X-Frame-Options, X-XSS-Protection)

**Recommendations:**
- Add CAPTCHA if spam becomes an issue
- Consider using PHPMailer for SMTP instead of `mail()`
- Implement proper CSP (Content Security Policy) header
- Add HTTPS redirect on server level

## Troubleshooting

**Form not sending:**
- Check PHP `mail()` configuration
- Verify `$recipientEmail` is set correctly
- Check server error logs
- Enable `$debugMode` temporarily

**Translations not working:**
- Verify `data-i18n` attribute matches translation key exactly
- Check browser console for JavaScript errors
- Clear localStorage and reload

**Styles not applying:**
- Ensure CSS file is not cached (hard refresh: Ctrl+F5)
- Check for CSS syntax errors in recent changes
- Verify HTML element selectors match

**Theme not persisting:**
- Check browser localStorage is enabled
- Verify no JavaScript errors blocking execution

## Version History

- **v1.0** (2026-04-10): Initial release
  - Dark/Light mode toggle
  - German/English language switch
  - PHP contact form
  - Responsive design
  - Premium animations
