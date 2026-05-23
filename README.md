# Luxe Interiors

A luxury interior design landing page — no framework, no build step, no dependencies.

![Luxe Interiors — hero screenshot](screenshot.png)

Luxe Interiors is a fully static, single-page site built for a high-end London design studio. It showcases portfolio work, client testimonials, and a serverless enquiry form, all delivered as three plain files. No npm, no bundler — open `index.html` and it runs.

**Live Demo:** [homerdcn-tech.github.io/urban-waffle](https://homerdcn-tech.github.io/urban-waffle/)

---

## Tech Stack

- **Markup:** HTML5 — semantic, accessible, inline SVG icons
- **Styles:** CSS3 — custom properties, grid, flexbox, `backdrop-filter`
- **Interactivity:** Vanilla JavaScript (ES2020) — IntersectionObserver, fetch, touch events
- **Fonts:** Google Fonts — Cormorant Garamond (headings), Inter (UI)
- **Form API:** FormSubmit (no backend required)
- **Images:** Unsplash CDN (`?w=` / `?q=` params)
- **Deployment:** GitHub Pages via GitHub Actions

---

## Features

- Sticky navbar that turns opaque on scroll, with mobile hamburger toggle
- Animated fade-in on scroll (IntersectionObserver, staggered 80ms for service/portfolio/stats grids)
- Animated stats counter triggered on scroll into view
- Portfolio filter by category (Living Room, Bedroom, Office, Kitchen) + lightbox with keyboard arrow and touch-swipe navigation
- Auto-advancing testimonials slider (5.5s interval) with dot navigation, pause-on-hover, and swipe support
- Serverless contact form with inline blur validation, fetch submission via FormSubmit
- Back-to-top button and WhatsApp floating CTA
- Fully responsive — mobile-first layout

---

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/homerdcn-tech/urban-waffle.git
   cd urban-waffle
   ```
2. Open `index.html` directly in your browser — no server required.
3. To receive form submissions, set `FORM_EMAIL` at the top of the form section in `script.js` to your email address. FormSubmit will send a one-time confirmation email on the first submission.

---

## Deployment

Push to `main`. The GitHub Actions workflow in `.github/workflows/deploy.yml` uploads the repository root as a Pages artifact and deploys it automatically. No build step, no configuration beyond enabling Pages in the repository settings.

---

## Project Structure

```
urban-waffle/
├── index.html   # All markup — navbar, hero, stats, services, portfolio, testimonials, contact, footer
├── style.css    # All styles — CSS variables, layout, animations, responsive breakpoints
└── script.js    # All interactivity — fade-in, counter, filter, lightbox, slider, form
```

---

## License

MIT
