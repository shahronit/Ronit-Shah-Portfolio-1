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

| Variable | Purpose |
| --- | --- |
| `PORT` | Set by Render (default 10000); local fallback `3847` |
| `NEXT_PUBLIC_SITE_URL` | Production canonical URL (required on Render for SEO) |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional Google Analytics |

## Production

**No Cursor Publish button?** Use [docs/PUBLISH.md](docs/PUBLISH.md).

| Host | Action |
| --- | --- |
| **Vercel** | [Deploy from GitHub](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fshahronit%2FRonit-Shah-Portfolio-1&project-name=ronit-shah-portfolio) |
| **Render** | [docs/DEPLOY.md](docs/DEPLOY.md) — apply **`render.yaml`** on repo **Ronit-Shah-Portfolio-1** |
| **Cursor Apps** | Publish from desktop / cursor.com when the control is shown |

## Publish to GitHub (`shahronit`)

Canonical GitHub remote: [github.com/shahronit/Ronit-Shah-Portfolio-1](https://github.com/shahronit/Ronit-Shah-Portfolio-1).

**Option A — token:** Add `GITHUB_TOKEN` (classic `repo` scope), then `npm run publish:github`.

**Option B — manual:** See [docs/GITHUB_SYNC.md](docs/GITHUB_SYNC.md) (includes git-bundle upload if you cannot clone Origin).

## Resume updates

Replace `public/documents/Ronit-Shah-Resume.pdf` and run `node scripts/resume-diff.mjs`. See [docs/RESUME_UPDATE.md](docs/RESUME_UPDATE.md).

### Optional profile video (not embedded on the site)

The live portfolio uses the **3D interactive showcase** on the home page. To regenerate a separate MP4 for social or download: `npm run generate:profile-video` (see `public/videos/SLIDE_NARRATION_SCRIPT.md`).