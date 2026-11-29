# Portfolio redesign — "everything Emmanuel Boakye"

Light, neutral design (Inter + JetBrains Mono, zinc palette, blue CTAs, teal accents),
driven by a single content list in `src/content/entries.ts`.

## Plan
- [x] 1. Design system + layout shell (tokens, fonts, nav, footer)
- [x] 2. Content model (`src/content/types.ts`, `entries.ts`, `profile.ts`) filled from résumé + old site
- [x] 3. Home page (hero, featured story, router, numbered sections 01–06, contact CTA)
- [x] 4. Archive (`/archive`, filter by type, grouped by year) + entry pages (`/archive/[slug]`)
- [x] 5. `/resume` printable page, remove unused Prisma/NextAuth/bcrypt + `.env.example` cleanup, README
- [x] 6. Final QA on desktop + mobile, lint, build

## Content still needed from Emmanuel
- [x] Short film — The Eternal Flame (Apr 2024), embedded from the filmmaker's shared Drive copy
- [ ] Film: character name, director/crew credit, logline, stills
- [ ] Certification dates + credential/verify links (Dale Carnegie, PL-300 when earned)
- [ ] Dates for McNair Scholars and Last Mile Education Fund
- [x] Campus role end dates confirmed from LinkedIn (May 2026)
- [ ] Remaining LinkedIn sections (education/honors/projects/posts)
- [ ] More photos (events, awards, film stills) for entry pages

## How to add something new
Add one object to `src/content/entries.ts` (see `src/content/types.ts`). It appears on the
home page section for its `kind`, in the archive, and gets its own page if it has
`highlights`, `body`, or `video`.
