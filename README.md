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

**Option A — Cloud Agent / CI (token):** Add `GITHUB_TOKEN` (classic `repo` scope), then `npm run publish:github`.

**Option B — Manual (no token in Cursor):**

1. On GitHub, signed in as **shahronit**: [Create repository](https://github.com/new) named `ronit-shah-portfolio`, public, no README.
2. From this project folder:

```bash
git remote add github https://github.com/shahronit/ronit-shah-portfolio.git
git push -u github main
```

## Resume updates

Replace `public/documents/Ronit-Shah-Resume.pdf` and run `node scripts/resume-diff.mjs`. See [docs/RESUME_UPDATE.md](docs/RESUME_UPDATE.md).

### Optional profile video (not embedded on the site)

The live portfolio uses the **3D interactive showcase** on the home page. To regenerate a separate MP4 for social or download: `npm run generate:profile-video` (see `public/videos/SLIDE_NARRATION_SCRIPT.md`).