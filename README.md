# Norberto Taveras Portfolio

A static, multi-page portfolio built with React, TypeScript, Vite, Tailwind CSS, React Router, Motion, and Lucide icons.

## Local development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run typecheck
npm test
npm run build
npm run test:e2e
```

The production build generates route-specific HTML entry points for GitHub Pages, a custom `404.html`, and `sitemap.xml` in `dist`.

## Deployment

Pushes to `master` run the GitHub Pages workflow in `.github/workflows/deploy-pages.yml`. The workflow validates and deploys the generated `dist` directory.

Legacy portfolio files remain in the repository for historical reference but are not imported into the new Vite application.
