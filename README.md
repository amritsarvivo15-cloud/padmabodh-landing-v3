# PadmaBodh Landing v3

Modularized repository for restyling, testing, and deploying the **PadmaBodh** landing page.

## Structure

- `index.html` — Main landing page (~116 KB, down from 4.4 MB single-file HTML)
- `styles/main.css` — Main stylesheet (extracted from inline `<style>`)
- `assets/fonts/` — 6 deduplicated `.woff`/`.woff2` font files
- `assets/images/` — 42 deduplicated `.webp` image assets (removed ~1.53 MB of duplicate base64 data)

## Run Locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in a browser.

## Backlog / Next Improvements

Based on the v2 → v3 review notes:
- Shorten sections into a concise format (heading, one line, three points, one visual)
- Move Vastu guide, 27 Nakshatras, and Hanumat details to separate pages
- Combine "Coming soon" features into one short roadmap block
- Add an **EN / हिन्दी** language toggle
- Increase font sizes on phone mockup labels (many are under 12px)
- Test compass sensor on a real mobile device over HTTPS
- Review animations across mobile and desktop widths
