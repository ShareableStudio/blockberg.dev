<picture>
  <source media="(prefers-color-scheme: dark)" srcset="logo-dark.svg">
  <img src="logo-light.svg" alt="Blockberg" height="64">
</picture>

# blockberg.dev

The home page of [Blockberg](https://blockberg.dev) and Blockberg Media. Plain HTML, no build step.

- `index.html` is the page, `app.js` runs the small demo editor and the tabs
- `demo/` is the full editor and Blockberg Media, with the released files of both. `sw.js` plays their server inside
  the browser, so nothing is uploaded. For a new version, copy `dist/` of `blockberg-laravel` to `demo/editor` and of
  `blockberg-media-core` to `demo/library`
- `fonts/` holds Geist and JetBrains Mono (for code) with their licences, so the page asks no other server for fonts
- GitHub Pages serves the `main` branch; a push is a deploy
- `CNAME` holds the domain

To look at it locally: `python3 -m http.server`, then open <http://localhost:8000>.
