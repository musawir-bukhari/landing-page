# NEXORA — Digital Innovation Studio

Cinematic dark landing page. Pure HTML5, CSS3 and Vanilla JS (ES6+) — no frameworks or libraries.

## Run
Open `index.html` in a browser, or serve the folder: `npx serve .` / `python -m http.server`.

## Structure
- `index.html` — 10 semantic sections (nav, hero, about, services, projects, why, process, testimonials, CTA, footer)
- `css/style.css` — variables, mobile-first layout, keyframes, `prefers-reduced-motion`
- `js/script.js` — loader, nav, reveal, counters, parallax, particles, cursor/glow, magnetic, tilt, slider, form validation
- `assets/` — placeholders for your own images, icons, fonts (project previews are pure CSS compositions; icons are inline SVG)

## Contact form
Validation and feedback are real, but **message delivery is not**: browsers can't send email by themselves.
To go live, add a backend endpoint or a form service (Formspree, Web3Forms, Netlify Forms) and `fetch()` the form data inside the submit handler in `js/script.js`.

## Notes
- Fonts load from Google Fonts (Space Grotesk) with an Inter/system fallback. Self-host in `assets/fonts/` if preferred.
- Social links point to platform homepages; replace with your real profiles and email.
- Heavy effects (particles, custom cursor, tilt, parallax) are disabled on touch/small screens and for reduced-motion users.
