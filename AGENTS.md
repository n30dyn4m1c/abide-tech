# AGENTS.md

Instructions for coding agents working in this repo.

## Project

The public website for Abide Tech, which designs data systems for higher
education in Papua New Guinea and the Pacific. It is a single static page:
`index.html`, `css/style.css` and `js/main.js`.

## Commands

- Run locally: `python3 -m http.server 8000`, then open http://localhost:8000
- There is nothing to install or build.
- There are no tests, linters or CI checks of our own.

## Conventions

- No dependencies, package manager or build step. Keep it that way unless asked.
- The only outside asset is the IBM Plex Sans font from Google Fonts.
- The page must read and navigate without JavaScript. `js/main.js` only adds
  the mobile menu and the footer year. Menu styles that hide things are scoped
  to `.js`.
- Write copy in plain English with British spelling. No slogans.
- Brand colours are CSS variables at the top of `css/style.css`. The style is
  navy, white and one blue.

## How work is done

- Work on a branch and open a pull request into `main`.
- GitHub Pages publishes the site. A merge to `main` goes live, so there is no
  staging step.

## Keep copies in step

- Domain: `CNAME`, the canonical and Open Graph tags in `index.html`, and
  `README.md`.
- Email: the contact section of `index.html` (the button link, the list link and
  its visible text) and `README.md`.
- Phone: the `tel:` link, the visible number and the WhatsApp link in
  `index.html`, and `README.md`.
- Brand mark: drawn separately in the `#mark` symbol in `index.html`, in
  `assets/favicon.svg` (simplified), in `assets/logo.svg` and inside
  `assets/share.png`.
- Navy `#0b2239`: also set in the `theme-color` tag and the SVG files.

## Take care

- Do not change `CNAME` or the domain unless asked. Before such a change is
  merged, DNS must point to GitHub Pages and the email address must receive mail.
- Do not guess or add business facts (registration numbers, contacts,
  credentials, awards, clients). Ask.
- `assets/share.png` is a 1200×630 image with no source file in the repo. A text
  or brand change on the page does not update it.
- `assets/logo.svg` is not used by the page.

## Before work counts as done

Serve the site locally and check in a browser:

- No horizontal scroll at 320, 375, 768 and 1280 px wide.
- The mobile menu opens and closes, including with the Escape key.
- Navigation links land on their sections.
- No console errors or failed requests.

## More

- [docs/DECISIONS.md](docs/DECISIONS.md): what Neo has decided. Read it before starting, and add an entry when Neo makes a decision.
- [README.md](README.md): file layout, hosting and contact details.
