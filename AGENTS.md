# logven-homepage

The marketing site for logven.com, built with Zola and Sass: the homepage, pricing, contact and legal, nothing more. Start with `README.md` for commands and structure.

## Copy

The site sells one idea: **centralise your teams' data work.** Each person gets simple tools for their own data work; Logven turns that work into one central data lake, keeps it organised, and shows the data you need, including the data you didn't know you had. Repeated tasks become automations that Logven turns into reliable, traceable software, and managers see the whole company from above, counted by team, never by person. Logven runs on your own servers or in the cloud with European data residency, on small, private AI models.

- Keep new or edited copy consistent with that description and with the existing sections: the problem, how Logven works, what you get (one data lake, kept tidy, repeated work as software, a view for managers), your data stays yours.
- Write for small and mid-sized business owners and team leads, not engineers. Plain, warm, human: short sentences, everyday words, one idea per paragraph. Medium length: a title and one or two short paragraphs per section. No month-long setup, no data project: say so when it matters.
- Shared copy lives in `content/` (front matter) and in `templates/index.html`. Update the site description in `zola.toml` when the positioning changes.

## Interaction design

- The look is Apple and Linear, laid out like spacefs.com: minimal, light, one with the app, in one constrained centred column (`--col`, 1080px) with generous space between sections. Everything is left-aligned in the column. The hero is the title (small for its role, regular weight), two lines, the buttons, then the app capture on the desktop photo in one card the column's width, the window bleeding off its right and bottom. Type is DM Sans, self-hosted (never from Google: the site doesn't track visits), in modest sizes, regular weight and slight negative tracking (`--t-display`, `--t-headline`).
- Motion is few, standard and subtle, on one ease (`--ease`), as Apple does: the hero's word fade; each section fading up 12px as one block when it scrolls in (`data-reveal`, no stagger); the phone menu's links fading down; the billing switch's sliding pill and the prices rolling digit by digit like an odometer; the carousels. Nothing tilts, bounces, loops or moves on its own.
- The header is apple.com's globalnav in the site's column: a 44px frosted bar, the star mark on the left, the site's small links (How it works, Your data, Pricing, Contact) in the centre, the hero's button on the right. On the homepage it starts with the links on the right and no button; once the hero's buttons scroll under the bar the links glide to the centre (FLIP) and the button fades in. No dropdowns. On phones a two-line button opens the links full screen, fading down in turn; without JS the bar keeps Contact and the button.
- Hovers change colour only. Buttons keep their slight press on click.
- Respect reduced motion: everything shows at once and nothing animates. The site works without JS.

## Graphics

- The fineline drawings sit in bento cards, the drawing at a fixed size running off both sides with a fade and the lens blur (`.feature__stage`). The problem section is copy beside its card (`components/_feature.scss`); housekeeping, management and automations are one carousel of large cards, each with its section's own title and words on top (`components/_chapter.scss`). The FAQ is its title on the left with the questions beside it. They keep one language: 1px grey hairlines (`--shade-strong`), small solid grey dots (`--faint`) and short ticks with small labels.
- Every colour is a token in `sass/css/base/_tokens.scss`; no hex or rgb literals in components. Colour comes from the app: its captures, its icons, the logo's blue mesh gradient. Coloured dots and badges use the app's own palette (`--app-*`, its option colours: the housekeeping store circles, the source cards' status badges). No autumn tones.
- Icons are the app's own icons (`static/images/icons/`), always small (18–20px), flat light grey silhouettes without shadow: one tone, no colour. Two exceptions keep their colours: the data lake map's nodes, as in the app, and the footer's cookie.
- Surfaces are cool grey cards (`--card`) with small radii (`--radius-card` 6px, `--radius-menu` 8px), no borders. Pricing keeps the original outline: one hairline frame, plans split by hairlines, with the app's tab switcher for the billing period.
- App mockups always come from the real app, captured at 3x (1440 × 900) from the seeded Nordhem demo into `static/images/captures/` as WebP: never redrawn. Captures float on a soft shadow without a border or ring. Bento tiles and heroes show crops that bleed off and fade out, Linear-style, always keeping at least one corner whole, with a soft lens blur growing into the fade. The source tiles are the exception: other software (a sheet, a PDF page, a shop's orders, a terminal of sensor readings) drawn with the app's own parts, no headers or window chrome, in bento tiles like the tools' but without icons (one sentence, the piece bleeding off and fading out; the sheet runs edge to edge as white cells only). The Boards and Observability tiles and the data lake map are drawn graphics in the site's style (`art-chart.html`, `art-gauge.html`, `map.html`): a stacked bar chart, a run gauge and the app's workspace map on a dotted canvas, each fading out with the lens blur.
- The closing call is a dark band across the page (`components/_cta.scss`): title left, words and the white button right, a grainy dusk horizon (night blue, slate, a pale sand line) curving up from its bottom edge, like spacefs.com's.
- No card borders anywhere: no `border` lines and no 1px rings in shadows. Cards separate by surface contrast and a soft drop shadow.
- There are no product pages, roadmap or header menus. Each tool is one bento tile on the homepage; add depth there, not in new pages.
- Header, hero and footer stay in one centred column (`--col`). Type is DM Sans at the site's scale (`--t-*`, `--w-*`).
