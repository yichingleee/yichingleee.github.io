# yichingleee.github.io

Personal academic website for Yi-Ching Lee, a Computer Science Ph.D. student at Georgia Tech working on AI systems for healthcare.

Site URL: `https://yichingleee.github.io/`

## Stack

- React 19 and TypeScript
- Vite 6
- GitHub Pages via GitHub Actions

## Structure

```text
components/     Page sections
data/           Publications and selected research
assets/         Site images
docs/           Design notes
```

## Development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deployment

Pushes to `main` are built and deployed to the root GitHub Pages site. The Vite base path is inferred from `GITHUB_REPOSITORY` so the project can also be built from a non-root repository.
