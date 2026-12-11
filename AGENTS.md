# logven-homepage

The marketing site for logven.com, built with Zola and Sass. Start with `README.md` for commands and structure.

## Copy

The site sells one idea: **centralise your teams' data work.** Each person gets simple tools for their own data work; Logven turns that work into one central data lake, keeps it organised, and shows the data you need, including the data you didn't know you had. Repeated tasks become automations that Logven turns into reliable, traceable software, and managers see the whole company from above, counted by team, never by person. Logven runs on your own servers or in the cloud with European data residency, on small, private AI models.

- Keep new or edited copy consistent with that description and with the existing sections: the problem, how Logven works, what you get (one data lake, kept tidy, repeated work as software, a view for managers), your data stays yours.
- Write for small and mid-sized business owners and team leads, not engineers. Plain, warm, human: short sentences, everyday words, one idea per paragraph. Medium length: a title and one or two short paragraphs per section. No month-long setup, no data project: say so when it matters.
- Shared copy lives in `content/` (front matter) and in `templates/index.html`. Update the site description in `zola.toml` when the positioning changes.

## Interaction design

- The site is flat. The hero's word fade is the only animation: no scroll reveals, parallax or animated graphics elsewhere.
- Hovers change colour only. Buttons keep their slight press on click; nothing lifts, scales or slides.
- One soft shadow (`--shadow`), for app captures and the source windows. No borders-plus-shadows, no elevation.
- Respect reduced motion.

## Graphics

- Every section graphic uses one fineline language: 1px grey hairlines (`--shade-strong`), small solid grey dots (`--faint`) and short ticks with small labels. No filled bands, gradients, blurred ribbons or solid black dots.
- Every colour is a token in `sass/css/base/_tokens.scss`; no hex or rgb literals in components. Graphics are grey only, except the small square in each source window and the store circles in the housekeeping sheet, which carry soft autumn tints (`--tint-*`). No blue accent: hovers turn grey, focus rings are ink, and the only blue is the logo.
- Header, hero, blog and footer follow logven-site: chip navigation, the upside-down keyboard photo, a two-up blog strip and a washed footer panel, all in one centred column (`--col`). Type is the system font stack at the site's scale (`--t-*`, `--w-*`).
- App mockups are welcome when they show the real app: capture it from the running app (2x WebP in `static/images/home/`) rather than redrawing it. Compose them Linear-style on white: real windows overlapping, the back ones quieter, edges fading out, the stage bleeding off the page. Use small radii, a barely-there ring instead of dark borders, one soft wide shadow and faint gradients on and around the surfaces. Use the site font only, with no fake window chrome (no macOS dots). Supporting windows, like a spreadsheet or a document, carry data that matches the capture.
