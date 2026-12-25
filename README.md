# Abide Tech website

Company website for Abide Tech (https://abidetechpacific.com/). Abide Tech designs
enterprise data systems for universities, colleges and training institutions
across Papua New Guinea and the Pacific.

## Stack

Static site. No build step and no dependencies.

- `index.html`: single page (hero, what we do, who we serve, data security and sovereignty, leadership, contact)
- `css/style.css`: all styling, with the brand colours at the top
- `js/main.js`: mobile menu and footer year
- `assets/`: brand mark, favicon and link preview image
- `CNAME`: custom domain

## Run locally

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

## Deploy

Works as-is on any static host. For GitHub Pages: Settings → Pages → deploy
from the default branch, root folder.

## Contact details

The email address appears in two links in the contact section of `index.html`:
the request button and the contact list. The WhatsApp and phone numbers are in
the same section. The IPA and TIN numbers appear in the footer.

## Contact

Abide Tech · info@abidetechpacific.com · +675 8161 9221 · Port Moresby, NCD, PNG
