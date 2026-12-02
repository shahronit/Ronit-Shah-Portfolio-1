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

`npm run generate:profile-video` builds `public/videos/ronit-experience-skills.mp4` with **one audio track per slide** that matches the on-screen content (`public/videos/SLIDE_NARRATION_SCRIPT.md`). Default: Edge TTS; for your voice, add `01_01-intro.m4a` … `06_06-connect.m4a` under `public/videos/narration-by-slide/`. Legacy single-file sync: `VIDEO_VOICE=monolith` + `ronit-voice-source.m4a`. Requires Python 3, Pillow, `cairosvg`, `ffmpeg`, and `edge-tts` (`pip install pillow cairosvg edge-tts`).