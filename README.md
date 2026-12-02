# Siddharth Shah — Marketing Portfolio

Premium editorial portfolio site built from the verified resume in `public/documents/Siddharth-Shah-Resume.pdf`. Content lives in `src/content/` so updates stay centralized.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3847](http://localhost:3847). The dev server binds to `0.0.0.0:3847`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Dev server on port 3847 |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm run test` | Vitest unit tests |
| `npm run test:e2e` | Playwright E2E |

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, Open Graph |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional Google Analytics 4 |
| `RESEND_API_KEY` | Contact form email delivery |
| `CONTACT_TO_EMAIL` | Inbox for contact submissions |
| `CONTACT_FROM_EMAIL` | Optional verified sender (Resend) |

Without Resend variables, the contact form returns HTTP 503 with a clear message; email and phone links remain on the Contact page.

## Resume updates

See [docs/RESUME_UPDATE.md](docs/RESUME_UPDATE.md) and `node scripts/resume-diff.mjs`.

## Documentation

- [docs/RESUME_MAPPING.md](docs/RESUME_MAPPING.md)
- [docs/CONTENT_GAPS.md](docs/CONTENT_GAPS.md)
- [docs/QA_REPORT.md](docs/QA_REPORT.md)

## Deploy notes (e.g. Render)

- Bind HTTP to `0.0.0.0:$PORT` in production hosting.
- Filesystem is ephemeral on many hosts — commit the resume PDF and static assets in `public/`.