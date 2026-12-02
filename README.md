# Emmanuel Boakye — portfolio

A running, digital résumé: every role, project, award, press mention, film credit,
certification, and community involvement in one place.

Built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**, deployed on **Vercel**.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Hero, featured story, and sections 01–06 (experience, projects, recognition, film, involvement, certifications) |
| `/archive` | Everything, grouped by year, filterable by type (`/archive?type=award`) |
| `/archive/[slug]` | The story behind one entry — highlights, metrics, media, links |
| `/resume` | Printable résumé generated from the same content (Print → Save as PDF, fits 2 letter pages) |
| `/about` | Longer bio, education, skills, interests |
| `/contact` | Contact form (emails via Resend) |

Old `/projects` and `/projects/[slug]` URLs redirect to the archive.

## Editing content

All content lives in `src/content/` — there is no database or CMS.

- **`entries.ts`** — the list of everything. Add one object to add something new.
- **`profile.ts`** — name, headline, bio, status pill, socials, education, skills.
- **`types.ts`** — the documented shape of an entry.

```ts
{
  slug: "my-new-award",            // page lives at /archive/my-new-award
  kind: "award",                   // work | project | game | award | press | film | certification | involvement
  title: "Some Award",
  org: "Who gave it",
  start: "2026-11",                // "YYYY-MM" or "YYYY"; omit if unknown
  summary: "One or two sentences.",
  highlights: ["Talking point 1"], // optional — gives the entry its own page
  links: [{ label: "Read more", href: "https://…" }],
  featured: true,                  // optional — surfaces it on the home page
  archived: true,                  // optional — unfinished work, shown apart from active work
  resumeHighlights: ["…"],         // optional — tighter bullets for /resume
  gallery: ["/games/shot-2.webp"], // optional — extra images on the entry page
}
```

A new entry automatically appears in its home page section, in the archive, on the
résumé (work, featured projects, certifications, awards, involvement), and — if it has
`highlights`, `body` (Markdown/MDX), or `video` — on its own page. Images go in `public/`
and are referenced as `image: "/file.png"`.

## Running locally

```bash
npm install
cp .env.example .env.local   # fill in the Resend values to test the contact form
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## Environment variables

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for metadata, `sitemap.xml`, `robots.txt`, and the résumé header |
| `RESEND_API_KEY` | Resend API key for the contact form |
| `RESEND_FROM_EMAIL` | Sender address on a domain verified in Resend |
| `RESEND_TO_EMAIL` | Where contact messages are delivered |

Set these in the Vercel project settings for production.

## Design

Light and neutral: off-white canvas, white cards with hairline zinc borders, Inter for text,
JetBrains Mono for small numbered labels (`01 / EXPERIENCE`), blue for primary actions, teal
for small accents. Shared UI lives in `src/components/ui/`; entry displays in
`src/components/entries/`; home sections in `src/components/home/`.
