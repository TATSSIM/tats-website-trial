# TATS website: where things are

Next.js static export (`output: 'export'`). Open only the file you need.

| What to change | File |
|---|---|
| Home page text, programme cards, "why" cards, testimonials, videos | `app/page.tsx` |
| Big number cards and the training timeline milestones (all programmes) | `components/ScrollStory.tsx` |
| Screening popup | `components/ScreeningModal.tsx` |
| Programme pages | `app/programs/{atpl-integrated,fly-direct,ac-48}/page.tsx`, list in `app/programs/page.tsx` |
| Other pages | `app/{about,why-tats,flight-partners,journey,gallery,careers,contact}/page.tsx` |
| Blog posts | one file per post in `content/blog/*.md` (photo in `public/images/blog`, named `blog-*.jpg`); listing `app/blog/BlogContent.tsx`, article page `app/blog/[slug]/page.tsx` |
| Menu / footer | `components/Nav.tsx` / `components/Footer.tsx` |
| Styles (one file) | `app/globals.css`: the section "A FLYING DAY" onwards is the current look |
| Background footage per section / page | `components/SectionBackdrop.tsx`, page list in `components/InnerPageLayout.tsx` |
| Phone bar with Apply and WhatsApp, scroll reveal | `components/PageClient.tsx` |
| Photos | put the JPG in `public/images`, run `python scripts/optimize-images.py`, use `next/image` (WebP copies are served by `lib/imageLoader.ts`) |

## Rules
- Home runs like a flying day: night runway, first light, daylight, golden hour, dusk, night. Keep that order.
- Requests about words change words only. Design changes need the user to ask for them.
- Square corners, natural photo colour, sentence case, no emoji icons, no count-up numbers. Each photo once on the home page.
- No course prices on the website. No TAPP 50.
- Partners are partners; never describe TATS as an agent.
- Claims (hours, months, approvals) must match the brochures.
- `main` deploys to preview.theaviatortraining.com. Ask before any push.
