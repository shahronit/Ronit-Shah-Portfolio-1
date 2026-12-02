# Resume update workflow

1. Place the new PDF at `public/documents/Siddharth-Shah-Resume.pdf` (or pass path to the diff script).
2. Run `node scripts/resume-diff.mjs [path-to-new.pdf]` to list lines not present in the last extracted snapshot (`scripts/.resume-snapshot.txt`).
3. Update centralized files under `src/content/` — never scatter copy in components.
4. Recalculate marketing tenure via `calculateMarketingTenure()` in `src/lib/experience.ts`; update `impactMetrics` if the label copy changes.
5. Compare employment dates, designation, certifications, and tools.
6. **Do not** auto-overwrite manually verified project slugs or add client logos without assets.
7. Refresh `docs/RESUME_MAPPING.md` and `docs/CONTENT_GAPS.md`.
8. Run `npm run typecheck`, `npm run test`, `npm run test:e2e`, and `npm run build`.
9. Note changes in commit message and `docs/QA_REPORT.md`.