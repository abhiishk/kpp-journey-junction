# KPP Journey Junction

**Faith • Family • Horizons** — a spiritual, devotional and family tourism website for **KPP Journey Junction**, Jaipur, crafted under the divine guidance of Shri Vishnu Sharan Das Ji Maharaj.

A fast, responsive, static multi-page website (HTML/CSS/vanilla JS), content-driven and ready for a FastAPI admin panel later.

## Pages
- `index.html` — Home
- `journeys.html` — All sacred journeys
- `journey.html` — Journey detail (reads the `?id=` in the URL, e.g. `journey.html?id=char-dham`)
- `about.html` — About + Shri Vishnu Sharan Das Ji Maharaj & Shrimad Bhagavat Katha
- `contact.html` — Enquiry form (composes a WhatsApp message on submit)

## Run locally
Just open `index.html` in any web browser. No build step required.

## Edit the content
All journeys, prices, departure dates, day-by-day itineraries, testimonials and contact details live in **`js/data.js`**. Edit that one file and refresh the page.

## Brand assets
Replace these with the real files (keep the same names):
- `assets/logo.png` — company logo
- `assets/maharaj.png` — Maharaj Ji's photo

## Project structure
```
.
├── index.html · journeys.html · journey.html · about.html · contact.html
├── css/styles.css
├── js/
│   ├── data.js        # all editable content (single source of truth)
│   ├── main.js        # homepage
│   ├── components.js  # shared header/footer + helpers for inner pages
│   └── page-*.js      # per-page scripts
└── assets/            # logo.png, maharaj.png
```

## Tech
HTML5, CSS3, vanilla JavaScript. Fonts via Google Fonts (Fraunces, Jost, Noto Serif Devanagari). No dependencies, no build tooling.

## Roadmap
FastAPI backend + admin panel — login, upload/replace the logo & Maharaj photo, and manage journeys, prices, dates and testimonials — serving the same content shape at `/api/content`.

---
© KPP Journey Junction · Made with devotion in Jaipur.
