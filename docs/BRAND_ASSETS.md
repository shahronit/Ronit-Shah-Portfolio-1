# Brand assets

| Employer | File | Source | Notes |
|----------|------|--------|--------|
| Astound Digital | `public/images/brands/astound.svg` | [Astound Digital](https://astounddigital.com/) CDN (`AD_FullLogo_Black.svg`) | Official wordmark (shown in full color on site backgrounds) |
| Tech Mahindra | `public/images/brands/tech-mahindra.png` | [techmahindra.com](https://www.techmahindra.com/themes/custom/techm/logo-print.png) | Full-color print logo |
| Lodestone Software Services | `public/images/brands/lodestone.svg` | — | `lodestonesoftware.com` parking page; placeholder wordmark |

Logos render in full color (no grayscale filter).

Refresh official logos:

```bash
curl -sL -o public/images/brands/astound.svg \
  'https://cdn.prod.website-files.com/696560bebdce86e38f979619/6967798da415c641f9f513d2_AD_FullLogo_Black.svg'
curl -sL -o public/images/brands/tech-mahindra.png \
  'https://www.techmahindra.com/themes/custom/techm/logo-print.png'
```