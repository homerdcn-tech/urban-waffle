# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A static, single-page luxury interior design landing page for **Luxe Interiors**. Three files only — no build step, no framework, no dependencies beyond Google Fonts and the FormSubmit API.

Open `index.html` directly in a browser to run the site locally. No server is needed.

## File Roles

- **[index.html](index.html)** — All markup. Sections are in order: navbar, hero, stats, services, portfolio, lightbox (modal), testimonials, contact form, footer, floating buttons.
- **[style.css](style.css)** — All styles. Organised top-to-bottom matching the HTML section order. CSS custom properties (variables) are defined at the top in `:root`.
- **[script.js](script.js)** — All interactivity. Sections separated by block comments matching feature names.

## Architecture Notes

### CSS Variables (theme tokens)
All colours, fonts, spacing, and shadows are defined as CSS variables in `:root` at the top of [style.css](style.css). Change the palette or spacing scale there — never hardcode values inline.

### Fade-in Animation System
Every element with class `fade-in` starts invisible (`opacity: 0`, `translateY(28px)`). A single `IntersectionObserver` in [script.js](script.js) adds class `visible` when the element scrolls into view. For elements inside `.services-grid`, `.portfolio-grid`, or `.stats-grid`, siblings are staggered 80ms apart. **Critical:** always guard `closest()` with a null check before passing the result to `$$()` — passing `null` as the context crashes the observer and silently prevents all fade-ins on the page.

### Portfolio Filter + Lightbox
Filter buttons toggle `data-filter` against each `.portfolio-item[data-category]`, adding class `hidden` (which sets `display: none`). The lightbox rebuilds its image list from *currently visible* items each time a zoom button is clicked — so filtering before opening the lightbox scopes navigation to the filtered set.

### Testimonials Slider
The `.testimonials-track` is a CSS grid with `grid-template-columns: repeat(4, 100%)`. Slides advance by translating the track via `style.transform`. Dots are generated dynamically in JS. Auto-advances every 5.5s; pauses on hover; supports touch swipe (40px threshold).

### Contact Form (FormSubmit)
Submits via `fetch()` to `https://formsubmit.co/<FORM_EMAIL>`. The recipient email is `const FORM_EMAIL` at the top of the form section in [script.js](script.js). FormSubmit requires a one-time email confirmation on the first submission from a new address. Fields `name`, `email`, and `message` are required; validation fires on `blur` and clears on `input` once an error is shown.

### Navbar Scroll Behaviour
The navbar is transparent at the top. Class `scrolled` is toggled at `scrollY > 60`, which applies a dark `backdrop-filter` background via CSS. The active nav link is recalculated on every scroll event by comparing `scrollY` against each `section[id]`'s offset bounds.

## Key Constraints

- **Pure HTML/CSS/JS only.** No npm, no bundler, no TypeScript.
- **No external icon library.** All icons are inline SVGs.
- **Images** are Unsplash CDN URLs with `?w=` and `?q=` params — safe to swap for other Unsplash photos using the same pattern.
- **Fonts** load from Google Fonts: `Cormorant Garamond` (serif headings) and `Inter` (body/UI). Both are referenced in the `<head>` of [index.html](index.html).
- The `.back-to-top` button is referenced in the scroll listener *before* it is declared with `const`. This works because the scroll handler only fires after page load, but keep `backToTop` declared before any code path that could invoke the scroll event synchronously.
