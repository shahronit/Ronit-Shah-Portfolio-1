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

See README sections in prior docs: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`.

## Resume updates

Replace `public/documents/Ronit-Shah-Resume.pdf` and run `node scripts/resume-diff.mjs`. See [docs/RESUME_UPDATE.md](docs/RESUME_UPDATE.md).

### Profile overview video

`npm run generate:profile-video` builds `public/videos/ronit-experience-skills.mp4` (experience, skills, certs, GitHub). Requires Python 3 and Pillow (`pip install pillow`). Embedded on Home and About.