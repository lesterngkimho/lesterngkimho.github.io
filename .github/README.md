# lesterngkimho.github.io

Personal website, hosted on GitHub Pages at [lesterngkimho.my](https://lesterngkimho.my).

Plain HTML and CSS with no build step. There is no framework or generator to install.

## Preview locally

Any static file server works, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Where to edit

- **Styles:** `assets/css/style.css` (colours are CSS variables at the top; the header toggle switches light/dark and falls back to the system setting)
- **Theme switcher:** `assets/js/theme.js` plus the small inline script in each page's `<head>`
- **Pages:** `index.html`, `about-me/`, `hire-me/`, `contact/`, `blog/` (index) and `blog/welcome/`, `404.html`
- **Blog:** add a new `blog/<slug>/index.html`, then add it to `blog/index.html`, `feed.xml` and `sitemap.xml`
- **Social/SEO:** `assets/logo.svg` (cube monogram, also used as a CSS mask for the header brand), `assets/favicon.svg`, `favicon.ico`, `assets/apple-touch-icon.png`, `assets/icon-*.png`, `site.webmanifest`, `assets/og-image.png` (1200×630 share image), `robots.txt`, `sitemap.xml`, `feed.xml` (RSS)
- **Header/footer nav:** repeated in each page, so update all of them when you add or rename a page. The header menu links to the studio at `https://lnkh.xyz`. Social accounts are listed on the Contact page, and the footer shows the copyright line and a credit line (Klang, GitHub Pages, Claude, Microsoft Copilot).

`.nojekyll` tells GitHub Pages to serve the files as-is instead of running Jekyll. That includes hidden files, but never the `.github` folder, so this README and the Claude notes (`CLAUDE.md`) live there. `.claude/CLAUDE.md` only points to those notes.
