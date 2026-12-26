# Portfolio

Personal portfolio built with Angular. Dark theme, English (default) and Brazilian Portuguese, with projects loaded from GitHub.

## Run locally

```bash
npm install
npm start
```

## Customize

- `src/app/config.ts`: social links, stack, pinned repositories and project descriptions.
- `src/app/i18n.ts`: tagline and all other text in EN and PT-BR.

## Deploy

Pushing to `main` builds and publishes to GitHub Pages (`.github/workflows/deploy.yml`).
In the repository, go to Settings > Pages and set Source to **GitHub Actions**.
