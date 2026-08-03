# ResumeForge AI — Premium AI Resume Builder Landing Page

A premium, conversion-focused SaaS landing page for an AI resume builder, built with HTML5, Bootstrap 5.3, organized SCSS, and vanilla ES6 JavaScript.

## Tech Stack

- HTML5 (semantic, accessible, SEO-ready)
- Bootstrap 5.3.3 (grid, accordion, modal, toast, form-switch)
- SCSS — organized 5-1 style architecture (base / layout / components / pages / utilities)
- Vanilla JavaScript (ES6, no framework, no jQuery)
- Bootstrap Icons
- Google Fonts — Rubik (headings) + Inter (body)
- GSAP + ScrollTrigger — hero entrance sequence, scroll reveals, floating parallax
- AOS — secondary scroll-reveal system
- Swiper.js — testimonials carousel

## Folder Structure

```
resume-builder/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   ├── main.css          # compiled, expanded (readable)
    │   └── main.min.css      # compiled, minified (production)
    ├── scss/
    │   ├── main.scss         # entry point, imports everything below
    │   ├── base/
    │   │   ├── _variables.scss   # color/type/spacing tokens
    │   │   ├── _reset.scss
    │   │   └── _typography.scss
    │   ├── layout/
    │   │   ├── _header.scss      # announcement bar + sticky nav
    │   │   └── _footer.scss
    │   ├── components/
    │   │   ├── _buttons.scss
    │   │   ├── _hero.scss
    │   │   ├── _cards.scss       # feature cards + comparison cards
    │   │   ├── _builder.scss     # interactive builder + ATS meter
    │   │   ├── _templates.scss   # template gallery + workflow timeline
    │   │   └── _pricing.scss     # testimonials, pricing, FAQ, CTA
    │   ├── pages/
    │   │   └── _home.scss        # preloader, back-to-top, misc
    │   └── utilities/
    │       ├── _mixins.scss
    │       └── _helpers.scss
    ├── js/
    │   └── main.js            # all interactivity, single file, IIFE
    ├── images/                # (empty — add your own assets)
    └── icons/                 # (empty — Bootstrap Icons used via CDN)
```

## Using / Customizing

### 1. Recompile SCSS after edits

This project uses [Dart Sass](https://sass-lang.com/dart-sass/). Install it once:

```bash
npm install -g sass
```

Then compile:

```bash
# readable, for development
sass assets/scss/main.scss assets/css/main.css --style=expanded

# minified, for production — swap main.css for main.min.css in index.html before shipping
sass assets/scss/main.scss assets/css/main.min.css --style=compressed
```

### 2. Design tokens

All colors, fonts, spacing, radii and shadows live in `assets/scss/base/_variables.scss`. Change a value there and every component updates.

| Token | Value |
|---|---|
| `$primary` | `#6C63FF` |
| `$secondary` | `#8B5CF6` |
| `$accent` | `#00C9A7` |
| `$bg` | `#F8FAFC` |
| `$dark` | `#0F172A` |
| `$text` | `#475569` |
| `$success` | `#22C55E` |

### 3. Sections included

1. Announcement bar
2. Sticky header with mobile nav
3. Hero (animated resume mock, floating ATS/AI cards, live stats)
4. Trusted companies strip
5. Six feature cards
6. Interactive resume builder (live typing preview)
7. ATS score section (animated circular meter + checklist)
8. Resume template gallery (6 templates, hover preview)
9. AI workflow timeline (4 steps)
10. Why choose us (traditional vs AI comparison)
11. Testimonials (Swiper carousel)
12. Pricing (3 tiers, monthly/yearly toggle)
13. FAQ (Bootstrap accordion)
14. CTA banner
15. Footer (links, newsletter, social)

### 4. Replacing placeholder content

- Swap the CSS-drawn "resume mock" and template thumbnails in the hero/template sections for real screenshots by placing images in `assets/images/` and updating the relevant `<div>` markup in `index.html`.
- Company logos in the "Trusted Companies" strip are text/icon placeholders — replace with real SVG logos (respecting each brand's usage guidelines) if used commercially.
- Update `<meta property="og:image">` and `<meta name="twitter:image">` with a real 1200×630 cover image.

## Performance & Accessibility Notes

- Fonts are loaded with `preconnect` + `display=swap`.
- All interactive elements have visible focus states (`:focus-visible`) and `aria-label`s.
- `prefers-reduced-motion` is respected — GSAP/AOS animations are skipped and content is shown in its final state.
- Bootstrap, GSAP, AOS, and Swiper are loaded from CDN (jsDelivr) for caching benefits; self-host them under `assets/js/vendor/` if you need an offline or CSP-locked build.
- Images should be added as WebP with explicit `width`/`height` and `loading="lazy"` for any non-hero imagery.

## License / Marketplace Use

Structured to be marketplace-ready (ThemeForest / Gumroad style): BEM-ish class naming, no inline styles beyond dynamic JS-driven values, commented SCSS sections, and a clean 5-1 architecture for easy re-theming.
