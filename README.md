# Oneeka Singh · Portfolio

[![CI/CD](https://github.com/oneeka510-cmd/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/oneeka510-cmd/portfolio/actions/workflows/deploy.yml)

**Live site: [oneeka510-cmd.github.io/portfolio](https://oneeka510-cmd.github.io/portfolio/)**

My personal portfolio as an AI engineer: experience, expertise, projects and technical skills. It's built with plain HTML, CSS and JavaScript, with no frameworks and no build step, and hosted on GitHub Pages.

## CI/CD pipeline

Every push to `main` runs a GitHub Actions pipeline ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) that checks the site and then deploys it automatically.

| Stage | What it does |
|---|---|
| File check | Confirms `index.html`, `styles.css` and `script.js` exist |
| JavaScript check | Runs `node --check` to catch syntax errors |
| HTML validation | Runs [html-validate](https://html-validate.org/) against the recommended ruleset ([`.htmlvalidate.json`](.htmlvalidate.json)) |
| Link check | Uses [lychee](https://github.com/lycheeverse/lychee) to confirm every external link resolves |
| Deploy | Publishes the site to GitHub Pages, only if every check passes |

- If any check fails, nothing is deployed and the live site stays on its last good version.
- Pull requests to `main` run the same checks without deploying, so changes can be reviewed before they go live.

## Project structure

```
├── index.html                 # page content
├── styles.css                 # styles and responsive layout
├── script.js                  # scroll reveal, process loop, projects slider
├── .htmlvalidate.json         # HTML validation rules
└── .github/workflows/
    └── deploy.yml             # CI/CD pipeline
```

## Run locally

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Contact

[LinkedIn](https://www.linkedin.com/in/oneeka-s-b03a823a5) · [GitHub](https://github.com/oneeka510-cmd)
