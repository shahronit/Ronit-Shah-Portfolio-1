# Brand assets

| Employer | File | Source | Notes |
|----------|------|--------|--------|
| Astound Digital | `public/images/brands/astound.svg` | [Astound Digital](https://astounddigital.com/) CDN (`AD_FullLogo_Black.svg`) | Downloaded 2026-12-02 |
| Tech Mahindra | `public/images/brands/tech-mahindra.png` | [techmahindra.com](https://www.techmahindra.com/themes/custom/techm/logo-print.png) | Official site print logo |
| Lodestone Software Services | `public/images/brands/lodestone.svg` | — | `lodestonesoftware.com` returns a parking page; no public logo URL found. Placeholder wordmark retained. |

Refresh official logos:

```bash
curl -sL -o public/images/brands/astound.svg \
  'https://cdn.prod.website-files.com/696560bebdce86e38f979619/6967798da415c641f9f513d2_AD_FullLogo_Black.svg'
curl -sL -o public/images/brands/tech-mahindra.png \
  'https://www.techmahindra.com/themes/custom/techm/logo-print.png'
```

GitHub README sync for case studies:

```bash
npm run sync:github-readmes
```