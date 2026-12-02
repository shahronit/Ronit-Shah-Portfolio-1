# Ronit N. Shah — Salesforce QA Portfolio

Editorial portfolio built from the verified resume in `public/documents/Ronit-Shah-Resume.pdf`. Content lives in `src/content/` for easy updates.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3847](http://localhost:3847).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Dev server on port 3847 |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm run test` | Vitest |
| `npm run test:e2e` | Playwright |

## Environment variables

Optional: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`.

## Publish to GitHub (`shahronit`)

Target: [github.com/shahronit/ronit-shah-portfolio](https://github.com/shahronit/ronit-shah-portfolio) (public).

1. Add a **shahronit** personal access token to Cursor Secrets as `GITHUB_TOKEN` (classic `repo` scope, or fine-grained create + push).
2. From repo root: `npm run publish:github`

This creates the repository if missing and pushes `main`.

## Resume updates

Replace `public/documents/Ronit-Shah-Resume.pdf` and run `node scripts/resume-diff.mjs`. See [docs/RESUME_UPDATE.md](docs/RESUME_UPDATE.md).

### Optional profile video (not embedded on the site)

The live portfolio uses the **3D interactive showcase** on the home page. To regenerate a separate MP4 for social or download: `npm run generate:profile-video` (see `public/videos/SLIDE_NARRATION_SCRIPT.md`).