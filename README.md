# OASIS — Landing Page

A modern, responsive, bilingual (English / Arabic) one-page introduction to the OASIS IoT + AI smart-village project.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure: Hero, About, Solutions, AI & IoT, Sustainability, Contact, Footer |
| `styles.css` | All styling, design tokens, responsive breakpoints, RTL adjustments |
| `script.js` | EN/AR switching, mobile menu, scroll reveal, counters, active nav, contact form |
| `assets/logo-no-bg.png` | Transparent logo supplied by OASIS (nav, hero favicon, footer) |
| `assets/logo-bg.png` | Logo with background supplied by OASIS (reserved for social/share cards) |
| `PROPOSAL.md` | Indicative scope, timeline and cost outline |

## Run locally

Just open `index.html` in a browser. For a local server:

```bash
cd oasis-landing-page
python -m http.server 8080
# then visit http://localhost:8080
```

## What is included

- Sticky glass navigation with language toggle (EN ⇄ AR), mobile menu and active-section highlighting
- Hero with animated smart-village illustration, live "system" chips and animated metrics
- About section with the five challenges and a three-step Sense → Connect → Act approach
- Seven solution cards: Smart Home, Irrigation, Parking, Waste, Lighting, Surveillance, Traffic
- AI & IoT section with a four-step data-flow diagram
- Sustainability section with prototype metrics and energy/water/waste highlights
- Contact section with WhatsApp + email links and a form that opens the visitor's email app (no backend needed)
- Fully responsive down to 320 px, RTL-aware, keyboard-accessible, respects reduced-motion preferences

## Customisation notes

- **Colours:** edit the variables at the top of `styles.css` (`--forest`, `--green`, `--mint`, etc.).
- **Text:** all copy lives in the `I18N` object at the top of `script.js`, keyed by `data-i18n` attributes in `index.html`. The English text in the HTML is the no-JS fallback.
- **Prototype photos:** the hero currently uses an inline SVG illustration so the page works before photos arrive. To use real photos, replace `.village-scene` in `index.html` with an `<img>` (e.g. `assets/prototype-1.jpg`) or add a photo strip inside the About/Sustainability sections. The logos are already wired in.
- **Contact details:** WhatsApp and email are in `index.html` inside `.contact-methods` and the footer `Connect` column; add more official links there when available.
- **Numbers:** metrics shown (7 systems, ~40% lighting savings, 85% sensor accuracy) come from the project brief/prototype testing; the solar note is deliberately marked as planned, not delivered.

No build step, no frameworks, no server-side code, no external image dependencies.
