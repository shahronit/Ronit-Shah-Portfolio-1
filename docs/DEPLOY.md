# Production deployment

## Option A — Render (recommended public URL)

1. Sign in at [render.com](https://render.com) and connect GitHub **shahronit**.
2. **New +** → **Blueprint** → select repo **Ronit-Shah-Portfolio-1**.
3. Apply `render.yaml` at the repo root.
4. Set **`NEXT_PUBLIC_SITE_URL`** to your live URL (e.g. `https://ronit-shah-portfolio.onrender.com`) so canonical URLs and Open Graph metadata are correct.
5. Optional: **`NEXT_PUBLIC_GA_MEASUREMENT_ID`** for Google Analytics.

The service binds `0.0.0.0:$PORT` via `npm start` (see `package.json`).

## Option B — Cursor published app

From the agent chat (Cursor desktop or [cursor.com](https://cursor.com)), use **Publish** when the button is visible.

If you **do not see Publish** (Slack and some clients hide it), use [PUBLISH.md](./PUBLISH.md) — **Vercel one-click** or **Render Blueprint** from GitHub.

## Option C — Any Node host

```bash
npm ci
npm run build
PORT=8080 NEXT_PUBLIC_SITE_URL=https://your-domain npm start
```

## Verify locally (production mode)

```bash
npm run build
PORT=3848 NEXT_PUBLIC_SITE_URL=http://127.0.0.1:3848 npm start
```