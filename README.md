# Logven Homepage

The marketing site for [logven.com](https://logven.com). Logven centralises teams' data work: each person gets simple tools for their own data work, and Logven turns that work into one central data lake, keeps it organised and shows the data you need, including the data you didn't know you had. It runs on your own servers or in the cloud with European data residency, on small, private AI models.

The site is built with [Zola](https://www.getzola.org/) and Sass. It has the homepage, the contact page (`/start-a-pilot/` redirects there), the blog (`content/journal/`) and a 404 page. Inner pages reuse the homepage's pieces: a hero without the dashboard, blocks, the FAQ, the call to action and the blog strip. No Node.js dependencies are needed to build or serve it.

## Local development

Install Zola (validated with 0.22.1), then run:

```sh
zola serve
```

Open `http://127.0.0.1:1111`. Zola watches content, templates, styles and static assets for changes.

## Production build

```sh
zola check
zola build
```

The complete deployable site is written to `public/`, which is generated and excluded from Git. Deploy that directory to a static host; the production URL and site description are configured in `zola.toml`.

To package the build for delivery:

```sh
tar -czf /tmp/logven-homepage.tar.gz -C public .
```

## Structure

- `templates/base.html` contains the shared header, footer and page metadata. `index.html` renders the homepage, `contact.html` the contact page, `page.html` the blog posts and `404.html` the not-found page.
- `templates/partials/` contains the inline logo, pricing, the FAQ and the shared call to action.
- `content/` holds page copy in TOML front matter: the homepage FAQ, the contact page and the model pages. Copy follows the product description: data work, the central data lake, automations that become traceable software, and data that stays yours.
- `sass/css/style.scss` imports the stylesheet partials in cascade order. Zola compiles them to `/css/style.css`.
- `static/js/` contains `site.js` (hero word fade, header menus, reveals and carousels) and `tidy.js`, which draws the housekeeping graphic. The problem, automations and management drawings are static SVG in `templates/index.html`; the last two share `sass/css/components/_lines.scss`.
- Type uses the system font stack. `sass/css/base/_effects.scss` shares the window crops and scrolling blur behaviour across components.
- `templates/partials/header.html` holds the Apple-style header and its Product and Resources flyouts; `static/js/site.js` runs them, the scroll reveals, the rolling prices and the carousels.
- The dashboard in the hero, sales deck cover and social card comes from `app-hero.webp` (Nordhem). The other app images in `static/images/home/` (`app-*.webp`) are 2x captures (1440 × 900 viewport) of the real app with the Assistant (logvenhq/logven#518) and workspace map (#516) PRs merged, signed in to the local demo with the seed's Nordhem renamed to Hearthwood Home in the page just before each capture. The Assistant's answers and plans in them are real replies. `app-home.webp` and `tools-backdrop.webp` are used by the deck only.
- `static/images/icons/` holds the app's coloured icons, copied from the app (its `LICENSE` covers the Lucide-based ones).
- `/deck/` is the unlisted sales deck: `content/deck.md`, `templates/deck.html`, `sass/css/deck.scss` (its own `/css/deck.css`) and `static/js/deck.js`. Nothing links to it, it's `noindex` and `templates/sitemap.xml` leaves it out. Keys: arrows to move, O for every slide, F for full screen; printing gives a 16:9 PDF, one slide per page.
- `static/images/` and `static/brand/` contain the images, icons and logo files used by the site. The logo files come from [`logvenhq/logven-identity`](https://github.com/logvenhq/logven-identity). `brand/logven-lockup.png` isn't referenced by the site; it's published for the email signature. Assets in `static/` are copied directly into the build.

The site is light-only, minimal and Apple-like: smooth, quiet motion (the hero's word fade, sections fading up, the menus, the rolling prices), hovers that only change colour, cool grey cards and the app's own icons and captures. Every colour is a token in `sass/css/base/_tokens.scss`. The fineline graphics stay grey. It supports reduced motion, and its content and navigation also work without JavaScript.

## Sharing and icons

Zola generates the journal cards from the 1400px covers during the build. The shared Open Graph and Twitter tags live in `templates/partials/social.html`.

To refresh the main 1200 × 630 card and raster icons, run `zola build`, then `node scripts/export-brand.cjs /path/to/chromium` and rebuild. This optional export uses Node with `playwright-core`, Chromium and ImageMagick. It reads the homepage title, compiled styles, dashboard, lockup and SVG favicon. Use macOS for the site's system typeface.
