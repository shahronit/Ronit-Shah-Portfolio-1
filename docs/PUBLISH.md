# Publish when Cursor has no **Publish** button

Some clients (for example Slack or older builds) do not show **Publish** in the agent chat. The code on GitHub is ready; use one of these paths instead.

## Fastest — Deploy with Vercel (about 2 minutes)

1. Open [Deploy Ronit-Shah-Portfolio-1 on Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fshahronit%2FRonit-Shah-Portfolio-1&project-name=ronit-shah-portfolio).
2. Sign in with GitHub and import **`shahronit/Ronit-Shah-Portfolio-1`**.
3. Click **Deploy** (defaults are fine; `vercel.json` is in the repo).
4. Vercel sets the public URL automatically. Optional: add env **`NEXT_PUBLIC_SITE_URL`** = your final URL if you attach a custom domain.

Canonical URLs and Open Graph tags use `NEXT_PUBLIC_SITE_URL` when set; otherwise Vercel’s URL is inferred at build time (see `next.config.ts`).

## Recommended long-term — Render (Singapore)

1. Sign in at [render.com](https://render.com) → **New +** → **Blueprint**.
2. Connect repo **[Ronit-Shah-Portfolio-1](https://github.com/shahronit/Ronit-Shah-Portfolio-1)** and apply the root **`render.yaml`**.
3. After the first deploy, set **`NEXT_PUBLIC_SITE_URL`** to the live Render URL (for example `https://ronit-shah-portfolio.onrender.com`) and redeploy once.

Details: [DEPLOY.md](./DEPLOY.md).

## Cursor Apps (only if your client supports it)

1. Open this project in the **Cursor desktop app** or [cursor.com](https://cursor.com) (not all surfaces show Publish).
2. Open the agent run that built the site and use **Publish** there, or dismiss any stale proposal and ask the agent to propose publish again.

The agent cannot accept publishing terms for you; that step only works in the Cursor UI where **Publish** is visible.

## After it is live

- Check home, **Work**, and **Contact**.
- Submit `/sitemap.xml` in Google Search Console once `NEXT_PUBLIC_SITE_URL` matches the live host.