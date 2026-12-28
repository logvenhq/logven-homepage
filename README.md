# Logven Homepage

The marketing site for [logven.com](https://logven.com). Logven centralises teams' data work: each person gets simple tools for their own data work, and Logven turns that work into one central data lake, keeps it organised and shows the data you need, including the data you didn't know you had. It runs on your own servers or in the cloud with European data residency, on small, private AI models.

The Zola and Sass site is four pages and a 404: the homepage, pricing, contact and the legal drafts. The old pilot link redirects to contact. Building and serving require no Node.js dependencies.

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

```
templates/
  base.html               the single layout: metadata, header, footer, scripts
  index.html              the homepage
  legal.html, pricing.html, contact.html, 404.html, deck.html
  partials/               header, footer, sections and drawings shared by the pages
  partials/macros/ui.html         icon(), glyph(), carousel_nav()
  partials/macros/directory.html  entries(): the legal list
sass/css/
  style.scss, deck.scss   entry points, importing in cascade order (Zola compiles /css/style.css and /css/deck.css)
  base/                   tokens, reset, a11y helpers, mixins (window crops, fades, lens blur), motion
  primitives/             type styles, button, link, icon, card, badge, carousel, segmented control, logo
  layout/                 container and grid, sections and section heads, header, footer, the phone stack rule
  components/             one file per block: hero, bento, chapter, faq, pricing, cta, …
  pages/                  rules for one page only: legal, pricing
  deck/                   the sales deck
static/
  js/                     site.js (title swell, prices, carousels), tidy.js, deck.js
  images/captures/        real app captures, WebP
  images/backdrops/       the desktop photos behind captures
  images/icons/           the app's icons
  images/social/          the 1200 × 630 share card
  fonts/                  DM Sans (variable, latin), self-hosted, with its OFL licence
  brand/                  logo files
```

- Every colour, shadow, radius, ease, duration, z-index and type size is a token in `sass/css/base/_tokens.scss`: raw greys, brand and app palette first, then the semantic tokens components use (`--ink`, `--card`, `--line`, …). Components never use literals.
- Primitives are the only buttons, links, badges, icons, cards and type styles. `.button` is a pill (28px, 34px with `.button--lg` in heroes) with a carbon-black primary that lightens on hover and a grey `.button--tint` secondary; components place them but never restyle them. Text styles are mixins in `primitives/_type.scss` (`text-display`, `text-headline`, `text-title`, `text-body`, `text-card`, …).
- `templates/base.html` reads the legal section for the footer; weights control link order. The header and footer links point to homepage anchors, pricing and contact.
- `templates/partials/plans.html` and `pricing.html` supply the same billing switch and prices on the homepage and the pricing page.
- The legal notices are public review drafts with placeholders. Confirm the entity, providers, retention rules and terms before approval. Then update the draft copy and label in `templates/legal.html`, remove the legal noindex flags and update the sitemap exclusion.
- `tidy.js` draws the housekeeping graphic. The problem, automations and management drawings are static SVG in `templates/index.html`; the last two share `components/_lines.scss`.
- Capture the hero from the Nordhem demo at 1440 × 900 with a 3× scale, once in light (`app-hero.webp`) and once in dark (`app-hero-dark.webp`), with the same content and scroll. Wait for the UI to settle and save it as WebP in `static/images/captures/`. The tool cards are not captures: they are drawn in `templates/partials/art-*.html` from the app's own parts. The map comes from Optimization → Advanced → Model. The hero includes the Map sidebar entry from the workspace map branch. The homepage, deck cover and social preview show Nordhem’s operations alongside the Assistant. Refresh related captions, sample quantities and intrinsic dimensions when recapturing.
- `static/images/icons/` holds the app's icons. The site shows every one as a small flat grey silhouette (`.icon`, 18–20px). The included licence covers the Lucide-based icons.
- `/deck/` is the unlisted sales deck: `content/deck.md`, `templates/deck.html`, `sass/css/deck.scss` (its own `/css/deck.css`) and `static/js/deck.js`. Nothing links to it, it's `noindex` and `templates/sitemap.xml` leaves it out. Keys: arrows to move, O for every slide, F for full screen; printing gives a 16:9 PDF, one slide per page.
- The title's swell of weight is drawn from `static/fonts/dm-sans-outlines.json`, the font's regular and heavy letter shapes. If the font changes, rebuild it with `python3 scripts/export-title-outlines.py` (needs `fonttools` and `brotli`).
- The logo files come from [`logvenhq/logven-identity`](https://github.com/logvenhq/logven-identity). `brand/logven-lockup.png` isn't referenced by the site; it's published for the email signature. Assets in `static/` are copied directly into the build.

The site follows the system's light or dark theme and is minimal and Apple-like: smooth, quiet motion (a soft swell of weight crossing the hero title once, each card's drawing moving in a slow loop, the rolling prices), hovers that only change colour, cool grey cards with small radii, DM Sans and the app's own icons, in grey, and captures. Every colour is a token in `sass/css/base/_tokens.scss`. The fineline graphics stay grey. It supports reduced motion, and its content and navigation also work without JavaScript.

## Sharing and icons

The shared Open Graph and Twitter tags live in `templates/partials/social.html`.

To refresh the main 1200 × 630 card and raster icons, run `zola build`, then `node scripts/export-brand.cjs /path/to/chromium` and rebuild. This optional export uses Node with `playwright-core`, Chromium and ImageMagick. The card is the homepage’s own hero, photographed in the light theme with the lockup above the title; add `--social` to refresh it alone. The icons come from the SVG favicon. The typeface is the self-hosted DM Sans in `static/fonts/`.
