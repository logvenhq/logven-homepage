# Logven Homepage

The marketing site for [logven.com](https://logven.com). Logven centralises teams' data work: each person gets simple tools for their own data work, and Logven turns that work into one central data lake, keeps it organised and shows the data you need, including the data you didn't know you had. It runs on your own servers or in the cloud with European data residency, on small, private AI models.

The Zola and Sass site includes the homepage, product and team directories, pricing, legal drafts, contact and a 404 page. The old pilot link redirects to contact. Building and serving require no Node.js dependencies.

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

- `templates/base.html` sets page metadata and reads the product, team and legal sections for the shared navigation and footer. Weights control link order. The product groups are `tools` and `platform`.
- `content/product/` and `content/teams/` supply the directories and the 18 detail pages. The detail pages share `templates/feature.html`. Use Workers as the product example and Operations as the team example. Each page has five tiles. Product pages explain capabilities. Team pages use a short introduction and a Monday-to-Friday carousel to show how the fictional furniture retailer Nordhem works. The homepage and detail pages share the same centred FAQ layout.
- The problem drawing comes from `templates/partials/art/`, selected by `extra.problem.art` in `templates/partials/feature-art.html`. Keep the drawing on the page beside the copy. The three directories share `templates/hub.html` and `templates/partials/directory-card.html`. Product groups links by tools and platform. Team and product summaries live in each page’s front matter.
- `templates/partials/plans.html` and `pricing.html` supply the same billing switch and prices on the homepage and the pricing page. `templates/hub.html` renders the shared directory layout.
- The legal notices are public review drafts with placeholders. Confirm the entity, providers, retention rules and terms before approval. Then update the draft copy and label in `templates/legal.html`, remove the legal noindex flags and update the sitemap exclusion.
- `sass/css/style.scss` imports the stylesheet partials in cascade order. Zola compiles them to `/css/style.css`.
- `static/js/` contains `site.js` (hero word fade, header menus, reveals and carousels) and `tidy.js`, which draws the housekeeping graphic. The problem, automations and management drawings are static SVG in `templates/index.html`; the last two share `sass/css/components/_lines.scss`.
- Type uses the system font stack. `sass/css/base/_effects.scss` shares the window crops and edge blur across components.
- `templates/partials/header.html` contains Product, Who it’s for and Resources. Links work without JavaScript. Detail page styles live in `_feature-page.scss`. The hero and tile macros in `templates/partials/feature-parts.html` read image dimensions at build time.
- Capture the Nordhem demo in light mode at 1440 × 900 with a 2× scale. Wait for the UI to settle, crop the real capture and save it as WebP in `static/images/home/`. Open Map from the workspace sidebar. The homepage, deck cover and social preview show Nordhem’s operations alongside the Assistant. Refresh related captions, sample quantities and intrinsic dimensions when recapturing.
- `static/images/icons/` holds app icons and the custom `team-*` and `feature-*` SVGs. Check them at 20px in the menus and footer. Keep adjacent layers touching and use tones from the app palette. The included licence covers the Lucide-based icons.
- `/deck/` is the unlisted sales deck: `content/deck.md`, `templates/deck.html`, `sass/css/deck.scss` (its own `/css/deck.css`) and `static/js/deck.js`. Nothing links to it, it's `noindex` and `templates/sitemap.xml` leaves it out. Keys: arrows to move, O for every slide, F for full screen; printing gives a 16:9 PDF, one slide per page.
- `static/images/` and `static/brand/` contain the images, icons and logo files used by the site. The logo files come from [`logvenhq/logven-identity`](https://github.com/logvenhq/logven-identity). `brand/logven-lockup.png` isn't referenced by the site; it's published for the email signature. Assets in `static/` are copied directly into the build.

The site is light-only, minimal and Apple-like: smooth, quiet motion (the hero's word fade, sections fading up, the menus, the rolling prices), hovers that only change colour, cool grey cards and the app's own icons and captures. Every colour is a token in `sass/css/base/_tokens.scss`. The fineline graphics stay grey. It supports reduced motion, and its content and navigation also work without JavaScript.

## Sharing and icons

The shared Open Graph and Twitter tags live in `templates/partials/social.html`.

To refresh the main 1200 × 630 card and raster icons, run `zola build`, then `node scripts/export-brand.cjs /path/to/chromium` and rebuild. This optional export uses Node with `playwright-core`, Chromium and ImageMagick. It reads the homepage title, compiled styles, hero capture, lockup and SVG favicon. Use macOS for the site's system typeface.

## Nordhem capture data

Use a separate Logven app checkout with the Assistant and workspace Map changes (combined locally at `f4e51bc31`). Run these commands from the website root with a fresh, **empty** PostgreSQL database. The sample includes illustrative chat messages, inspection measurements and run history. Management reads across the five teams.

```sh
website="$PWD"
cd ../logven-site-shots
export NORDHEM_SEED="$(mktemp -d)"
git archive 148244184 db/seeds | tar -x -C "$NORDHEM_SEED"
export DATABASE_URL=postgresql:///logven_nordhem_marketing_furniture
bin/rails db:create db:migrate tailwindcss:build
bin/rails runner "$website/scripts/nordhem.rb"
```
