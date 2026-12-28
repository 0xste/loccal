# Agent instructions

Static website, published by GitHub Pages from `main`. A merge is a release.
These defaults apply unless the owner says otherwise.

- Plain HTML, CSS and JavaScript. No build step or framework unless asked.
- Don't invent testimonials, customers, figures or people.
- Anything that collects data needs the privacy policy updated in the same change.
- Never commit real sign-up data.
- `pre-commit install` once. CI runs `pre-commit run --all-files` and `node scripts/check-scripts.js`.
- Branch and open a PR, with semantic commits (`feat:`, `fix:`, `chore:`).
