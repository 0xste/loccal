# loccal

The website for Loccal (https://loccal.co.uk): local perks for employees, employers and businesses, starting in the North East of England.

Static HTML, styled with Tailwind from its CDN. GitHub Pages publishes `main`.

## Running it locally
`python3 -m http.server`, then open http://localhost:8000. Opening the files directly will not load the header and footer.

## Third parties
- The sign-up form on the home page posts to [Formspree](https://formspree.io).
- Google Analytics is loaded from `templates/header.html` and `scripts/common.js`.
