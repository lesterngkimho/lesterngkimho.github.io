# lesterngkimho.github.io

Personal website, hosted on GitHub Pages at [www.lesterngkimho.my](https://www.lesterngkimho.my).

Plain HTML and CSS with no build step. There is no framework or generator to install.

## Preview locally

Any static file server works, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Where to edit

- **Styles:** `assets/css/style.css` (colours are CSS variables at the top; dark mode is automatic)
- **Pages:** `index.html`, `about-me/`, `projects/`, `hire-me/`, `contact/`, `posts/welcome/`, `404.html`
- **Projects:** edit the card list in `projects/index.html`
- **Header/footer nav:** repeated in each page, so update all of them when you add or rename a page

`.nojekyll` tells GitHub Pages to serve the files as-is instead of running Jekyll.
