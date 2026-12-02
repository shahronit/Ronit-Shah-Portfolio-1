# Resume mapping

Source: `public/documents/Ronit-Shah-Resume.pdf` (Shah_Ronit_Resume_Updated_30-11-2026)

| Resume section | Content file / UI surface |
| --- | --- |
| Name, contact, LinkedIn, location | `src/content/profile.ts`, header/footer/contact |
| Profile summary | `profile.summaryNarrative`, About page |
| Skills | `src/content/expertise.ts`, `src/content/tools.ts` |
| Astound Digital | `experience.ts`, project `astound-salesforce-multicloud`, `mcp-playwright-lightning` |
| Tech Mahindra | `experience.ts`, project `tech-mahindra-salesforce-ecommerce`, awards |
| Lodestone | `experience.ts` |
| AI initiatives | `projects.ts` innovation slugs |
| Education | `profile.education` |
| Certificates | `certifications.ts` |
| Awards | `profile.awards`, About page |
| Languages | `profile.languages` |
| PDF file | `public/documents/Ronit-Shah-Resume.pdf` |
| GitHub | `src/content/github.ts` via `npm run sync:github` (profile `shahronit`) |