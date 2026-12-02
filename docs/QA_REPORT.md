# QA report

Executed **3 Dec 2026** in the Cloud Agent environment.

## Commands

| Command | Result |
| --- | --- |
| `npm run typecheck` | Pass |
| `npm run lint` | Pass |
| `npm run test` | Pass (3 tests) |
| `npm run build` | Pass (20 static routes) |
| `npm run test:e2e` | Pass after Chromium-only projects + assertion fixes (18 tests) |

## Lighthouse

Not run (no Chrome Lighthouse CLI invoked in this environment).

## Manual / browser

Playwright covered home → work navigation, case study, resume link, contact HTML5 validation, contact API (503 unconfigured), and mobile sheet nav at 375px / 768px / desktop widths.

## Known limits

- Contact email requires `RESEND_API_KEY` and `CONTACT_TO_EMAIL`.
- Creative gallery and testimonials intentionally omitted per `CONTENT_GAPS.md`.
- Rate limit may return HTTP 429 on repeated contact API tests from one IP.