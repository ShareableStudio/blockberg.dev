<picture>
  <source media="(prefers-color-scheme: dark)" srcset="logo-dark.svg">
  <img src="logo-light.svg" alt="Blockberg" height="64">
</picture>

# blockberg.dev

The home page of [Blockberg](https://blockberg.dev) and Blockberg Media. Plain HTML, no build step.

- `index.html` is the page, `app.js` runs the small demo editor and the tabs. `code.js` and
  `code.css` are the code boxes, with their colours and copy button, here and on the page of Blockberg One
- `one/` is the page of Blockberg One, with a demo of each Group and of Advanced, and four example pages. Those eight and `one/assets` come from
  `make demos` in `blockberg-one`; then run `python3 tools/one-demos.py ../blockberg-one/runtime/demos` here
- `demo/` is the full editor and Blockberg Media, with the released files of both. `sw.js` plays their server inside
  the browser, so nothing is uploaded. For a new version, copy `dist/` of `blockberg-laravel` to `demo/editor` and of
  `blockberg-media-core` to `demo/library`
- `fonts/` holds Geist and JetBrains Mono (for code) with their licences, so the page asks no other server for fonts
- After a change of a `.css` or `.js` file run `python3 tools/versions.py`, so browsers don't keep the old one
- GitHub Pages serves the `main` branch; a push is a deploy
- `CNAME` holds the domain

To look at it locally: `python3 -m http.server`, then open <http://localhost:8000>.
