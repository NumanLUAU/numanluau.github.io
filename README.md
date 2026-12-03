# Portfolio

A Material 3 Expressive portfolio. Everything on the page comes from `Config/`, `Work/` and `Reviews/`.
Edit them with **PortfolioEditor.exe** (Save & Build, then Start server / Open site), or by hand.

```
index.html          the page shell (the editor writes the title-card tags into it)
Config/             site.json (name, theme), seo.json (link preview), tabs.json, contact.json, pages/*.json
Work/ Reviews/      proof of work media, one folder per review
Site/app.js         the page's behaviour
Site/style.css      the page's look
Site/vendor/        md3e-web components, design tokens, Google Sans, Material Symbols (generated, committed)
src/                the editor's source (portfolio editor.py)
tools/              build scripts for Site/vendor
```

## Theme

`Config/site.json` -> `theme`:

| key | values |
| --- | --- |
| `seedColor` | any `#rrggbb`. Every colour is generated from it |
| `paletteVariant` | `tonal-spot`, `expressive`, `vibrant`, `neutral`, `fidelity`, `content`, `monochrome`, `rainbow`, `fruit-salad` |
| `colorMode` | `auto`, `light`, `dark` |
| `motion` | `expressive` (springy) or `standard` |
| `font` | `Google Sans` is built in; any other Google Fonts name is loaded from Google |
| `themePicker` / `shapes` | show the "Make it yours" button / the floating background shapes |

Visitors can change colour, mode, palette and motion themselves with the palette button. Their choice is kept in their browser only.

## Pages

`Config/pages/<id>.json` has `"layout": "cards"` or `"accordion"`, and sections with `heading`, `icon`, `text`, `items`, `badge`.
`icon` is a Material Symbols name. Only the icons listed in `tools/icons.txt` are installed.
Text supports `**bold**` and `[words](https://link)`.

## Rebuilding `Site/vendor`

Only needed to add a component, add icons, or upgrade the package:

```
npm install
npm run build     # bundles the components listed in tools/entry.js
npm run fonts     # downloads Google Sans + the icons in tools/icons.txt (keep that list under ~350 names)
```

The components are `@materialwebunofficial/md3e-web` (unofficial, Apache-2.0; its licence is in `Site/vendor`).

## Rebuilding the editor exe

```
python -m PyInstaller --noconfirm --clean --onefile --noconsole --name PortfolioEditor "src/portfolio editor.py"
```

Copy `dist/PortfolioEditor.exe` next to `index.html`.

## How it loads

While the splash screen is up the site fetches everything it needs: the settings, every page (home, ToS, payment ...), the reviews and the picture of each reviewer, the contact links, the list of work and the portrait. The progress bar follows that. When it lifts, every tab is already built, so switching tabs is instant.

Nothing of the Proof Of Work tab downloads until that tab is opened. Then a worker thread (`Site/media.worker.js`) makes small copies of the pictures (the full picture is only fetched in the viewer), and one frame is taken from each video as a poster; the video is released again, so 19 videos cost 19 small pictures and no decoders. A video streams while its card is hovered (and is let go of 2.5 s after) and when it is opened in the viewer. At most four pictures / first frames are in flight at once. On a data-saver connection nothing changes: it is already the light path.

Things that are still loading show shimmering placeholders that look like the real cards.

`Work/index.json` is the list of files in `Work/` (the editor's Save & Build writes it). Without it the site falls back to the GitHub API.

## Projects, viewer, contact

- **Proof Of Work** has a toolbar: filter by type (all / videos / images), sort (default, A-Z, Z-A, by type) and the layout (large, compact, list). The visitor's choice is remembered.
- Click any card for the big viewer: title, previous / next arrows (or the arrow keys, or swipe), dots at the bottom and a `3 / 36` counter. Review proofs open in the same viewer.
- **Contact** cards show the brand glyph (Roblox, Discord, GitHub, YouTube, X, email are drawn in), found from the link. Any other `icon` in `Config/contact.json` is still a picture path or a Material Symbols name.

## Splash, effects

- The splash screen is plain HTML/CSS in `index.html`, so it appears (in the site's own colours, remembered from the last visit) before anything else loads. The loader is the Material 3 Expressive morphing shape plus a wavy progress bar (`Site/boot-ui.js`, shape data in `Site/m3-loader-data.js`).
- `Site/fx.js` + `Site/fx.worker.js` draw the big soft background shapes (with their slow turn and pointer parallax), the small glowing drifting shapes, the cursor cookie and its faint trail. All of it is drawn by a worker thread on an OffscreenCanvas, so it keeps the screen's refresh rate while the page is busy; the page only sends it pointer positions. It is a still picture for reduced motion, and backs off on slow computers. Shape outlines are in `Site/shape-paths.js` (read once from the md-shape components).
- Performance rules this site follows: no per-frame style writes on the page (nothing animates with custom properties), turning is done with the compositor-driven `rotate` property, layout reads happen before writes, tabs are `contain`ed, `getComputedStyle` results are cached, and the splash loader is also drawn by a worker.
- The tab bar's blob is a small spring simulation (`moveLiquid` in `Site/app.js`): clicking again mid-slide just gives it a new target.
