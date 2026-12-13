# logven-homepage

The marketing site for logven.com, built with Zola and Sass. Start with `README.md` for commands and structure.

## Copy

The site sells one idea: **centralise your teams' data work.** Each person gets simple tools for their own data work; Logven turns that work into one central data lake, keeps it organised, and shows the data you need, including the data you didn't know you had. Repeated tasks become automations that Logven turns into reliable, traceable software, and managers see the whole company from above, counted by team, never by person. Logven runs on your own servers or in the cloud with European data residency, on small, private AI models.

- Keep new or edited copy consistent with that description and with the existing sections: the problem, how Logven works, what you get (one data lake, kept tidy, repeated work as software, a view for managers), your data stays yours.
- Write for small and mid-sized business owners and team leads, not engineers. Plain, warm, human: short sentences, everyday words, one idea per paragraph. Medium length: a title and one or two short paragraphs per section. No month-long setup, no data project: say so when it matters.
- Shared copy lives in `content/` (front matter) and in `templates/index.html`. Update the site description in `zola.toml` when the positioning changes.

## Interaction design

- The look is Apple and Linear: minimal, light, one with the app. Keep the hero (photo, title, word fade, buttons), the system type scale.
- Motion is few, standard and subtle, on one ease (`--ease`), as Apple does: the hero's word fade; each section fading up 12px as one block when it scrolls in (`data-reveal`, no stagger); the header's flyouts; the billing switch's sliding pill and the prices rolling digit by digit like an odometer; the carousels. Nothing tilts, bounces, loops or moves on its own.
- The header is apple.com's globalnav in the site's column: 44px, the star mark and the site's small links (Product and Resources with a chevron, Pricing, Contact) on the left, the hero's button on the right. At the top of the page it is clear with the old soft blur band; scrolled, it frosts. Product and Resources drop full-width flyouts with the app's icons and the Soon column: the backdrop stretches to fit, lines fade down in turn, the page blurs behind, and moving between menus works like attio.com: the old content slides 200px out with a blur while the new slides in, 200ms on one in-out curve (`--ease-swap`), the backdrop resizing in 150ms. Without JS the menus are plain links; on phones a two-line button opens the links full screen and a menu slides in as its own screen.
- Hovers change colour only. Buttons keep their slight press on click.
- Respect reduced motion: everything shows at once and nothing animates. The site works without JS.

## Graphics

- The fineline drawings sit in bento cards, the drawing at a fixed size running off both sides with a fade and the lens blur (`.feature__stage`). The problem section is copy beside its card (`components/_feature.scss`); housekeeping, management and automations are one carousel of large cards, each with its section's own title and words on top (`components/_chapter.scss`). The FAQ is centred in the column with nothing beside it. They keep one language: 1px grey hairlines (`--shade-strong`), small solid grey dots (`--faint`) and short ticks with small labels.
- Every colour is a token in `sass/css/base/_tokens.scss`; no hex or rgb literals in components. Colour comes from the app: its captures, its icons, the logo's blue. Coloured dots and badges use the app's own palette (`--app-*`, its option colours: the housekeeping store circles, the source cards' status badges); the only other accent is the Soon badge. No autumn tones.
- Icons are the app's own icons (`static/images/icons/`, from the Assistant PR), always small (20–24px) and without shadow: light grey flat silhouettes (`.icon-grey`) on the bento tiles, notes, the private trio; in colour in the header's menus (one line per item, no subtitles) and on the roadmap cards.
- Surfaces are cool grey cards (`--card`) with the app's radii (`--radius-card` 10px, `--radius-menu` 13px), no borders. Pricing keeps the original outline: one hairline frame, plans split by hairlines, with the app's tab switcher for the billing period.
- App mockups always come from the real app, captured at 3x (1440 × 900) from the seeded Nordhem demo into `static/images/captures/` as WebP: never redrawn. Captures float on a soft shadow without a border or ring. Bento tiles and heroes show crops that bleed off and fade out, Linear-style, always keeping at least one corner whole, with a soft lens blur growing into the fade. The source tiles are the exception: other software (a sheet, a PDF page, a shop's orders, a terminal of sensor readings) drawn with the app's own parts, no headers or window chrome, in bento tiles like the tools' but without icons (one sentence, the piece bleeding off and fading out; the sheet runs edge to edge as white cells only). The Boards and Observability tiles and the data lake map are drawn graphics in the site's style (`art-chart.html`, `art-gauge.html`, `map.html`): a stacked bar chart, a run gauge and the app's workspace map on a dotted canvas, each fading out with the lens blur.
- No card borders anywhere: no `border` lines and no 1px rings in shadows. Cards separate by surface contrast and a soft drop shadow.
- Each feature page has a hero capture, a features showcase (`[[extra.features]]`, custom icons) and a comparison with what teams use today (`[extra.compare]`), then questions (`[[extra.faq]]`).
- Header, hero, blog and footer stay in one centred column (`--col`). Type is the system font stack at the site's scale (`--t-*`, `--w-*`).
