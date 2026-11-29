# AGENTS.md

Zola site for logven.com. Read `README.md` for the layout.

- Build with `zola build` and check `public/` before pushing; `main` deploys to production.
- Scoped styles use `data-s-<component>` attributes (`header`, `footer`, `home`, `journal`, `pricing`, `post`). Keep the attribute on every element a scoped rule targets.
- Blog posts (URLs stay under `/journal/`): the homepage lists them newest first; "Next on the blog" wraps from the oldest back to the newest. Link emails explicitly (`[a@b.com](mailto:a@b.com)`); Zola doesn't auto-link them.
- Copy is English with international names.
