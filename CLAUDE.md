# TATS website: where things are

Next.js static export (`output: 'export'`). Open only the file you need.

| What to change | File |
|---|---|
| Home page text, programme cards, "why" cards, testimonials, videos | `app/page.tsx` |
| Big number cards and the training timeline milestones (all programmes) | `components/ScrollStory.tsx` |
| Screening popup | `components/ScreeningModal.tsx` |
| Programme pages | `app/programs/{atpl-integrated,fly-direct,ac-48}/page.tsx`, list in `app/programs/page.tsx` |
| Other pages | `app/{about,why-tats,flight-partners,journey,gallery,careers,contact}/page.tsx`, `app/blog/BlogContent.tsx` |
| Menu / footer | `components/Nav.tsx` / `components/Footer.tsx` |
| Styles (one file) | `app/globals.css` |

## Rules
- Content requests mean words only: keep the design, animations and images as they are.
- No course prices on the website. No TAPP 50.
- Partners are partners; never describe TATS as an agent.
- Claims (hours, months, approvals) must match the brochures.
- `main` deploys to preview.theaviatortraining.com. Ask before any push.
