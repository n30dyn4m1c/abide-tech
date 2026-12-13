# Abide Tech — Business Website

**Innovate + Presence** · Practical software and agentic AI systems — built for Papua New Guinea.

Official website for Abide Tech (https://abidetech.dev/), a software and AI
engineering business in Port Moresby, Papua New Guinea — agentic AI and workflow
automation, custom software and institutional systems, systems integration, and
applied AI advisory and training.

## Stack

Pure static site — no build step, no dependencies.

- `index.html` — single-page site (hero, stats, about, services, work, why us, who we serve, contact)
- `css/style.css` — dark neon-wireframe design system
- `js/main.js` — canvas visuals (rotating 4D hypercube, drifting data field), scroll reveals, nav, project brief composer
- `assets/logo.svg` — vector brand mark (glowing hexagon-cube)

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

## Deploy

Works as-is on GitHub Pages, Netlify, Cloudflare Pages, or any static host.
For GitHub Pages: Settings → Pages → deploy from the default branch, root folder.

## Contact email

The site's contact address lives in one place: the `#contactEmail` link in
`index.html` (one line). `js/main.js` reads the address from that link for the
brief composer, so switching to `hello@abidetech.dev` is a single-line edit there.

## Contact

Abide Tech · abidetechpng@gmail.com · +675 8161 9221 · Port Moresby, NCD, PNG
