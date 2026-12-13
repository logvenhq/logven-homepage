# logven-homepage

The marketing site for logven.com, built with Zola and Sass. Start with `README.md` for commands and structure.

## Copy

The site sells one idea: **centralise your teams' data work.** Each person gets simple tools for their own data work; Logven turns that work into one central data lake, keeps it organised, and shows the data you need, including the data you didn't know you had. Repeated tasks become automations that Logven turns into reliable, traceable software, and managers see the whole company from above, counted by team, never by person. Logven runs on your own servers or in the cloud with European data residency, on small, private AI models.

- Keep new or edited copy consistent with that description and with the existing sections: the problem, how Logven works, what you get (one data lake, kept tidy, repeated work as software, a view for managers), your data stays yours.
- Write for small and mid-sized business owners and team leads, not engineers. Plain, warm, human: short sentences, everyday words, one idea per paragraph. Medium length: a title and one or two short paragraphs per section. No month-long setup, no data project: say so when it matters.
- Shared copy lives in `content/` (front matter) and in `templates/index.html`. Update the site description in `zola.toml` when the positioning changes.

## Interaction design

- The look is Apple and Linear: minimal, light, one with the app. Keep the hero (photo, title, word fade, buttons), the system type scale and the hand-drawn underlines under `<strong>` keywords as they are.
- Motion is smooth and quiet, on one ease (`--ease`): the hero's word fade, sections that rise into place as they scroll in (`data-reveal`, staggered with `--i`), the stage's window tilting upright (`data-tilt`), the header's menus and the carousels. Nothing bounces, loops or moves on its own.
- The header is a frosted bar with Product and Resources menus that share one panel; it resizes and slides between panes like attio.com. Without JS the triggers are plain links; on phones a burger opens a sheet.
- Hovers change colour only. Buttons keep their slight press on click.
- Respect reduced motion: everything shows at once and nothing animates. The site works without JS.

## Graphics

- The fineline drawings (problem, housekeeping, management, automations, source windows) keep one language: 1px grey hairlines (`--shade-strong`), small solid grey dots (`--faint`) and short ticks with small labels.
- Every colour is a token in `sass/css/base/_tokens.scss`; no hex or rgb literals in components. Colour comes from the app: its captures, its icons, the logo's blue and the stage's wallpaper. The only tints are the cool `--tint-*` (source window squares, the housekeeping store circles) and the Soon badge. No autumn tones.
- Icons are the app's own coloured icons (`static/images/icons/`, from the Assistant PR), used large like Apple's emoji objects: on bento tiles, notes, roadmap cards and menu items, with a soft drop shadow.
- Surfaces are cool grey cards (`--card`) with large radii (`--radius-card`), no borders.
- App mockups always come from the real app, captured at 2x (1440 × 900) into `static/images/home/` as WebP: never redrawn. The stage shows one in a light browser window on `backdrop.webp`, an original wallpaper in the spirit of macOS (not Apple's). Bento tiles and the map show crops that bleed off their tile and fade out, Linear-style.
- Header, hero, blog and footer stay in one centred column (`--col`). Type is the system font stack at the site's scale (`--t-*`, `--w-*`).
