# Logven Homepage

The marketing site for [logven.com](https://logven.com). Logven centralises teams' data work: each person gets simple tools for their own data work, and Logven turns that work into one central data lake, keeps it organised and shows the data you need, including the data you didn't know you had. It runs on your own servers or in the cloud with European data residency, on small, private AI models.

The Zola and Sass site includes the homepage, the product directory, pricing, legal drafts, contact and a 404 page. The old pilot link redirects to contact. Building and serving require no Node.js dependencies.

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
  base.html               the single layout: metadata, header, footer, cookie notice, scripts
  index.html              the homepage
  feature.html            every product page (content/product/*.md)
  product/index.html      the product directory
  legal.html, pricing.html, contact.html, 404.html, deck.html
  partials/               header, footer, sections and drawings shared by the pages
  partials/macros/ui.html         icon(), capture(), carousel_nav(), soon()
  partials/macros/directory.html  entries(): the product and legal lists
sass/css/
  style.scss, deck.scss   entry points, importing in cascade order (Zola compiles /css/style.css and /css/deck.css)
  base/                   tokens, reset, a11y helpers, mixins (window crops, fades, lens blur), motion
  primitives/             type styles, button, link, icon, card, badge, carousel, segmented control, logo
  layout/                 container and grid, sections and section heads, header, footer, the phone stack rule
  components/             one file per block: hero, bento, chapter, soon, faq, pricing, cta, showcase, …; art/ holds each product page's showcase graphics
  pages/                  rules for one page only: feature pages, legal, pricing
  deck/                   the sales deck
static/
  js/                     site.js (cookie notice, word fade, header, prices, reveals, carousels), tidy.js, deck.js
  images/captures/        real app captures, WebP
  images/backdrops/       the desktop photos behind captures
  images/icons/           the app's icons and the custom feature-* SVGs
  images/social/          the 1200 × 630 share card
  brand/                  logo files
```

- Every colour, shadow, radius, ease, duration, z-index and type size is a token in `sass/css/base/_tokens.scss`: raw greys, brand and app palette first, then the semantic tokens components use (`--ink`, `--card`, `--line`, …). Components never use literals.
- Primitives are the only buttons, links, badges, icons, cards and type styles. `.button` is the app's `.btn` (28px, 7px corners, blue that lightens on hover, like the app's `.btn-primary`) and `.button--tint` the app's `.btn-secondary` grey; components place them but never restyle them. Text styles are mixins in `primitives/_type.scss` (`text-title`, `text-body`, `text-card`, …).
- `templates/base.html` reads the product and legal sections for the shared navigation and footer. Weights control link order. The product groups are `company` (listed first) and `teams`.
- To add a feature page, copy `content/product/workers.md`, set its `icon`, `group`, `more_title`, `hero.image` (a file in `images/captures/`, without extension), `[[extra.features]]`, `[[extra.faq]]` and `[[extra.more]]` (the closing carousel: how the page connects to the others). `templates/feature.html` renders it; each showcase card sets a `size` (full, half, wide, narrow, third or quarter; rows add up to 12 columns). One or two cards per page set `art`, a drawn graphic in `templates/partials/art/<page>.html` styled in `sass/css/components/art/`; the rest are an icon and one sentence.
- `templates/partials/plans.html` and `pricing.html` supply the same billing switch and prices on the homepage and the pricing page.
- The legal notices are public review drafts with placeholders. Confirm the entity, providers, retention rules and terms before approval. Then update the draft copy and label in `templates/legal.html`, remove the legal noindex flags and update the sitemap exclusion.
- `tidy.js` draws the housekeeping graphic. The problem, automations and management drawings are static SVG in `templates/index.html`; the last two share `components/_lines.scss`.
- Capture the Nordhem demo in light mode at 1440 × 900 with a 3× scale. Wait for the UI to settle, crop the real capture and save it as WebP in `static/images/captures/`. The map comes from Optimization → Advanced → Model. The hero includes the Map sidebar entry from the workspace map branch. The homepage, deck cover and social preview show Nordhem’s operations alongside the Assistant. Refresh related captions, sample quantities and intrinsic dimensions when recapturing.
- `static/images/icons/` holds app icons and the custom `feature-*` SVGs. Check them at 20px in the menus and footer. Keep adjacent layers touching and use tones from the app palette. The included licence covers the Lucide-based icons.
- `/deck/` is the unlisted sales deck: `content/deck.md`, `templates/deck.html`, `sass/css/deck.scss` (its own `/css/deck.css`) and `static/js/deck.js`. Nothing links to it, it's `noindex` and `templates/sitemap.xml` leaves it out. Keys: arrows to move, O for every slide, F for full screen; printing gives a 16:9 PDF, one slide per page.
- The logo files come from [`logvenhq/logven-identity`](https://github.com/logvenhq/logven-identity). `brand/logven-lockup.png` isn't referenced by the site; it's published for the email signature. Assets in `static/` are copied directly into the build.

The site is light-only, minimal and Apple-like: smooth, quiet motion (the hero's word fade, sections fading up, the menus, the rolling prices), hovers that only change colour, cool grey cards and the app's own icons and captures. Every colour is a token in `sass/css/base/_tokens.scss`. The fineline graphics stay grey. It supports reduced motion, and its content and navigation also work without JavaScript.

## Sharing and icons

The shared Open Graph and Twitter tags live in `templates/partials/social.html`.

To refresh the main 1200 × 630 card and raster icons, run `zola build`, then `node scripts/export-brand.cjs /path/to/chromium` and rebuild. This optional export uses Node with `playwright-core`, Chromium and ImageMagick. It reads the homepage title, compiled styles, hero capture, lockup and SVG favicon. Use macOS for the site's system typeface.
