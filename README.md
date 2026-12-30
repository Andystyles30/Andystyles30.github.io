# Andy Styles CV

Static CV site, based on [BartoszJarocki/cv](https://github.com/BartoszJarocki/cv) (MIT), adapted for GitHub Pages.

- Edit the content in `src/data/resume-data.ts`.
- Run it locally with `pnpm install` then `pnpm dev` (Node 22.15 or later).
- `pnpm build` writes the static site to `out/`.
- Pushing to `master` deploys it through `.github/workflows/deploy.yml`. In the repo, set Settings > Pages > Source to "GitHub Actions".
