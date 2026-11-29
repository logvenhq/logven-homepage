# Logven homepage

The logven.com site, built with [Zola](https://www.getzola.org/). No Node.js needed.

```sh
zola serve   # http://127.0.0.1:1111
zola build   # writes the site to public/
```

## Layout

- `templates/base.html`: head, header, footer and the motion script, shared by every page.
- `templates/index.html`: the homepage. `templates/journal.html` is its Journal carousel.
- `templates/sketches/`: the hand-drawn SVG sketches, one partial each. They are pre-rendered paths, so edit them by regenerating, not by hand.
- `templates/page.html`: a Journal post, with contents, cover and the next post.
- `content/journal/`: Journal posts in Markdown. Covers live in `static/images/journal/<name>-<width>.webp`; set `cover`, `cover_width` and `cover_height` in the front matter.
- `static/css/`: `site.css` is shared; `home.css` and `post.css` load on their pages.
- `static/images/social.jpg`: the 1200×630 link preview (`og:image`) for every page.
- `static/js/`: `motion.js` (word and reveal animations) and `journal.js` (carousel).

Cloudflare Workers Builds deploys `main`.
