# Portfolio redesign — "everything Emmanuel Boakye"

Light, neutral design (Inter + JetBrains Mono, zinc palette, blue CTAs, teal accents),
driven by a single content list in `src/content/entries.ts`.

## Plan
- [x] 1. Design system + layout shell (tokens, fonts, nav, footer)
- [x] 2. Content model (`src/content/types.ts`, `entries.ts`, `profile.ts`) filled from résumé + old site
- [x] 3. Home page (hero, featured story, router, numbered sections 01–06, contact CTA)
- [x] 4. Archive (`/archive`, filter by type, grouped by year) + entry pages (`/archive/[slug]`)
- [ ] 5. `/resume` printable page, remove unused Prisma/NextAuth/bcrypt + `.env.example` cleanup, README
- [ ] 6. Final QA on desktop + mobile, lint, build

## Content still needed from Emmanuel
- [ ] Short film: title, year, role details, trailer/video link, stills
- [ ] Certification dates + credential/verify links (Dale Carnegie, PL-300 when earned)
- [ ] Dates for McNair Scholars, Last Mile Education Fund, Kozel StartUp Program
- [ ] Confirm end dates for campus roles (set to May 2026 graduation)
- [ ] LinkedIn data export (posts → possible "Writing" / "Posts" section)
- [ ] Updated résumé link (nav/hero currently use the existing Google Drive link)
- [ ] More photos (events, awards, film stills) for entry pages

## How to add something new
Add one object to `src/content/entries.ts` (see `src/content/types.ts`). It appears on the
home page section for its `kind`, in the archive, and gets its own page if it has
`highlights`, `body`, or `video`.
