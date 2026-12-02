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

`npm run generate:profile-video` builds a **3D presenter** overview (`VIDEO_STYLE=3d`, default): depth-framed slides, Ken Burns motion, and your headshot bubble, with one narration track per slide (`public/videos/SLIDE_NARRATION_SCRIPT.md`). For **your voice and delivery**, add `01_01-intro.m4a` … `06_06-connect.m4a` under `public/videos/narration-by-slide/`. Flat layout: `VIDEO_STYLE=flat`. Requires Python 3, Pillow, `cairosvg`, `ffmpeg`, `edge-tts`.